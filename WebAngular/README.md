# WebAngular

![Frontend Angular 22](https://img.shields.io/badge/Frontend-Angular%2022-DD0031?logo=angular&logoColor=white)
![Language TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?logo=typescript&logoColor=white)
![Styling Tailwind CSS 4](https://img.shields.io/badge/Styling-Tailwind%20CSS%204-06B6D4?logo=tailwindcss&logoColor=white)
![Tests Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![Container Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-007EC6)](../LICENSE)

Aplicação front-end desenvolvida com **Angular 22**, **TypeScript** e **Tailwind CSS 4** para gestão de clientes e controle de acesso de usuários, integrada às APIs `Api.Usuarios` e `Api.Clientes`.

## Tecnologias utilizadas

- **Angular 22** (Standalone Components, Signals, Router, Reactive/Template Forms, HttpClient)
- **TypeScript 6**
- **Tailwind CSS 4** (`@tailwindcss/postcss`)
- **RxJS 7**
- **Web Crypto API (AES-GCM)** para criptografia dos dados de sessão no `sessionStorage`
- **Vitest 5** para testes unitários

## Funcionalidades

- **Autenticação de usuários (`/autenticar-usuario`):** login integrado à `Api.Usuarios` com armazenamento criptografado do token JWT em `sessionStorage`.
- **Criação de conta (`/criar-usuario`):** cadastro de novos usuários com perfil `Operador`.
- **Dashboard (`/dashboard`):** tela inicial autenticada com saudação, perfil do usuário e navegação principal.
- **Gestão de clientes:**
  - Cadastro de clientes (`/cadastrar-cliente`)
  - Consulta e exclusão de clientes (`/consultar-clientes`)
  - Edição de clientes (`/editar-cliente`)
- **Segurança no cliente:**
  - `AuthGuard` (`src/app/guards/auth.guard.ts`): protege as rotas privadas validando a presença do `accessToken` descriptografado.
  - `authInterceptor` (`src/app/interceptors/auth.interceptor.ts`): injeta automaticamente o cabeçalho `Authorization: Bearer <token>` nas requisições destinadas à `Api.Clientes`.
  - `CriptografiaService` (`src/app/services/criptografia.service.ts`): criptografa e descriptografa os dados da sessão utilizando AES-GCM.

## Estrutura de pastas

```text
WebAngular/
├── docs/
│   └── specify.md
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── cliente-form/         # Formulário reutilizável de cadastro/edição
│   │   │   └── navbar/               # Cabeçalho e navegação compartilhados
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts
│   │   ├── pages/
│   │   │   ├── autenticar-usuario/
│   │   │   ├── cadastrar-cliente/
│   │   │   ├── consultar-clientes/
│   │   │   ├── criar-usuario/
│   │   │   ├── dashboard/
│   │   │   └── editar-cliente/
│   │   ├── services/
│   │   │   ├── auth.service.ts       # Autenticação, sessão criptografada e logout
│   │   │   ├── cliente.service.ts    # Integração HTTP com Api.Clientes
│   │   │   └── criptografia.service.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   └── environments/
│       ├── environment.development.ts
│       └── environment.ts
├── angular.json
├── Dockerfile
├── nginx.conf
├── docker-compose.yml
└── package.json
```

## Configuração de ambiente

Em `src/environments/environment.development.ts`, as URLs das APIs estão configuradas para o ambiente local/Docker:

```ts
export const environment = {
  apiUsuarios: 'http://localhost:8080/api/v1',
  apiClientes: 'http://localhost:8081/api/v1',
  secretKey: '<chave-base64-aes-gcm>',
};
```

> Para build de produção, preencha também o arquivo `src/environments/environment.ts`.

## Como executar

### Com Docker Compose (recomendado)

```bash
docker compose up --build -d
```

A aplicação ficará disponível em `http://localhost:4200/` (servida via Nginx com suporte a rotas SPA).

### Localmente com Node.js / npm

#### Pré-requisitos
- **Node.js** (LTS / 24+) e **npm**
- APIs `Api.Usuarios` (porta `8080`) e `Api.Clientes` (porta `8081`) em execução

#### Instalação e servidor de desenvolvimento

```bash
npm install
npm start
```

A aplicação ficará disponível em `http://localhost:4200/`.

### Outros comandos úteis

```bash
# Build de produção
npm run build

# Executar testes unitários (Vitest)
npm test
```

## Licença

Este projeto está licenciado sob a **Licença MIT** — uso, modificação e distribuição livres. Consulte o arquivo [LICENSE](../LICENSE) na raiz do repositório.
