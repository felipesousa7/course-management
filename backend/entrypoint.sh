#!/bin/sh

echo "🚀 Iniciando setup do backend..."

# Aguardar o banco de dados estar disponível
echo "⏳ Aguardando banco de dados..."
until nc -z db 5432; do
  echo "Banco não disponível ainda, aguardando..."
  sleep 2
done

echo "✅ Banco de dados disponível!"

# Executar migrações
echo "📦 Executando migrações do Prisma..."
npx prisma migrate deploy

# Executar seed
echo "🌱 Executando seed do banco de dados..."
npx prisma db seed

# Iniciar aplicação
echo "🎯 Iniciando aplicação..."
exec "$@"
