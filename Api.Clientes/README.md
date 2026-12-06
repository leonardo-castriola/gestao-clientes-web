# Api.Clientes

![.NET 10.0](https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white)
![Language C#](https://img.shields.io/badge/Language-C%23-239120)
![Data Access Dapper](https://img.shields.io/badge/Data%20Access-Dapper-512BD4)
![Database SQL Server 2022](https://img.shields.io/badge/Database-SQL%20Server%202022-0078D4)
![Container Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-007EC6)](../LICENSE)

API REST desenvolvida em **ASP.NET Core (.NET 10)** com **Dapper** e **SQL Server** para gerenciamento completo (CRUD) de clientes.

## Tecnologias utilizadas

- **.NET 10** / ASP.NET Core Web API
- **Dapper** (`2.1.89`) para acesso leve e performático a dados
- **Microsoft.Data.SqlClient** (`7.1.1`)
- **SQL Server 2022** (container Docker)
- **Swagger / OpenAPI** (`Swashbuckle.AspNetCore`)
- **Docker** e **Docker Compose**

## Estrutura do projeto

```text
Api.Clientes/
├── Api.Clientes/
│   ├── Controllers/
│   │   └── ClienteController.cs      # Endpoints REST de clientes
│   ├── DTOs/
│   │   └── ClienteRequest.cs         # DTO de entrada para criação/atualização
│   ├── Entities/
│   │   └── Cliente.cs                # Entidade Cliente
│   ├── Repositories/
│   │   └── ClienteRepository.cs      # Acesso ao banco via Dapper
│   ├── appsettings.json              # Connection string e CORS
│   ├── Dockerfile                    # Imagem Docker da API
│   └── Program.cs                    # Configuração de serviços, Swagger e CORS
├── Script.sql                        # Script de criação da tabela CLIENTES
└── docker-compose.yml                # Orquestração da API + SQL Server
```

## Endpoints

Base URL padrão (Docker): `http://localhost:8081`

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/v1/clientes` | Lista todos os clientes cadastrados |
| `GET` | `/api/v1/clientes/{id}` | Busca um cliente por ID (`Guid`) |
| `POST` | `/api/v1/clientes` | Cadastra um novo cliente (`nome`, `email`, `cpf`) |
| `PUT` | `/api/v1/clientes/{id}` | Atualiza os dados de um cliente existente |
| `DELETE` | `/api/v1/clientes/{id}` | Exclui um cliente pelo ID |

Documentação interativa disponível em:
- **Swagger UI:** `http://localhost:8081/swagger`

## Como executar

### Com Docker Compose (recomendado)

```bash
docker compose up --build -d
```

Serviços iniciados:
- **API:** `http://localhost:8081`
- **SQL Server:** `localhost:1434` (usuário `sa`, senha definida em `docker-compose.yml`)

Após subir o banco pela primeira vez, execute o script [`Script.sql`](./Script.sql) no SQL Server para criar a tabela `CLIENTES`:

```sql
CREATE TABLE CLIENTES(
    ID           UNIQUEIDENTIFIER PRIMARY KEY,
    NOME         VARCHAR(150)     NOT NULL,
    EMAIL        VARCHAR(100)     NOT NULL,
    CPF          VARCHAR(14)      NOT NULL,
    DATACADASTRO DATETIME         DEFAULT GETDATE()
);
```

### Localmente com .NET CLI

Certifique-se de ajustar a `ConnectionStrings:DefaultConnection` em `Api.Clientes/appsettings.json` para apontar para o seu SQL Server local e execute:

```bash
dotnet restore Api.Clientes/Api.Clientes.csproj
dotnet run --project Api.Clientes/Api.Clientes.csproj
```

## CORS

A política de CORS configurada em `appsettings.json` permite requisições a partir de `http://localhost:4200` (front-end Angular).

## Licença

Este projeto está licenciado sob a **Licença MIT** — uso, modificação e distribuição livres. Consulte o arquivo [LICENSE](../LICENSE) na raiz do repositório.
