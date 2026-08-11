FROM node:22.16.0-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY server.js ./
COPY public ./public
RUN mkdir -p /data
ENV DATA_DIR=/data
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node","server.js"]
