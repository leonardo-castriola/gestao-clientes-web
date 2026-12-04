# gestao-clientes-web

Sistema full-stack de gestão de clientes e autenticação de usuários desenvolvido com **Angular 22**, **Tailwind CSS 4**, **.NET 10**, **Dapper**, **Entity Framework Core**, **SQL Server** e **Docker**.

## Visão geral da arquitetura

O repositório é composto por três projetos independentes que trabalham integrados:

| Pasta | Descrição | Stack principal | Porta padrão | Documentação |
| :--- | :--- | :--- | :--- | :--- |
| [`Api.Usuarios`](./Api.Usuarios) | API de cadastro e autenticação de usuários com geração de token JWT | .NET 10, EF Core, FluentValidation, JWT, Scalar, SQL Server | `8080` | [README](./Api.Usuarios/README.md) |
| [`Api.Clientes`](./Api.Clientes) | API REST para CRUD completo de clientes | .NET 10, Dapper, Swagger/OpenAPI, SQL Server | `8081` | [README](./Api.Clientes/README.md) |
| [`WebAngular`](./WebAngular) | Aplicação web responsiva com login, dashboard, proteção de rotas e CRUD de clientes | Angular 22, TypeScript, Tailwind CSS 4, AES-GCM | `4200` | [README](./WebAngular/README.md) |

## Fluxo da aplicação

1. O usuário cria uma conta ou realiza login pelo **WebAngular** (`http://localhost:4200`), comunicando-se com a **Api.Usuarios** (`http://localhost:8080/api/v1`).
2. A sessão autenticada (incluindo o token JWT) é criptografada com **AES-GCM** (`CriptografiaService`) e armazenada no `sessionStorage`.
3. O `AuthGuard` protege as rotas internas (`/dashboard`, `/cadastrar-cliente`, `/consultar-clientes`, `/editar-cliente`).
4. O `authInterceptor` anexa automaticamente o cabeçalho `Authorization: Bearer <token>` em todas as chamadas para a **Api.Clientes** (`http://localhost:8081/api/v1/clientes`).

## Como executar o sistema completo

### 1. Subir a API de Usuários (Docker)

```bash
cd Api.Usuarios
docker compose up --build -d
```

- API disponível em `http://localhost:8080` (documentação Scalar em `http://localhost:8080/scalar/v1`)
- SQL Server na porta `1435`

### 2. Subir a API de Clientes (Docker)

```bash
cd Api.Clientes
docker compose up --build -d
```

- API disponível em `http://localhost:8081` (documentação Swagger em `http://localhost:8081/swagger`)
- SQL Server na porta `1434`
- Execute o script [`Api.Clientes/Script.sql`](./Api.Clientes/Script.sql) no banco para criar a tabela `CLIENTES`.

### 3. Iniciar o Front-end Angular

```bash
cd WebAngular
npm install
npm start
```

- Aplicação web disponível em `http://localhost:4200`

## Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose
- [Node.js](https://nodejs.org/) (LTS) e npm
- [.NET 10 SDK](https://dotnet.microsoft.com/) *(opcional, caso queira rodar as APIs fora do Docker)*
