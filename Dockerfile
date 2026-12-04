FROM node:24-alpine

WORKDIR /app
RUN npm install --global pnpm@10.17.1

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

ENV NODE_ENV=development
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3001
CMD ["pnpm", "dev", "--hostname", "0.0.0.0", "--port", "3001"]
