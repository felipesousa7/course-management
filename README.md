# Sistema de Gerenciamento de Cursos

## 📋 Sobre o Projeto

Sistema completo de gerenciamento de cursos, pessoas e inscrições desenvolvido para o estudo de caso. Implementa CRUD completo com autenticação JWT, interface responsiva e API RESTful.

## 🛠️ Tecnologias

**Frontend:** React.js + TypeScript + Redux + Styled Components  
**Backend:** Node.js + TypeScript + Express + Prisma + PostgreSQL  
**DevOps:** Docker + Docker Compose

## 🚀 Como Executar

### Com Docker (Recomendado)
```bash
git clone <repo>
cd prova-react-node-02400-2025-438.449.488-21
cp docker.env.example docker.env
docker-compose up --build
```

**Acesse:** http://localhost:5173

### Desenvolvimento Local
```bash
# Backend
cd backend
npm install
cp env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev

# Frontend
cd frontend
npm install
cp env.example .env
npm run dev
```

## 🔐 Login Padrão
- **Admin:** `admin@test.com` / `123456`
- **Usuário:** `user@test.com` / `123456`

## 📡 API Endpoints

### Autenticação
- `POST /auth/register` - Registrar usuário
- `POST /auth/login` - Fazer login
- `GET /auth/me` - Dados do usuário

### CRUD Completo
- **Pessoas:** `GET|POST|PUT|DELETE /people`
- **Cursos:** `GET|POST|PUT|DELETE /courses`  
- **Inscrições:** `GET|POST|PUT|DELETE /enrollments`

Todos os endpoints suportam filtros e ordenação.

## 🏗️ Arquitetura

### Backend (Node.js + TypeScript)
- **Express.js** - Framework web
- **Prisma** - ORM para PostgreSQL
- **JWT** - Autenticação
- **Joi** - Validação de dados
- **Bcrypt** - Hash de senhas
- **Helmet** - Headers de segurança
- **Rate Limiting** - Proteção contra ataques

### Frontend (React.js + TypeScript)
- **Redux Toolkit** - Gerenciamento de estado
- **Styled Components** - CSS-in-JS
- **React Router** - Navegação
- **Axios** - Cliente HTTP
- **React Toastify** - Notificações
- **React Hook Form** - Formulários

## 📱 Interface do Usuário

### Páginas
- **Login/Registro** - Autenticação
- **Dashboard** - Visão geral
- **Pessoas** - CRUD de pessoas
- **Cursos** - CRUD de cursos
- **Inscrições** - CRUD de inscrições

### Componentes
- **Button** - Botões reutilizáveis
- **Input** - Campos de entrada
- **Table** - Tabelas ordenáveis
- **Modal** - Janelas modais
- **Select** - Seletores

### Funcionalidades
- **Design responsivo** (desktop/mobile)
- **Filtros dinâmicos** em todas as listagens
- **Ordenação** por qualquer coluna
- **Validação** em tempo real
- **Notificações** toast
- **Estados de loading**

## 🗄️ Banco de Dados

### Modelos
- **User** - Usuários do sistema (id, email, password, name)
- **Person** - Pessoas cadastradas (id, name, email, cpf)
- **Course** - Cursos disponíveis (id, name, description, workload, startDate, endDate)
- **Enrollment** - Inscrições (id, personId, courseId, active, grade, enrollmentDate)

### Relacionamentos
- Person → Enrollment (1:N)
- Course → Enrollment (1:N)
- Cascade delete configurado

## 🔐 Segurança

### Backend
- Middleware de autenticação JWT
- Validação de dados com Joi
- Hash de senhas com bcrypt
- Headers de segurança (Helmet)
- Rate limiting
- CORS configuration

### Frontend
- Login com JWT
- Proteção de rotas
- Interceptors automáticos
- Logout com limpeza de estado

## 📊 Respostas da API

### Sucesso
```json
{
  "success": true,
  "message": "Operação realizada",
  "data": { ... }
}
```

### Erro
```json
{
  "success": false,
  "message": "Descrição do erro"
}
```

## ✨ Funcionalidades

- ✅ **CRUD completo** para todas as entidades
- ✅ **Sistema de autenticação** JWT
- ✅ **Interface responsiva** e moderna
- ✅ **Filtros e ordenação** em tabelas
- ✅ **Validações robustas** frontend/backend
- ✅ **Dockerização completa**
- ✅ **Seeds automáticos** com dados de exemplo

## 🧪 Dados de Teste

Seeds automáticos com:
- 2 usuários (admin/user)
- 3 pessoas com CPFs válidos
- 3 cursos
- 4 inscrições

## 🏗️ Estrutura

```
prova-react-node-02400-2025-438.449.488-21/
├── backend/          # API Node.js + Prisma
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── schemas/
│   ├── prisma/
│   └── Dockerfile
├── frontend/         # React + Redux
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── services/
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

**Sistema desenvolvido seguindo as melhores práticas de desenvolvimento fullstack**