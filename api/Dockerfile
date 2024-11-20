FROM node:18-alpine

WORKDIR /app

# FIXME: should probably use npm ci for production, whatever
COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3001

CMD ["node", "server.js"]
