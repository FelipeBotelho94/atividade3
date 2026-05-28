# Atividade 3 - Cloud Tasks App

Conforme orientação do professor em conversa realizada em 27/05/2026, a aplicação foi implementada e executada localmente devido à ausência de conta de faturamento ativa na Google Cloud.

A arquitetura proposta foi simulada localmente da seguinte forma:

- O **App Engine** foi substituído pelo servidor Express rodando localmente na porta 8080, servindo o front-end e o endpoint `POST /api/tasks`
- O **Firebase Firestore** foi substituído por persistência em arquivo `tasks.json` local, mantendo a mesma estrutura de dados (título, descrição, responsável e status)
- A **Cloud Function** `listTasks` foi simulada pelo endpoint `GET /api/tasks`, retornando todas as tarefas em formato JSON no navegador
