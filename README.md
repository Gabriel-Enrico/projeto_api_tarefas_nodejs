# 📋 Tasks API

API RESTful em Node.js puro (sem frameworks) para gerenciamento completo de tarefas (CRUD) com importação via CSV.

---

## 🚀 Tecnologias

- **Node.js** (ESModules nativos)
- **http** (módulo nativo)
- **csv-parse** (leitura do arquivo CSV)

---

## 📁 Estrutura do Projeto

```
tasks-api/
├── src/
│   ├── middlewares/
│   │   └── json.js          # Middleware para parsear body JSON
│   ├── utils/
│   │   └── build-route-path.js  # Utilitário para rotas com regex
│   ├── database.js          # Camada de dados em memória
│   ├── routes.js            # Definição das rotas
│   ├── server.js            # Servidor HTTP principal
│   └── import-csv.js        # Script de importação CSV
├── tasks.csv                # Arquivo CSV de exemplo
└── package.json
```

---

## ⚙️ Instalação

```bash
# Clone o repositório e acesse a pasta
cd tasks-api

# Instale as dependências
npm install
```

---

## ▶️ Execução

```bash
# Iniciar o servidor (modo desenvolvimento com watch)
npm run dev

# Iniciar o servidor (produção)
npm start

# Rodar a importação do CSV (servidor deve estar rodando)
npm run import
```

O servidor sobe em: `http://localhost:3333`

---

## 📌 Rotas da API

### `POST /tasks`
Cria uma nova tarefa.

**Body:**
```json
{
  "title": "Minha tarefa",
  "description": "Descrição da tarefa"
}
```

**Resposta (201):**
```json
{
  "id": "uuid",
  "title": "Minha tarefa",
  "description": "Descrição da tarefa",
  "completed_at": null,
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

---

### `GET /tasks`
Lista todas as tarefas. Suporta filtro por `title` e `description`.

```
GET /tasks
GET /tasks?search=tarefa
```

---

### `PUT /tasks/:id`
Atualiza `title` e/ou `description` de uma tarefa.

**Body:**
```json
{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

---

### `DELETE /tasks/:id`
Remove uma tarefa pelo `id`.

---

### `PATCH /tasks/:id/complete`
Alterna o status de conclusão da tarefa (`completed_at`).

- Se estava `null` → preenche com a data atual
- Se já tinha data → volta para `null`

---

## 📥 Importação via CSV

O arquivo `tasks.csv` deve seguir o formato:

```csv
title,description
Task 01,Descrição da Task 01
Task 02,Descrição da Task 02
```

Com o servidor rodando, execute:

```bash
npm run import
```

O script lê cada linha do CSV e faz uma requisição `POST /tasks` automaticamente.

---

## ✅ Validações implementadas

- `title` e `description` são obrigatórios no `POST`
- Ao menos um campo (`title` ou `description`) é necessário no `PUT`
- Todas as rotas com `/:id` validam se a tarefa existe, retornando `404` com mensagem descritiva caso não seja encontrada
