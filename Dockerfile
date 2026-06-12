FROM node:25-alpine

WORKDIR /

COPY package.json package-lock.json ./
RUN npm ci

WORKDIR /app

COPY . .

ENV PATH=/node_modules/.bin:$PATH

EXPOSE 5173

CMD ["vite"]
