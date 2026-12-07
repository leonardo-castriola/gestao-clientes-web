# Api.Host

![.NET 10.0](https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet&logoColor=white)
![Language C#](https://img.shields.io/badge/Language-C%23-239120)
![Database SQL Server](https://img.shields.io/badge/Database-SQL%20Server-0078D4)
[![License: MIT](https://img.shields.io/badge/License-MIT-007EC6)](../LICENSE)

Host ASP.NET Core unificado criado para publicar a **Api.Usuarios** e a **Api.Clientes** juntas em um único website e um único banco SQL Server (como no plano gratuito do **MonsterASP.NET**), mantendo os dois projetos originais intactos para execução via Docker Compose.

## O que este host faz

- Carrega os controllers de `Api.Usuarios` (`/api/v1/usuario/*`) e `Api.Clientes` (`/api/v1/clientes/*`) no mesmo processo.
- Compartilha a mesma `ConnectionStrings:DefaultConnection` (SQL Server) entre Entity Framework Core (`PERFIS` / `USUARIOS`) e Dapper (`CLIENTES`).
- Executa automaticamente `Database.Migrate()` e `GarantirTabelaCriada()` na inicialização (`Database:AutoMigrate = true`).
- Expõe Swagger unificado em `/swagger` (com redirecionamento a partir de `/`) e healthcheck em `/health`.

## Publicação

```bash
dotnet publish Api.Host.csproj -c Release -o ./publish
```

Para o passo a passo completo de hospedagem gratuita no **MonsterASP.NET** + **Vercel**, consulte [`DEPLOY.md`](../DEPLOY.md).
