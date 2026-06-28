# Relatório de implementação do ambiente Docker de produção

**Projeto:** Rudia  
**Escopo:** Backend Django, Gunicorn, Nginx, PostgreSQL e automação de imagens  
**Data:** 21 de junho de 2026  
**Status:** Implementação concluída e validada localmente; suíte Django corrigida;
publicação e implantação não executadas

## 1. Objetivo

Este relatório documenta a implementação do ambiente de produção do backend
Rudia utilizando contêineres Docker. A solução prepara a aplicação para operar
em uma Azure VM com Nginx como ponto de entrada HTTPS, Gunicorn como servidor
WSGI, Django como aplicação e PostgreSQL como banco de dados.

A arquitetura implementada é:

```text
Cliente ou App Service Next.js
             │
           HTTPS
             │
             ▼
         Nginx :443
             │
       HTTP interno
             │
             ▼
      Gunicorn :8000
             │
           Django
             │
      Rede Docker interna
             │
             ▼
       PostgreSQL :5432
```

Somente o Nginx publica portas no host. Gunicorn e PostgreSQL permanecem
acessíveis exclusivamente pela rede interna do Docker Compose.

## 2. Escopo implementado

Foram implementados os seguintes itens:

- imagem Docker multi-stage do backend;
- execução do Django com Gunicorn e usuário não-root;
- imagem Docker própria para Nginx;
- terminação HTTPS com certificado OpenSSL autoassinado;
- proxy reverso Nginx para Gunicorn;
- entrega de arquivos estáticos e de mídia pelo Nginx;
- composição de produção com Backend, Nginx e PostgreSQL;
- persistência de banco, arquivos estáticos e mídia;
- secrets montados como arquivos em `/run/secrets`;
- endpoints de liveness e readiness;
- limites de CPU e memória dos serviços;
- pipeline GitHub Actions para teste, build, scan e push no Docker Hub;
- versionamento imutável de imagens por SHA e tag de versão;
- instruções de implantação, atualização, backup e rollback;
- script para geração segura do certificado autoassinado.

Não foram realizados push de imagens, alterações na Azure nem implantação em
produção.

## 3. Arquivos criados

| Arquivo | Finalidade |
|---|---|
| `.github/workflows/backend-images.yml` | Pipeline de teste, build, scan e publicação no Docker Hub |
| `deploy/docker-compose.yml` | Orquestração de produção na Azure VM |
| `deploy/compose-env-example` | Exemplo de variáveis não secretas do Compose |
| `deploy/README.md` | Runbook de instalação, deploy, atualização e rollback |
| `deploy/scripts/generate-self-signed-cert.sh` | Geração do certificado e chave OpenSSL |
| `rudia/backend/Dockerfile` | Imagem multi-stage do Django/Gunicorn |
| `rudia/backend/.dockerignore` | Exclusão de segredos e artefatos do contexto de build |
| `rudia/backend/entrypoint.sh` | Entrypoint mínimo que preserva sinais do processo |
| `rudia/backend/core/config.py` | Leitura de variáveis comuns, CSV e secrets por arquivo |
| `rudia/backend/core/health.py` | Endpoints de liveness e readiness |
| `rudia/backend/core/tests/test_health.py` | Testes dos endpoints de saúde |
| `rudia/nginx/Dockerfile` | Imagem configurada do Nginx |
| `rudia/nginx/.dockerignore` | Exclusões do contexto de build do Nginx |
| `rudia/nginx/nginx.conf.template` | Template do proxy reverso e servidor TLS |

## 4. Arquivos alterados

| Arquivo | Alteração |
|---|---|
| `rudia/backend/core/settings.py` | Secrets por arquivo, CORS restrito, proxy HTTPS, cookies seguros e HSTS configurável |
| `rudia/backend/core/urls.py` | Registro de `/health/live/` e `/health/ready/` |
| `rudia/backend/requirements.txt` | Inclusão de `gunicorn==23.0.0` |
| `rudia/backend/env-example` | Exemplos de CORS e CSRF para desenvolvimento |

