FROM nginx:1.29.3-alpine

RUN apk upgrade --no-cache \
    && rm /etc/nginx/conf.d/default.conf
COPY nginx.conf.template /etc/nginx/templates/rudia.conf.template

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-check-certificate --spider --quiet https://127.0.0.1/nginx-health || exit 1
