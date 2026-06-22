# Deploy do backend Rudia na Azure VM

Este diretório contém a composição de produção do Nginx, Django/Gunicorn e
PostgreSQL. Apenas Nginx publica portas no host; Backend e banco permanecem na
rede Docker interna.

## Preparação da VM

Instale Docker Engine com o plugin Compose e crie a estrutura persistente:

```bash
sudo mkdir -p /opt/rudia/{certs,data/{media,postgres,static},secrets}
sudo chown -R "$USER":"$USER" /opt/rudia
sudo chown -R 10001:10001 /opt/rudia/data/media /opt/rudia/data/static
cp docker-compose.yml compose-env-example /opt/rudia/
mv /opt/rudia/compose-env-example /opt/rudia/.env
chmod 0600 /opt/rudia/.env
```

Edite `/opt/rudia/.env` com o domínio, origem do frontend, usuário do Docker
Hub e tags imutáveis das imagens. Não use a tag `latest`.

Obtenha os segredos no Azure Key Vault durante o provisionamento e grave-os
sem quebra de linha final:

```bash
printf '%s' '<segredo-django>' > /opt/rudia/secrets/django_secret_key
printf '%s' '<senha-postgres>' > /opt/rudia/secrets/postgres_password
chmod 0600 /opt/rudia/secrets/*
```

Esses valores são exemplos de comandos operacionais; nunca os grave no Git ou
na imagem. Em automação, substitua os valores consultando diretamente o Key
Vault com identidade gerenciada da VM.

## Certificado autoassinado

Execute como usuário capaz de escrever em `/opt/rudia/certs`:

```bash
./scripts/generate-self-signed-cert.sh api.example.com 203.0.113.10 /opt/rudia/certs
```

O App Service e clientes da API precisam confiar explicitamente no
certificado. Não desative globalmente a validação TLS no Node.js.

## Primeira implantação

```bash
cd /opt/rudia
docker compose pull
docker compose up -d postgres
docker compose run --rm backend python manage.py migrate --noinput
docker compose run --rm backend python manage.py collectstatic --noinput
docker compose run --rm backend cp -an /opt/rudia-media-seed/. /app/media/
docker compose up -d backend nginx
docker compose ps
curl --cacert certs/rudia.crt https://api.example.com/health/ready/
```

No Network Security Group, publique somente `443/tcp`, `80/tcp` para o
redirecionamento e uma origem administrativa restrita para `22/tcp`. Não
publique `8000/tcp` ou `5432/tcp`.

## Atualização

Faça primeiro o deploy em staging. Antes da produção, salve um backup:

```bash
docker compose exec -T postgres pg_dump -U rudia -Fc rudia > rudia-before-deploy.dump
```

Altere as versões no `.env` e execute:

```bash
docker compose pull
docker compose run --rm backend python manage.py migrate --noinput
docker compose run --rm backend python manage.py collectstatic --noinput
docker compose up -d
docker compose ps
curl --cacert certs/rudia.crt https://api.example.com/health/ready/
```

## Rollback

Restaure `BACKEND_VERSION` e `NGINX_VERSION` no `.env` para tags conhecidas e
imutáveis:

```bash
docker compose pull
docker compose up -d
curl --cacert certs/rudia.crt https://api.example.com/health/ready/
```

Migrações destrutivas exigem procedimento próprio. Prefira migrações
retrocompatíveis em duas etapas; se isso não for possível, pare a aplicação e
restaure o dump validado antes do release.