## 5. Implementação do backend

### 5.1 Imagem multi-stage

O backend utiliza `python:3.12.11-slim-bookworm` em dois estágios:

1. o estágio `builder` instala ferramentas de compilação e gera wheels das
   dependências;
2. o estágio `runtime` instala somente os wheels e bibliotecas necessárias à
   execução.

Essa separação evita que compiladores e headers permaneçam na imagem final.
Também foram configurados:

- `PYTHONDONTWRITEBYTECODE=1`;
- `PYTHONUNBUFFERED=1`;
- usuário não-root `app`, UID `10001`;
- porta interna `8000`;
- health check nativo da imagem;
- logs do Gunicorn enviados para stdout e stderr;
- três workers e timeout de 60 segundos.

O comando de produção é equivalente a:

```bash
gunicorn core.wsgi:application \
  --bind 0.0.0.0:8000 \
  --workers 3 \
  --timeout 60 \
  --access-logfile - \
  --error-logfile -
```

Os arquivos de mídia versionados no projeto são preservados em
`/opt/rudia-media-seed`. Na primeira implantação, eles podem ser copiados para
o volume persistente sem sobrescrever arquivos existentes.

### 5.2 Entrypoint

O entrypoint executa somente o comando recebido:

```sh
#!/bin/sh
set -eu

exec "$@"
```

Migrações, `collectstatic` e carga de mídia não são executados automaticamente
em cada reinício. Essas ações permanecem como etapas explícitas de release,
evitando concorrência, alterações inesperadas de schema e perda de dados.

## 6. Configuração Django

### 6.1 Secrets por arquivo

Foi criado o helper `env_or_file`, que procura primeiro a variável tradicional
e depois a correspondente variável com sufixo `_FILE`.

Exemplos:

```text
DJANGO_SECRET_KEY_FILE=/run/secrets/django_secret_key
DATABASE_PASSWORD_FILE=/run/secrets/postgres_password
```

O valor do secret é lido em runtime. Dessa forma, senhas e chaves não são
gravadas no repositório, na imagem ou nas variáveis não secretas do Compose.

### 6.2 CORS e CSRF

O CORS global anteriormente habilitado foi substituído por uma lista explícita
em `CORS_ALLOWED_ORIGINS`. `CORS_ALLOW_ALL_ORIGINS` somente pode ser ativado
quando `DEBUG=1` e `DJANGO_CORS_ALLOWED_ALL_ORIGINS=1`.

Também foi adicionada a variável `CSRF_TRUSTED_ORIGINS` para registrar a origem
HTTPS confiável.

### 6.3 HTTPS atrás do proxy

As seguintes opções foram adicionadas:

```python
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = not DEBUG
CSRF_COOKIE_SECURE = not DEBUG
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"
```

O HSTS é controlado por `SECURE_HSTS_SECONDS` e começa desabilitado. Ele deve
ser ativado somente após a validação completa do domínio e do HTTPS, pois uma
configuração incorreta pode impedir o acesso dos clientes.

Também foi removida a ocorrência duplicada de `CommonMiddleware`.

## 7. Health checks

Foram adicionados dois endpoints públicos e restritos ao método GET:

| Endpoint | Função | Resposta saudável |
|---|---|---|
| `/health/live/` | Confirma que o processo Django responde | HTTP 200, `{"status": "ok"}` |
| `/health/ready/` | Executa `SELECT 1` no banco | HTTP 200, `{"status": "ok"}` |

Quando o banco não está disponível, readiness retorna:

```http
HTTP/1.1 503 Service Unavailable
Content-Type: application/json

{"status": "unavailable"}
```

O health check Docker do backend utiliza liveness. O Nginx somente é iniciado
pelo Compose depois que o backend está saudável, e o backend aguarda o health
check do PostgreSQL.

## 8. Implementação do Nginx

