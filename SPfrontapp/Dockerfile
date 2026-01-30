FROM node:24-alpine

COPY . .

RUN npm install

RUN npm run build

EXPOSE 8080

CMD ["npm", "run", "preview"]