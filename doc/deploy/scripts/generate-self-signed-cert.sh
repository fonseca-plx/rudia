#!/bin/sh
set -eu

if [ "$#" -lt 2 ] || [ "$#" -gt 3 ]; then
    echo "Uso: $0 <dominio> <ip-publico> [diretorio-destino]" >&2
    exit 1
fi

domain=$1
public_ip=$2
destination=${3:-/opt/rudia/certs}
certificate="$destination/rudia.crt"
private_key="$destination/rudia.key"

if [ -e "$certificate" ] || [ -e "$private_key" ]; then
    echo "Certificado ou chave já existe em $destination; nenhum arquivo foi sobrescrito." >&2
    exit 1
fi

mkdir -p "$destination"
openssl req -x509 -nodes -newkey rsa:4096 \
    -keyout "$private_key" \
    -out "$certificate" \
    -days 365 \
    -subj "/CN=$domain" \
    -addext "subjectAltName=DNS:$domain,IP:$public_ip"

chmod 0600 "$private_key"
chmod 0644 "$certificate"

echo "Certificado criado em $certificate"
