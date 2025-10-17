# Frontend - Interface React

## 🛠️ Stack
- **React.js + TypeScript**
- **Redux Toolkit** - Gerenciamento de estado
- **Styled Components** - CSS-in-JS
- **React Router** - Navegação
- **Axios** - Cliente HTTP
- **React Toastify** - Notificações

## 🚀 Execução

### Docker
```bash
docker-compose up frontend --build
```

### Local
```bash
npm install
cp env.example .env
npm run dev
```

**Acesse:** http://localhost:5173

## 📱 Páginas

- **Login/Registro** - Autenticação
- **Dashboard** - Visão geral
- **Pessoas** - CRUD de pessoas
- **Cursos** - CRUD de cursos
- **Inscrições** - CRUD de inscrições

## 🎨 Interface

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

## 🔐 Autenticação

- Login com JWT
- Proteção de rotas
- Interceptors automáticos
- Logout com limpeza de estado

## 📊 Estado Global (Redux)

**Slices:**
- `authSlice` - Autenticação
- `peopleSlice` - Pessoas
- `coursesSlice` - Cursos
- `enrollmentsSlice` - Inscrições
- `uiSlice` - Interface

## 🎯 Funcionalidades Avançadas

- **Filtros por texto** (nome, email, CPF)
- **Filtros por status** (ativo/inativo)
- **Filtros por datas** (período)
- **Ordenação** ascendente/descendente
- **Paginação** para grandes volumes
- **Modais de confirmação**

## 🧪 Validação

**React Hook Form:**
- Validação em tempo real
- Mensagens de erro claras
- Campos obrigatórios
- Formatos específicos (email, CPF)

## 🐳 Docker

Container otimizado com:
- Node.js 20 Alpine
- Hot reload para desenvolvimento
- Volumes para código local

---

**Interface moderna e responsiva desenvolvida com React.js**