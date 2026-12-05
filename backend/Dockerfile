# TODO: rewrite this because it does not work rn

FROM node:26-alpine

WORKDIR /build

COPY . .
RUN npm ci
RUN npm run build

FROM node:26-alpine

WORKDIR /app

COPY ./package.json .
COPY ./package-lock.json .
#COPY ./dist ./dist

#RUN npm ci --omit=dev
RUN npm ci

EXPOSE 3000

CMD ["sh", "-c", "npx drizzle-kit migrate && node dist/app/server.js" ]