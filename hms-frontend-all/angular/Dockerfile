# Build stage
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --silent || true
COPY . .
# Expect Angular CLI build to output to /app/dist (user should run using their real Angular project)
RUN npm run build || true
# Production stage (serve static)
FROM nginx:stable-alpine
RUN rm -rf /usr/share/nginx/html/*
# If Angular build outputs to /app/dist/<project-name>, adjust the COPY line below.
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
