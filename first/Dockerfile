FROM node:22 as build-stage

WORKDIR /app

COPY . .

RUN npm install

RUN npm run build

FROM node:22 as production

WORKDIR /usr/src/app

COPY --from=build-stage /app/.output ./

CMD ["node", "./server/index.mjs"]

EXPOSE 3000