A imagem utiliza `nginx:1.27.5-alpine`. A configuração padrão foi removida e
substituída por um template processado pelo entrypoint oficial do Nginx.

O domínio é recebido pela variável `NGINX_HOST`, permitindo reutilizar a mesma
imagem em staging e produção.

### 8.1 HTTP e HTTPS

- a porta 80 redireciona permanentemente para HTTPS;
- a porta 443 aceita TLS 1.2 e TLS 1.3;
- certificado e chave são montados em modo somente leitura;
- o certificado não faz parte da imagem;
- o limite do corpo da requisição foi configurado em 20 MB.

### 8.2 Proxy reverso

O upstream aponta para `backend:8000` e encaminha:

- host original;
- IP remoto;
- cadeia `X-Forwarded-For`;
- protocolo original em `X-Forwarded-Proto`.

Foram configurados timeout de conexão de 10 segundos e timeout de leitura de
60 segundos.

### 8.3 Arquivos estáticos e mídia

O Nginx serve diretamente:

```text
/static/  → /var/www/static/
/media/   → /var/www/media/
```

Os diretórios são montados como volumes somente leitura no Nginx e como
volumes graváveis no backend.

## 9. Certificado autoassinado

O script `generate-self-signed-cert.sh` recebe domínio, IP público e diretório
de destino. O certificado é criado com:

- chave RSA de 4096 bits;
- validade de 365 dias;
- SAN contendo DNS e IP;
- chave privada com permissão `0600`;
- certificado com permissão `0644`.

O script não sobrescreve certificado ou chave existentes.

Como o certificado é autoassinado, o App Service Next.js e os demais clientes
precisam confiar explicitamente nele. A validação TLS não deve ser desabilitada
globalmente com `NODE_TLS_REJECT_UNAUTHORIZED=0`.

Em staging, enquanto o domínio público ainda não estiver registrado, o ambiente
pode ser publicado diretamente pelo IP público da VM. Nesse caso, use o IP como
identificador principal do certificado e também como `API_HOST`:

```bash
./scripts/generate-self-signed-cert.sh 203.0.113.10 203.0.113.10 /opt/rudia/certs
```

O certificado gerado conterá o IP no SAN, permitindo validar a API em
`https://203.0.113.10/`. Como o certificado continuará autoassinado, navegadores
e clientes HTTP precisarão aceitar ou confiar explicitamente nesse certificado.
O HSTS deve permanecer desabilitado em staging sem domínio, com
`SECURE_HSTS_SECONDS=0`.

## 10. Docker Compose de produção

### 10.1 Backend

- imagem obtida do Docker Hub;
- versão controlada por `BACKEND_VERSION`;
- sem porta publicada no host;
- secrets montados em `/run/secrets`;
- volumes persistentes para estáticos e mídia;
- limite de 768 MB e 1 CPU;
- reinício `unless-stopped`.

### 10.2 Nginx

- imagem obtida do Docker Hub;
- versão controlada por `NGINX_VERSION`;
- publicação das portas 80 e 443;
- certificado, estáticos e mídia montados como somente leitura;
- limite de 256 MB e 0,5 CPU;
- inicialização condicionada à saúde do backend.

### 10.3 PostgreSQL

- imagem oficial `postgres:17.5-alpine`;
- senha recebida por `POSTGRES_PASSWORD_FILE`;
- armazenamento persistente no host;
- health check com `pg_isready`;
- limite de 1 GB e 1 CPU;
- nenhuma porta publicada no host.

### 10.4 Variáveis do Compose

As principais variáveis são:

