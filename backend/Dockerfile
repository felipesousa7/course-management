FROM node:18-alpine

# Instalar netcat para verificar conectividade
RUN apk add --no-cache netcat-openbsd

WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências
RUN npm ci

# Copiar código fonte
COPY . .

# Gerar cliente Prisma
RUN npx prisma generate

# Expor porta
EXPOSE 3001

# Usar entrypoint personalizado
ENTRYPOINT ["sh", "entrypoint.sh"]
CMD ["npm", "run", "dev"]
