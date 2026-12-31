FROM node:24-alpine
WORKDIR /app
COPY package.json src/ ./
USER node
CMD ["npm", "test"]