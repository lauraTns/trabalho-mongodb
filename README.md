# ✅ Todo Mongo Demo (MongoDB + Node.js + Express + Mongoose)

Este projeto é uma aplicação **CRUD** para gerenciamento de **Usuários** e **Tarefas**, utilizando **MongoDB** como banco de dados, **Node.js + Express** no back-end e **Mongoose** para modelagem.

---

## 📌 Funcionalidades
- **Usuários**:
  - Criar, listar e excluir usuários.
- **Tarefas**:
  - Criar tarefas associadas a um usuário.
  - Listar tarefas com filtros.
  - Marcar tarefa como concluída.
  - Excluir tarefa.
- **Analytics**:
  - Agregação para exibir as **Top 5 Tags** (geral ou por usuário).

---

## ✅ Pré-requisitos
- **Podman Desktop** (ou Docker Desktop) com `podman-compose` ou `docker-compose`.
- **Node.js** LTS (>= 18).
- **MongoDB Compass** (opcional, para visualização do banco).

---

## 🚀 Como rodar o projeto

### 1. Subir MongoDB e Mongo Express (UI)
No diretório do arquivo `docker-compose.yml`:
```bash
podman-compose up -d
```
- **MongoDB**: `mongodb://localhost:27017`
- **Mongo Express (UI)**: [http://localhost:8081](http://localhost:8081)  
  **Credenciais padrão**:  
  - Usuário: `root`  
  - Senha: `example`

---

### 2. Instalar dependências e rodar a API
```bash
npm install
npm run dev
```
A API estará disponível em:  
```
http://localhost:3000
```

---

### 3. Conectar no MongoDB via MongoDB Compass
- Abra o **MongoDB Compass**.
- Clique em **New Connection**.
- Use a URI:
```
mongodb://root:example@localhost:27017
```
- Clique em **Connect**.

---

## 🔗 Endpoints da API

### **Usuários**
- `POST /users` → Criar usuário
- `GET /users` → Listar usuários
- `DELETE /users/:id` → Excluir usuário

### **Tarefas**
- `POST /tasks` → Criar tarefa
- `GET /tasks?userId=...&tag=...&done=true|false` → Listar tarefas com filtros
- `PATCH /tasks/:id/done` → Marcar tarefa como concluída
- `DELETE /tasks/:id` → Excluir tarefa

### **Analytics**
- `GET /tasks/analytics/top-tags?userId=...` → Top 5 tags (geral ou por usuário)

---

## ✅ Testes rápidos via **cURL**

Criar usuário:
```bash
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Ana Silva","email":"ana@example.com"}'
```

Criar tarefa (troque USER_ID):
```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"Estudar MongoDB","userId":"USER_ID","tags":["estudo","backend"]}'
```

Top tags:
```bash
curl "http://localhost:3000/tasks/analytics/top-tags?userId=USER_ID"
```

---

## 📂 Estrutura do Projeto
```
src/
  app.js              # Configuração do Express
  server.js           # Inicialização do servidor
  config/
    env.js            # Variáveis de ambiente
    db.js             # Conexão com MongoDB
  models/
    User.js           # Modelo de Usuário
    Task.js           # Modelo de Tarefa
  controllers/
    userController.js # Lógica de usuários
    taskController.js # Lógica de tarefas
  routes/
    userRoutes.js     # Rotas de usuários
    taskRoutes.js     # Rotas de tarefas
  middlewares/
    notFound.js       # Middleware para rota não encontrada
    errorHandler.js   # Middleware para erros
  utils/
    asyncHandler.js   # Wrapper para funções assíncronas
```