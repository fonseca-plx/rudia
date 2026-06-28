# Deploy do backend Rudia na Azure VM

Este runbook descreve a primeira implantação do ambiente de staging em uma
Azure VM usando Docker Compose, imagens publicadas no Docker Hub, certificado
autoassinado e dados fictícios para demonstração.

O staging pode operar temporariamente sem domínio público. Nesse caso, a API é
exposta por HTTPS no IP público da VM, por exemplo `https://203.0.113.10/`.

## 1. Pré-requisitos

- Azure VM Linux provisionada.
- Docker Engine instalado.
- Plugin Docker Compose instalado.
- Imagens publicadas no Docker Hub:
  - `rudiacorporativo/rudia-be:<versao>`
  - `rudiacorporativo/rudia-nginx:<versao>`
- IP público da VM conhecido.
- URL do frontend de staging conhecida.
- Porta `443/tcp` liberada no Network Security Group.
- Porta `80/tcp` liberada opcionalmente para redirecionamento HTTP para HTTPS.
- Porta `22/tcp` restrita ao IP administrativo ou acesso via Azure Bastion.

Não exponha `8000/tcp` nem `5432/tcp`; backend e PostgreSQL devem permanecer
acessíveis apenas na rede interna do Docker Compose.

## 2. Variáveis para substituir

Antes de executar os comandos, defina os valores reais:

```bash
export RUDIA_PUBLIC_IP="<IP_PUBLICO_DA_VM>"
export RUDIA_FRONTEND_ORIGIN="<URL_DO_FRONTEND_STAGING>"
export RUDIA_VERSION="<TAG_PUBLICADA_NO_DOCKER_HUB>"
```

Exemplo:

```bash
export RUDIA_PUBLIC_IP="203.0.113.10"
export RUDIA_FRONTEND_ORIGIN="https://frontend-staging.example.com"
export RUDIA_VERSION="1.0.0"
```

## 3. Preparar diretórios persistentes

Na VM:

```bash
sudo mkdir -p /opt/rudia/{certs,data/{media,postgres,static},secrets,scripts}
sudo chown -R "$USER":"$USER" /opt/rudia
sudo chown -R 10001:10001 /opt/rudia/data/media /opt/rudia/data/static
```

Copie estes arquivos do repositório para `/opt/rudia`:

```text
deploy/docker-compose.yml
deploy/compose-env-example
deploy/scripts/generate-self-signed-cert.sh
```

Estrutura esperada:

```text
/opt/rudia/docker-compose.yml
/opt/rudia/compose-env-example
/opt/rudia/scripts/generate-self-signed-cert.sh
```

## 4. Configurar `/opt/rudia/.env`

Crie o `.env` a partir do exemplo:

```bash
cd /opt/rudia
cp compose-env-example .env
chmod 0600 .env
```

Edite `/opt/rudia/.env`:

```env
BACKEND_IMAGE_REPOSITORY=rudiacorporativo/rudia-be
NGINX_IMAGE_REPOSITORY=rudiacorporativo/rudia-nginx
BACKEND_VERSION=<TAG_PUBLICADA_NO_DOCKER_HUB>
NGINX_VERSION=<TAG_PUBLICADA_NO_DOCKER_HUB>
RUDIA_ROOT=/opt/rudia
API_HOST=<IP_PUBLICO_DA_VM>
FRONTEND_ORIGIN=<URL_DO_FRONTEND_STAGING>
POSTGRES_DB=rudia
POSTGRES_USER=rudia
SECURE_HSTS_SECONDS=0
```

Ou gere o arquivo com os valores exportados:

```bash
cat > /opt/rudia/.env <<EOF
BACKEND_IMAGE_REPOSITORY=rudiacorporativo/rudia-be
NGINX_IMAGE_REPOSITORY=rudiacorporativo/rudia-nginx
BACKEND_VERSION=${RUDIA_VERSION}
NGINX_VERSION=${RUDIA_VERSION}
RUDIA_ROOT=/opt/rudia
API_HOST=${RUDIA_PUBLIC_IP}
FRONTEND_ORIGIN=${RUDIA_FRONTEND_ORIGIN}
POSTGRES_DB=rudia
POSTGRES_USER=rudia
SECURE_HSTS_SECONDS=0
EOF
chmod 0600 /opt/rudia/.env
```

Em staging sem domínio, mantenha `SECURE_HSTS_SECONDS=0`.

## 5. Criar secrets

Gere uma chave do Django em uma máquina com Python/Django disponível:

```bash
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
```

Na VM, grave os secrets sem quebra de linha final:

