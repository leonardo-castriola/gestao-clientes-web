# Api.Usuarios

![.NET 10.0](https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white)
![Language C#](https://img.shields.io/badge/Language-C%23-239120)
![ORM EF Core 10](https://img.shields.io/badge/ORM-EF%20Core%2010-512BD4)
![Auth JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)
![Database SQL Server 2022](https://img.shields.io/badge/Database-SQL%20Server%202022-0078D4)
![Container Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-007EC6)](../LICENSE)

API REST desenvolvida em **ASP.NET Core (.NET 10)** em arquitetura em camadas (Domain, Application, Infrastructure e API) para cadastro e autenticação de usuários com **JWT (JSON Web Token)**, **Entity Framework Core** e **FluentValidation**.

## Tecnologias utilizadas

- **.NET 10** / ASP.NET Core Web API
- **Entity Framework Core 10** + **SQL Server 2022**
- **FluentValidation** (`12.2.0`) para validação de regras de domínio
- **JWT Bearer** (`Microsoft.AspNetCore.Authentication.JwtBearer`) para geração de tokens assinados com HMAC-SHA256
- **SHA-256** para hash de senhas
- **Scalar** (`Scalar.AspNetCore`) + **OpenAPI** para documentação interativa da API
- **Docker** e **Docker Compose**

## Arquitetura do projeto

```text
Api.Usuarios/
├── Api.Usuarios/                     # Camada de apresentação (Controllers, Program.cs, Dockerfile)
│   └── Controllers/
│       └── UsuarioController.cs
├── Api.Usuarios.Application/         # Casos de uso, DTOs, serviços e helper JWT
│   ├── DTOs/
│   ├── Helpers/JwtTokenHelper.cs
│   └── Services/UsuarioService.cs
├── Api.Usuarios.Domain/              # Entidades e validações de domínio
│   ├── Entities/ (Usuario, Perfil)
│   └── Validators/ (UsuarioValidator)
├── Api.Usuarios.Infrastructure/      # Persistência (EF Core, Mappings, Migrations, Repositories)
│   ├── Contexts/DataContext.cs
│   ├── Mappings/
│   ├── Migrations/
│   └── Repositories/
└── docker-compose.yml                # Orquestração da API + SQL Server
```

## Endpoints

Base URL padrão (Docker): `http://localhost:8080`

| Método | Rota | Descrição | Retornos |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/usuario/criar` | Cadastra um novo usuário (`nome`, `email`, `senha`) vinculado automaticamente ao perfil `Operador` | `201 Created`, `400 Bad Request`, `409 Conflict` |
| `POST` | `/api/v1/usuario/autenticar` | Autentica usuário (`email`, `senha`) e retorna os dados da sessão + `accessToken` JWT (expira em 1h) | `200 OK`, `401 Unauthorized` |

Documentação interativa disponível em:
- **Scalar UI:** `http://localhost:8080/scalar/v1`

## Como executar

### Com Docker Compose (recomendado)

```bash
docker compose up --build -d
```

Serviços iniciados:
- **API:** `http://localhost:8080`
- **SQL Server:** `localhost:1435` (com healthcheck configurado)

### Aplicando as Migrations (Entity Framework Core)

Caso o banco ainda não possua as tabelas `PERFIL` e `USUARIO`, aplique as migrations existentes:

```bash
dotnet ef database update --project Api.Usuarios.Infrastructure --startup-project Api.Usuarios
```

### Localmente com .NET CLI

Ajuste a connection string em `Api.Usuarios.Infrastructure/Contexts/DataContext.cs` caso rode fora do Docker e execute:

```bash
dotnet restore Api.Usuarios/Api.Usuarios.csproj
dotnet run --project Api.Usuarios/Api.Usuarios.csproj
```

## CORS

Configurado em `Program.cs` para aceitar requisições do front-end Angular em `http://localhost:4200`.

## Licença

Este projeto está licenciado sob a **Licença MIT** — uso, modificação e distribuição livres. Consulte o arquivo [LICENSE](../LICENSE) na raiz do repositório.
