# Backend - API RESTful

## 🛠️ Stack
- **Node.js + TypeScript**
- **Express.js** - Framework web
- **Prisma** - ORM para PostgreSQL
- **JWT** - Autenticação
- **Joi** - Validação de dados

## 🚀 Execução

### Docker
```bash
docker-compose up backend --build
```

### Local
```bash
npm install
cp env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

## 📡 Endpoints

### Autenticação
- `POST /auth/register` - Registrar usuário
- `POST /auth/login` - Login
- `GET /auth/me` - Dados do usuário

### CRUD
- **Pessoas:** `GET|POST|PUT|DELETE /people`
- **Cursos:** `GET|POST|PUT|DELETE /courses`
- **Inscrições:** `GET|POST|PUT|DELETE /enrollments`

## 🗄️ Banco de Dados

**Modelos:**
- `User` - Usuários do sistema
- `Person` - Pessoas cadastradas
- `Course` - Cursos disponíveis
- `Enrollment` - Inscrições

**Relacionamentos:**
- Person → Enrollment (1:N)
- Course → Enrollment (1:N)

## 🔐 Segurança

- Middleware de autenticação JWT
- Validação de dados com Joi
- Hash de senhas com bcrypt
- Headers de segurança (Helmet)
- Rate limiting

## 📊 Respostas

**Sucesso:**
```json
{
  "success": true,
  "message": "Operação realizada",
  "data": { ... }
}
```

**Erro:**
```json
{
  "success": false,
  "message": "Descrição do erro"
}
```

## 🧪 Dados de Teste

Seeds automáticos com:
- 2 usuários (admin/user)
- 3 pessoas com CPFs válidos
- 3 cursos
- 4 inscrições

---

**API robusta e escalável desenvolvida com TypeScript**