```bash
printf '%s' '<DJANGO_SECRET_KEY_FORTE>' > /opt/rudia/secrets/django_secret_key
printf '%s' '<SENHA_POSTGRES_FORTE>' > /opt/rudia/secrets/postgres_password
chmod 0600 /opt/rudia/secrets/*
```

Não grave esses valores no Git, em documentação, em imagens ou em variáveis de
CI/CD.

## 6. Gerar certificado autoassinado com IP

Enquanto não houver domínio, use o IP público como identificador do certificado:

```bash
cd /opt/rudia
chmod +x scripts/generate-self-signed-cert.sh
./scripts/generate-self-signed-cert.sh "$RUDIA_PUBLIC_IP" "$RUDIA_PUBLIC_IP" /opt/rudia/certs
```

O certificado ficará em:

```text
/opt/rudia/certs/rudia.crt
/opt/rudia/certs/rudia.key
```

Como o certificado é autoassinado, navegadores e clientes HTTP precisarão
aceitar ou confiar explicitamente no certificado. Não desabilite validação TLS
globalmente no frontend.

## 7. Primeira implantação

```bash
cd /opt/rudia

docker compose pull
docker compose up -d postgres

docker compose run --rm backend python manage.py migrate --noinput
docker compose run --rm backend python manage.py collectstatic --noinput
docker compose run --rm backend cp -an /opt/rudia-media-seed/. /app/media/

docker compose up -d backend nginx
docker compose ps
```

## 8. Carregar dados fictícios para demonstração

Execute esta etapa apenas no bootstrap do staging ou quando quiser preparar uma
nova demonstração em banco controlado:

```bash
cd /opt/rudia
docker compose run --rm backend python manage.py loaddata mock.json
```

Não inclua `loaddata mock.json` no fluxo normal de atualização. Fixtures de
demonstração podem falhar ou gerar efeitos indesejados se executadas
repetidamente contra um banco já populado.

Depois da carga inicial, gere um backup de referência da demo:

```bash
docker compose exec -T postgres pg_dump -U rudia -Fc rudia > rudia-staging-demo.dump
```

## 9. Smoke tests

Verifique os health checks:

```bash
curl --cacert certs/rudia.crt "https://${RUDIA_PUBLIC_IP}/health/live/"
curl --cacert certs/rudia.crt "https://${RUDIA_PUBLIC_IP}/health/ready/"
```

Resultado esperado:

```json
{"status": "ok"}
```

Verifique também:

```bash
docker compose ps
docker compose logs --tail=100 backend
docker compose logs --tail=100 nginx
```

No frontend de staging, valide:

- acesso à API em `https://<IP_PUBLICO_DA_VM>/`;
- login com usuário de demonstração;
- listagem de serviços;
- carregamento de imagens e mídia;
- criação ou consulta de viagem;
- ausência de erro de CORS/CSRF no navegador.

## 10. Atualização do staging

Atualize `BACKEND_VERSION` e `NGINX_VERSION` no `/opt/rudia/.env` para a nova
tag imutável publicada no Docker Hub.

Antes de atualizar, gere backup:

```bash
cd /opt/rudia
docker compose exec -T postgres pg_dump -U rudia -Fc rudia > rudia-before-staging-update.dump
```

Depois execute:

```bash
docker compose pull
docker compose run --rm backend python manage.py migrate --noinput
docker compose run --rm backend python manage.py collectstatic --noinput
docker compose up -d
docker compose ps
curl --cacert certs/rudia.crt "https://${RUDIA_PUBLIC_IP}/health/ready/"
```

## 11. Rollback

Restaure `BACKEND_VERSION` e `NGINX_VERSION` no `/opt/rudia/.env` para uma tag
conhecida e saudável.

```bash
cd /opt/rudia
docker compose pull
docker compose up -d
docker compose ps
curl --cacert certs/rudia.crt "https://${RUDIA_PUBLIC_IP}/health/ready/"
```

Se a atualização incluiu migrações destrutivas ou incompatíveis, restaure o
backup do banco em vez de apenas voltar a imagem. Prefira migrações
retrocompatíveis em duas etapas.

## 12. Checklist antes da demonstração

- Workflow GitHub Actions executado com sucesso.
- Imagens `rudiacorporativo/rudia-be` e `rudiacorporativo/rudia-nginx`
  publicadas com a tag escolhida.
- `/opt/rudia/.env` aponta para a tag correta.
- Certificado autoassinado aceito na máquina/navegador da demonstração.
- `curl /health/live/` e `curl /health/ready/` retornam `{"status": "ok"}`.
- Dados fictícios carregados.
- Backup `rudia-staging-demo.dump` criado após a carga dos dados.
- Frontend de staging aponta para `https://<IP_PUBLICO_DA_VM>`.
- Fluxo principal validado manualmente antes da reunião.
