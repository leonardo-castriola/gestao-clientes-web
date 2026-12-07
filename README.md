# gestao-clientes-web

![.NET 10.0](https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white)
![Language C#](https://img.shields.io/badge/Language-C%23-239120)
![Frontend Angular 22](https://img.shields.io/badge/Frontend-Angular%2022-DD0031?logo=angular&logoColor=white)
![Language TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)
![Styling Tailwind CSS 4](https://img.shields.io/badge/Styling-Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white)
![Database SQL Server 2022](https://img.shields.io/badge/Database-SQL%20Server%202022-0078D4)
![Container Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)
![Tests Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-007EC6)](./LICENSE)
[![Demo Online](https://img.shields.io/badge/Demo-Online%20(Vercel)-000000?logo=vercel&logoColor=white)](https://gestao-clientes-web.vercel.app)

Sistema full-stack de gestão de clientes e autenticação de usuários desenvolvido com **Angular 22**, **Tailwind CSS 4**, **.NET 10**, **Dapper**, **Entity Framework Core**, **SQL Server** e **Docker**.

> **Aplicação publicada:** [https://gestao-clientes-web.vercel.app](https://gestao-clientes-web.vercel.app) · **API (Swagger):** [gestaodeclientes.runasp.net/swagger](https://gestaodeclientes.runasp.net/swagger)

## Visão geral da arquitetura

O repositório é composto por três projetos independentes que trabalham integrados:

| Pasta | Descrição | Stack principal | Porta padrão | Documentação |
| :--- | :--- | :--- | :--- | :--- |
| [`Api.Usuarios`](./Api.Usuarios) | API de cadastro e autenticação de usuários com geração de token JWT | .NET 10, EF Core, FluentValidation, JWT, Scalar, SQL Server | `8080` | [README](./Api.Usuarios/README.md) |
| [`Api.Clientes`](./Api.Clientes) | API REST para CRUD completo de clientes | .NET 10, Dapper, Swagger/OpenAPI, SQL Server | `8081` | [README](./Api.Clientes/README.md) |
| [`Api.Host`](./Api.Host) | Host unificado das duas APIs para deploy em 1 website (MonsterASP.NET Free) | .NET 10, EF Core, Dapper, Swagger, SQL Server | — | [README](./Api.Host/README.md) |
| [`WebAngular`](./WebAngular) | Aplicação web responsiva com login, dashboard, proteção de rotas e CRUD de clientes | Angular 22, TypeScript, Tailwind CSS 4, AES-GCM | `4200` | [README](./WebAngular/README.md) |

## Fluxo da aplicação

1. O usuário cria uma conta ou realiza login pelo **WebAngular** (`http://localhost:4200`), comunicando-se com a **Api.Usuarios** (`http://localhost:8080/api/v1`).
2. A sessão autenticada (incluindo o token JWT) é criptografada com **AES-GCM** (`CriptografiaService`) e armazenada no `sessionStorage`.
3. O `AuthGuard` protege as rotas internas (`/dashboard`, `/cadastrar-cliente`, `/consultar-clientes`, `/editar-cliente`).
4. O `authInterceptor` anexa automaticamente o cabeçalho `Authorization: Bearer <token>` em todas as chamadas para a **Api.Clientes** (`http://localhost:8081/api/v1/clientes`).

## Como executar o sistema completo

### Opção 1: Subir tudo com um único Docker Compose (recomendado)

Na raiz do repositório, execute:

```bash
docker compose up --build -d
```

Esse comando sobe toda a stack integrada:
- **Frontend (`WebAngular` via Nginx):** `http://localhost:4200`
- **Api.Usuarios:** `http://localhost:8080` (Scalar UI em `http://localhost:8080/scalar/v1`)
- **Api.Clientes:** `http://localhost:8081` (Swagger UI em `http://localhost:8081/swagger`)
- **SQL Server (Usuários):** `localhost:1435`
- **SQL Server (Clientes):** `localhost:1434`

> Na primeira execução, lembre-se de aplicar as migrations da `Api.Usuarios` e executar [`Api.Clientes/Script.sql`](./Api.Clientes/Script.sql) no banco de clientes.

### Opção 2: Subir os projetos separadamente

#### 1. API de Usuários (Docker)

```bash
cd Api.Usuarios
docker compose up --build -d
```

#### 2. API de Clientes (Docker)

```bash
cd Api.Clientes
docker compose up --build -d
```

#### 3. Front-end Angular (Docker ou local)

```bash
cd WebAngular
# Via Docker:
docker compose up --build -d

# Ou localmente com Node.js:
npm install
npm start
```

## Deploy gratuito (MonsterASP.NET + Vercel)

O projeto está pronto para publicação gratuita com **MonsterASP.NET Free** (`Api.Host` + SQL Server) e **Vercel** (`WebAngular`). Consulte o passo a passo completo em [`DEPLOY.md`](./DEPLOY.md).

## Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose
- [Node.js](https://nodejs.org/) (LTS) e npm
- [.NET 10 SDK](https://dotnet.microsoft.com/) *(opcional, caso queira rodar as APIs fora do Docker)*

## Licença

Este projeto é software livre distribuído sob a **Licença MIT**. Você pode usar, copiar, modificar e distribuir livremente, mantendo o aviso de copyright. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
