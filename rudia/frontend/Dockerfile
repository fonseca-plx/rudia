##########################
# STAGE 1 - BUILD
##########################
FROM ubuntu:24.04 AS build

WORKDIR /src
ENV DEBIAN_FRONTEND=noninteractive

# Instala Node.js 20 oficial no Ubuntu 24.04
RUN apt-get update && apt-get install -y \
    curl ca-certificates gnupg \
    && mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main" | tee /etc/apt/sources.list.d/nodesource.list \
    && apt-get update && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

##########################
# STAGE 2 - RUNTIME OTIMIZADO
##########################
FROM ubuntu:24.04 AS runtime

WORKDIR /app
ENV DEBIAN_FRONTEND=noninteractive
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN apt-get update && apt-get install -y \
    curl ca-certificates gnupg \
    && mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main" | tee /etc/apt/sources.list.d/nodesource.list \
    && apt-get update && apt-get install -y nodejs \
    && rm -rf /var/lib/apt/lists/*

RUN useradd -m -s /bin/bash appuser

# Puxa o resultado do STAGE 1 (Build)
COPY --from=build --chown=appuser:appuser /src/public ./public
COPY --from=build --chown=appuser:appuser /src/.next/static ./.next/static
COPY --from=build --chown=appuser:appuser /src/.next/standalone ./

USER appuser
EXPOSE 3000

CMD ["node", "server.js"]