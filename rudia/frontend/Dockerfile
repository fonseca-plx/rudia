##########################
# STAGE 1 - BUILD
##########################
FROM node:20-alpine AS build

RUN apk add --no-cache libc6-compat
WORKDIR /src

RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN pnpm build

##########################
# STAGE 2 - RUNTIME LEVE
##########################
FROM node:20-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Cria um usuário do sistema sem privilégios
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# Puxa o resultado do STAGE 1 (Build)
COPY --from=build --chown=nextjs:nodejs /src/public ./public
COPY --from=build --chown=nextjs:nodejs /src/.next/static ./.next/static
COPY --from=build --chown=nextjs:nodejs /src/.next/standalone ./

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]