| Variável | Uso |
|---|---|
| `BACKEND_IMAGE_REPOSITORY` | Repositório da imagem Backend no Docker Hub |
| `NGINX_IMAGE_REPOSITORY` | Repositório da imagem Nginx no Docker Hub |
| `BACKEND_VERSION` | Tag imutável do backend |
| `NGINX_VERSION` | Tag imutável do Nginx |
| `RUDIA_ROOT` | Diretório persistente na VM |
| `API_HOST` | Domínio ou IP público da API |
| `FRONTEND_ORIGIN` | Origem HTTPS autorizada no CORS |
| `POSTGRES_DB` | Nome do banco |
| `POSTGRES_USER` | Usuário do banco |
| `SECURE_HSTS_SECONDS` | Tempo de HSTS, inicialmente zero |

Para staging sem domínio, um `.env` mínimo pode usar o IP público da VM:

```env
BACKEND_IMAGE_REPOSITORY=rudiacorporativo/rudia-be
NGINX_IMAGE_REPOSITORY=rudiacorporativo/rudia-nginx
BACKEND_VERSION=1.0.0
NGINX_VERSION=1.0.0
RUDIA_ROOT=/opt/rudia
API_HOST=203.0.113.10
FRONTEND_ORIGIN=https://frontend-staging.example.com
POSTGRES_DB=rudia
POSTGRES_USER=rudia
SECURE_HSTS_SECONDS=0
```

Quando o domínio definitivo for registrado, `API_HOST` deve ser atualizado para
o domínio da API e um novo certificado deve ser emitido para esse nome.

## 11. Pipeline de imagens

Foi criado um workflow GitHub Actions acionado por:

- pull requests que alterem Backend, Nginx ou o próprio workflow;
- pushes na branch `main`;
- tags no padrão `backend-v*`;
- execução manual.

O pipeline executa, nesta ordem:

1. inicialização de PostgreSQL de teste;
2. instalação das dependências Python;
3. `python manage.py check`;
4. suíte Django completa;
5. build da imagem Backend;
6. build da imagem Nginx;
7. scan de vulnerabilidades altas e críticas com Trivy;
8. autenticação no Docker Hub;
9. publicação das imagens com o SHA do commit;
10. em tags `backend-v*`, publicação adicional da versão sem o prefixo.

São necessários os seguintes secrets no repositório GitHub:

```text
DOCKERHUB_USERNAME
DOCKERHUB_TOKEN
```

Nenhuma imagem de produção utiliza a tag `latest`.

## 12. Fluxo operacional

### 12.1 Primeira implantação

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

Para staging de demonstração, os dados fictícios podem ser carregados após as
migrações e antes da liberação da aplicação:

```bash
docker compose run --rm backend python manage.py loaddata mock.json
```

Essa carga deve ser tratada como etapa explícita de bootstrap do ambiente de
staging, não como parte automática de toda atualização. Fixtures de demonstração
podem criar ou sobrescrever dados e podem falhar se executadas repetidamente
contra um banco já populado. Para recarregar uma demonstração do zero, prefira
um procedimento controlado de recriação/restauração do banco de staging.

Sem domínio, a verificação de saúde deve usar o IP público configurado em
`API_HOST`:

```bash
curl --cacert certs/rudia.crt https://203.0.113.10/health/ready/
```

### 12.2 Atualização

Antes da atualização, deve ser gerado um backup:

```bash
docker compose exec -T postgres \
  pg_dump -U rudia -Fc rudia > rudia-before-deploy.dump
```

Depois, as tags são alteradas no `.env` e os serviços atualizados:

```bash
docker compose pull
docker compose run --rm backend python manage.py migrate --noinput
docker compose run --rm backend python manage.py collectstatic --noinput
docker compose up -d
```

### 12.3 Rollback

O rollback da aplicação consiste em restaurar as tags imutáveis anteriores e
recriar os serviços:

```bash
docker compose pull
docker compose up -d
curl --cacert certs/rudia.crt https://api.example.com/health/ready/
```

Migrações destrutivas precisam de procedimento reverso próprio ou restauração
do backup. A estratégia recomendada é usar migrações retrocompatíveis em duas
etapas.

## 13. Segurança aplicada

