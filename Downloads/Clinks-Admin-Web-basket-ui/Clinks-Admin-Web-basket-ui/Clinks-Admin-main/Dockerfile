

############ Stage 1 – Build React ############
FROM node:14-alpine AS builder
WORKDIR /app

# 👉  Environment values baked into the image
ENV \
  REACT_APP_API_BASE=https://api.clinks.ie  \
  REACT_APP_GENERAL_IS_DEBUG=false \
  REACT_APP_GMAPS_KEY=AIzaSyAEEVtAJF3m_3p6WwntwVp5Wf4ryt4FTI4 \
  REACT_APP_CLOUDFRONT_BASE_URL=dy6w3rr7gbtat.cloudfront.net/

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build   # React picks up process.env.REACT_APP_* values

############ Stage 2 – Serve with Nginx ############
FROM nginx:alpine

# (optional) expose the same vars at runtime
ENV \
  REACT_APP_API_BASE=https://api.clinks.ie \
  REACT_APP_GENERAL_IS_DEBUG=false \
  REACT_APP_GMAPS_KEY=AIzaSyAEEVtAJF3m_3p6WwntwVp5Wf4ryt4FTI4 \
  REACT_APP_CLOUDFRONT_BASE_URL=dy6w3rr7gbtat.cloudfront.net/

COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
