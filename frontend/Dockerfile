FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY . .
ARG VITE_API_URL=http://localhost:3001
ARG VITE_GOOGLE_CLIENT_ID=
ARG VITE_GITHUB_SIGN_IN=
ARG VITE_NEWS_API_KEY=
ARG VITE_WEATHER_API_KEY=
ENV VITE_API_URL=$VITE_API_URL VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID VITE_GITHUB_SIGN_IN=$VITE_GITHUB_SIGN_IN VITE_NEWS_API_KEY=$VITE_NEWS_API_KEY VITE_WEATHER_API_KEY=$VITE_WEATHER_API_KEY
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