- processos do backend executados sem privilégios de root;
- imagens base com versões explícitas;
- segredos excluídos do build e montados em runtime;
- certificado e chave fora das imagens;
- CORS restrito em produção;
- cookies de sessão e CSRF marcados como seguros;
- suporte correto a HTTPS atrás de proxy;
- banco e Gunicorn sem portas públicas;
- volumes do Nginx em modo somente leitura;
- limites de CPU e memória;
- scans Trivy antes da publicação;
- imagens de produção identificadas por tags imutáveis;
- health checks em todas as camadas relevantes;
- backup e rollback documentados.

Na Azure, o Network Security Group deve permitir publicamente somente 443,
opcionalmente 80 para redirecionamento, e 22 a partir de origem administrativa
restrita ou Azure Bastion. As portas 8000 e 5432 não devem ser abertas.

## 14. Validações executadas

| Validação | Resultado |
|---|---|
| `git diff --check` | Aprovado |
| Sintaxe dos scripts shell | Aprovado |
| `docker compose config --quiet` | Aprovado |
| `python manage.py check` | Aprovado, sem issues |
| Build da imagem Backend | Aprovado |
| Build da imagem Nginx | Aprovado |
| `nginx -t` com certificado temporário | Aprovado |
| Testes dos health checks | 3 testes aprovados |
| Testes dos health checks dentro da imagem | 3 testes aprovados |
| Suíte Django completa | 219 testes aprovados após correções da suíte |

Após a implementação inicial do ambiente Docker, a suíte completa ainda
registrava falhas preexistentes fora do escopo de infraestrutura. Em 27 de
junho de 2026, essas pendências foram tratadas para desbloquear a validação do
pipeline de imagens:

- inclusão de `python-dateutil` nas dependências do backend;
- normalização de cálculos monetários e conversão de `Decimal` em serializers;
- validação de capacidade máxima em serviços;
- validações de nome, descrição e visibilidade na criação de viagens;
- validações de nome, username, senha forte e data de nascimento em usuários;
- aceitação e normalização de CNPJ formatado no cadastro de parceiros;
- correção de teste de parceiro que comparava atributo da classe em vez da
  instância.

A verificação local de migrações indicou `No changes detected`, pois as
alterações foram feitas em validações, serializers, dependências e testes, sem
alteração de schema do banco.

O `check --deploy` também foi executado e retornou três avisos esperados no
ambiente local:

- HSTS ainda desabilitado;
- redirecionamento HTTPS feito pelo Nginx, não pelo Django;
- chave local de desenvolvimento insuficiente para produção.

Na produção, a chave será fornecida por secret e o HSTS poderá ser ativado
depois da validação do HTTPS.

## 15. Pendências conhecidas

As pendências anteriores da suíte Django foram corrigidas. O pipeline pode
agora avançar para a validação completa de teste, build, scan e publicação de
imagens.

Permanecem como ações externas para a implantação em nuvem:

1. cadastrar `DOCKERHUB_USERNAME` e `DOCKERHUB_TOKEN` no GitHub;
2. definir domínio e DNS da API para produção;
3. provisionar a Azure VM e seu Network Security Group;
4. integrar a VM ao Azure Key Vault com identidade gerenciada;
5. gerar e distribuir a confiança do certificado autoassinado;
6. executar staging antes da primeira implantação de produção;
7. configurar monitoramento, alertas e retenção de backups;
8. futuramente migrar o PostgreSQL para um serviço gerenciado em VNet.

## 16. Conclusão

O backend Rudia passou a contar com uma base de produção conteinerizada,
reproduzível e versionável. A separação entre Nginx, aplicação e banco reduz a
superfície exposta, enquanto health checks, secrets por arquivo, scans de
imagem, limites de recursos e rollback documentado tornam o processo de
implantação mais seguro e operacionalmente previsível.

A infraestrutura está pronta para a próxima etapa: validar o workflow GitHub
Actions, configurar os secrets externos, publicar as imagens no Docker Hub e
validar o deploy em staging antes da Azure VM de produção.
