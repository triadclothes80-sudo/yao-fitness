import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { URL } from 'url';

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);
const publicDir=path.join(__dirname,'public');
const dataDir=process.env.DATA_DIR || path.join(__dirname,'data');
const dataFile=path.join(dataDir,'state.json');
const PORT=Number(process.env.PORT)||3000;
const HOST=process.env.HOST||'0.0.0.0';
const EMPTY_STATE={plans:{},history:[],trained:[],prs:{},goal:5,sets:{}};

fs.mkdirSync(dataDir,{recursive:true});
if(!fs.existsSync(dataFile)) fs.writeFileSync(dataFile,JSON.stringify({users:{}},null,2));
function readStore(){try{const raw=JSON.parse(fs.readFileSync(dataFile,'utf8')); return raw&&raw.users ? raw : {users:{}}}catch{return {users:{}}}}
function writeStore(s){const tmp=dataFile+'.tmp';fs.writeFileSync(tmp,JSON.stringify(s,null,2));fs.renameSync(tmp,dataFile);return s}
function userId(req){const id=String(req.headers['x-yao-user-id']||'').trim();return /^[A-Za-z0-9_-]{8,80}$/.test(id)?id:'anonymous'}
function readState(req){const store=readStore();return store.users[userId(req)]||EMPTY_STATE}
function writeState(req,s){const store=readStore();store.users[userId(req)]=s;writeStore(store);return s}
function send(res,status,type,body){res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store'});res.end(body)}
function json(res,status,obj){send(res,status,'application/json; charset=utf-8',JSON.stringify(obj))}
function contentType(file){return {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'}[path.extname(file).toLowerCase()]||'application/octet-stream'}

const server=http.createServer((req,res)=>{
  const u=new URL(req.url,`http://${req.headers.host||'localhost'}`);
  if(u.pathname==='/api/health') return json(res,200,{ok:true,app:'YAO FITNESS',port:PORT});
  if(u.pathname==='/api/state' && req.method==='GET') return json(res,200,readState(req));
  if(u.pathname==='/api/state' && req.method==='PUT'){
    let raw=''; let size=0;
    req.on('data',c=>{size+=c.length;if(size>1024*1024){req.destroy()};raw+=c});
    req.on('end',()=>{try{const body=JSON.parse(raw||'{}');json(res,200,writeState(req,{plans:body.plans||{},history:body.history||[],trained:body.trained||[],prs:body.prs||{},goal:Number(body.goal||5),sets:body.sets||{}}))}catch(e){json(res,400,{error:'Invalid JSON'})}});return;
  }
  if(u.pathname==='/api/reset' && req.method==='POST') return json(res,200,writeState(req,{...EMPTY_STATE}));
  let filePath=u.pathname==='/'?path.join(publicDir,'index.html'):path.join(publicDir,u.pathname);
  filePath=path.normalize(filePath);
  if(!filePath.startsWith(publicDir)) return send(res,403,'text/plain','Forbidden');
  fs.stat(filePath,(err,st)=>{if(!err&&st.isFile())return fs.readFile(filePath,(e,b)=>e?send(res,500,'text/plain','Server error'):send(res,200,contentType(filePath),b));const fallback=path.join(publicDir,'index.html');fs.readFile(fallback,(e,b)=>e?send(res,404,'text/plain','Not found'):send(res,200,'text/html; charset=utf-8',b))});
});
server.listen(PORT,HOST,()=>console.log(`YAO FITNESS running on ${HOST}:${PORT}`));
