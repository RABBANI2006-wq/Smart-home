FROM node:20-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm install --omit=dev --omit=optional
COPY server/src ./src
COPY dataset ./dataset
ENV NODE_ENV=production
EXPOSE 5000
CMD ["node","src/index.js"]
