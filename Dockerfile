FROM node:20.19.6-alpine
WORKDIR /app
COPY ./package.json .
RUN npm install
COPY . .
EXPOSE 1992
CMD ["node", "server.js"]