FROM node:18.16.1 AS builder

ARG BUILD_EXPIRE
ARG BUILD_DOMAIN
ARG REACT_APP_SENTRY_KEY=${REACT_APP_SENTRY_KEY:-""}
ARG REACT_APP_SENTRY_ORGANIZATION=${REACT_APP_SENTRY_ORGANIZATION:-""}
ARG REACT_APP_SENTRY_PROJECT=${REACT_APP_SENTRY_PROJECT:-""}

ENV REACT_APP_SENTRY_KEY=${REACT_APP_SENTRY_KEY}
ENV REACT_APP_SENTRY_ORGANIZATION=${REACT_APP_SENTRY_ORGANIZATION}
ENV REACT_APP_SENTRY_PROJECT=${REACT_APP_SENTRY_PROJECT}

WORKDIR /app

COPY ./package.json ./yarn.lock ./
COPY ./scripts/build.sh ./scripts/build.sh

RUN yarn install

COPY . .
RUN chmod -R 777 ./scripts/build.sh
RUN ./scripts/build.sh

FROM nginx:mainline-alpine

COPY --from=builder /app/build /usr/share/nginx/html
COPY --from=builder /app/node_modules /usr/share/nginx/node_modules
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
