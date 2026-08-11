import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { URL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');
const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'yao-fitness.sqlite');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

fs.mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(dbFile);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER,
    guest_id TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TEXT NOT NULL,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );
  CREATE TABLE IF NOT EXISTS user_state (
    owner_key TEXT PRIMARY KEY,
    user_id INTEGER,
    guest_id TEXT,
    state_json TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

const EMPTY_STATE = { plans: {}, history: [], trained: [], prs: {}, goal: 5, sets: {}, goalProfile: null };
const COOKIE = 'yao_session';
const GUEST_COOKIE = 'yao_guest';

function json(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}
function text(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}
function parseCookies(req) {
  const raw = req.headers.cookie || '';
  return Object.fromEntries(raw.split(';').map(x => x.trim().split('=').map(decodeURIComponent)).filter(x => x.length === 2 && x[0]));
}
function setCookie(res, name, value, maxAge = 60 * 60 * 24 * 30) {
  res.setHeader('Set-Cookie', `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`);
}
function clearCookie(res, name) {
  res.setHeader('Set-Cookie', `${name}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}
function randomToken() { return crypto.randomBytes(32).toString('hex'); }
function hashToken(token) { return crypto.createHash('sha256').update(token).digest('hex'); }
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}
function verifyPassword(password, stored) {
  const [, salt, expected] = String(stored).split(':');
  if (!salt || !expected) return false;
  const actual = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}
function owner(req, res) {
  const cookies = parseCookies(req);
  const sessionToken = cookies[COOKIE];
  if (sessionToken) {
    const row = db.prepare(`SELECT s.*, u.id AS uid, u.name, u.email FROM sessions s LEFT JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at > datetime('now')`).get(hashToken(sessionToken));
    if (row?.uid) return { type: 'user', key: `user:${row.uid}`, user: { id: row.uid, name: row.name, email: row.email } };
  }
  let guest = cookies[GUEST_COOKIE];
  if (!guest || !/^[a-f0-9]{32}$/.test(guest)) { guest = randomToken(); setCookie(res, GUEST_COOKIE, guest); }
  return { type: 'guest', key: `guest:${guest}`, guestId: guest };
}
function createSession(res, userId) {
  const token = randomToken();
  db.prepare(`INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,datetime('now','+30 days'))`).run(hashToken(token), userId);
  setCookie(res, COOKIE, token);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', chunk => { size += chunk.length; if (size > 2 * 1024 * 1024) { reject(new Error('Request too large')); req.destroy(); return; } raw += chunk; });
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { reject(new Error('Invalid JSON')); } });
    req.on('error', reject);
  });
}
function normalizeState(body) {
  return {
    plans: body?.plans && typeof body.plans === 'object' ? body.plans : {},
    history: Array.isArray(body?.history) ? body.history : [],
    trained: Array.isArray(body?.trained) ? body.trained : [],
    prs: body?.prs && typeof body.prs === 'object' ? body.prs : {},
    goal: Math.min(7, Math.max(1, Number(body?.goal) || 5)),
    sets: body?.sets && typeof body.sets === 'object' ? body.sets : {},
    goalProfile: typeof body?.goalProfile === 'string' ? body.goalProfile : null
  };
}
function getState(identity) {
  const row = db.prepare('SELECT state_json FROM user_state WHERE owner_key=?').get(identity.key);
  if (!row) return structuredClone(EMPTY_STATE);
  try { return normalizeState(JSON.parse(row.state_json)); } catch { return structuredClone(EMPTY_STATE); }
}
function saveState(identity, state) {
  const normalized = normalizeState(state);
  db.prepare(`INSERT INTO user_state(owner_key,user_id,guest_id,state_json,updated_at) VALUES(?,?,?,?,datetime('now'))
    ON CONFLICT(owner_key) DO UPDATE SET state_json=excluded.state_json, updated_at=datetime('now')`)
    .run(identity.key, identity.user?.id ?? null, identity.guestId ?? null, JSON.stringify(normalized));
  return normalized;
}
function contentType(file) {
  return { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.ico':'image/x-icon', '.webmanifest':'application/manifest+json' }[path.extname(file).toLowerCase()] || 'application/octet-stream';
}
function safeStaticPath(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const requested = decoded === '/' ? '/index.html' : decoded;
  const file = path.normalize(path.join(publicDir, requested));
  if (!file.startsWith(publicDir + path.sep) && file !== publicDir) return null;
  return file;
}

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (u.pathname === '/api/health' && req.method === 'GET') return json(res, 200, { ok: true, app: 'YAO FITNESS', database: 'sqlite', node: process.version });

    if (u.pathname === '/api/auth/me' && req.method === 'GET') {
      const identity = owner(req, res);
      return json(res, 200, { authenticated: identity.type === 'user', user: identity.user || null });
    }
    if (u.pathname === '/api/auth/register' && req.method === 'POST') {
      const body = await readBody(req);
      const name = String(body.name || '').trim().replace(/\s+/g, ' ');
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (name.length < 2) return json(res, 400, { error: 'Please enter your name.' });
      if (!/^\S+@\S+\.\S+$/.test(email)) return json(res, 400, { error: 'Please enter a valid email address.' });
      if (password.length < 8) return json(res, 400, { error: 'Password must be at least 8 characters.' });
      try {
        const result = db.prepare('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)').run(name, email, hashPassword(password));
        createSession(res, Number(result.lastInsertRowid));
        return json(res, 201, { ok: true, user: { name, email } });
      } catch (e) {
        if (String(e.message).includes('UNIQUE')) return json(res, 409, { error: 'An account with that email already exists.' });
        throw e;
      }
    }
    if (u.pathname === '/api/auth/login' && req.method === 'POST') {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const user = db.prepare('SELECT id,name,email,password_hash FROM users WHERE email=? COLLATE NOCASE').get(email);
      if (!user || !verifyPassword(password, user.password_hash)) return json(res, 401, { error: 'Incorrect email or password.' });
      createSession(res, user.id);
      return json(res, 200, { ok: true, user: { name: user.name, email: user.email } });
    }
    if (u.pathname === '/api/auth/logout' && req.method === 'POST') {
      const cookies = parseCookies(req);
      if (cookies[COOKIE]) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(hashToken(cookies[COOKIE]));
      clearCookie(res, COOKIE);
      return json(res, 200, { ok: true });
    }

    if (u.pathname === '/api/state' && req.method === 'GET') {
      const identity = owner(req, res);
      return json(res, 200, getState(identity));
    }
    if (u.pathname === '/api/state' && req.method === 'PUT') {
      const identity = owner(req, res);
      return json(res, 200, saveState(identity, await readBody(req)));
    }
    if (u.pathname === '/api/reset' && req.method === 'POST') {
      const identity = owner(req, res);
      return json(res, 200, saveState(identity, EMPTY_STATE));
    }
    if (u.pathname === '/api/db-stats' && req.method === 'GET') {
      const users = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;
      const states = db.prepare('SELECT COUNT(*) AS count FROM user_state').get().count;
      return json(res, 200, { users, savedProfiles: states });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') return text(res, 405, 'Method Not Allowed');
    const file = safeStaticPath(u.pathname);
    if (!file) return text(res, 403, 'Forbidden');
    fs.stat(file, (err, stat) => {
      if (err || !stat.isFile()) return text(res, 404, 'Not found');
      fs.readFile(file, (readErr, data) => {
        if (readErr) return text(res, 500, 'Server error');
        res.writeHead(200, { 'Content-Type': contentType(file), 'Cache-Control': file.endsWith('.html') ? 'no-cache' : 'public, max-age=86400' });
        if (req.method !== 'HEAD') res.end(data); else res.end();
      });
    });
  } catch (error) {
    console.error(error);
    if (!res.headersSent) json(res, 500, { error: 'Something went wrong on the server.' });
  }
});

server.listen(PORT, HOST, () => console.log(`YAO FITNESS running at http://${HOST}:${PORT}`));
