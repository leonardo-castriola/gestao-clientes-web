# Especificação e análise atual do projeto WebAngular

## 1. Visão geral

O projeto WebAngular é uma aplicação frontend desenvolvida em Angular 22 para autenticação de usuários e futura administração de clientes. A aplicação utiliza formulários reativos, chamadas HTTP, proteção de rotas e armazenamento de sessão.

O projeto foi criado pelo Angular CLI, utiliza componentes standalone e tem como base o TypeScript 6.0, RxJS 7.8 e Tailwind CSS 4.

## 2. Tecnologias utilizadas

- Angular `^22.2.0`
- Angular CLI e Angular Build `^22.2.6`
- TypeScript `~6.0.2`
- RxJS `~7.8.0`
- Angular Router
- Angular Reactive Forms
- Angular HttpClient
- Tailwind CSS `^4.1.12`
- PostCSS `^8.5.3`
- Vitest `^5.0.0`
- jsdom `^30.0.0`
- Prettier `^3.8.1`
- Web Crypto API

## 3. Scripts disponíveis

O arquivo `package.json` define os seguintes comandos:

- `npm start` ou `npm run start`: inicia o servidor de desenvolvimento.
- `npm run build`: gera o build da aplicação.
- `npm run watch`: gera builds de desenvolvimento continuamente.
- `npm run test`: executa os testes unitários com Vitest.

O servidor de desenvolvimento padrão é disponibilizado em `http://localhost:4200/`.

## 4. Arquitetura

### Inicialização

O bootstrap da aplicação está em `src/main.ts`. Ele:

- Inicializa o componente raiz `App`
- Configura o roteador
- Configura o `HttpClient`
- Registra listeners globais de erros do navegador

O componente raiz em `src/app/app.ts` contém apenas o `RouterOutlet`. O HTML raiz em `src/app/app.html` também se limita ao elemento `router-outlet`.

### Configuração da aplicação

O arquivo `src/app/app.config.ts` fornece:

- `provideRouter(routes)`
- `provideHttpClient()`
- `provideBrowserGlobalErrorListeners()`

Isso configura a aplicação como uma aplicação Angular standalone com roteamento e HTTP disponíveis para os componentes.

## 5. Integração com APIs

A aplicação está preparada para se comunicar com duas APIs REST:

- API de usuários: `http://localhost:8080/api/v1`
- API de clientes: `http://localhost:8081/api/v1`

As configurações do ambiente de desenvolvimento estão em `src/environments/environment.development.ts`.

O ambiente de produção em `src/environments/environment.ts` está vazio:

- `apiUsuarios: ''`
- `apiClientes: ''`
- `secretKey: ''`

Portanto, o comportamento completo depende das configurações fornecidas pelo ambiente de desenvolvimento e de que as APIs estejam disponíveis nas portas configuradas.

## 6. Rotas

As rotas são declaradas em `src/app/app.routes.ts`.

| Caminho | Componente | Proteção |
|---|---|---|
| `/` | Redirecionamento | Pública |
| `/autenticar-usuario` | `AutenticarUsuario` | Pública |
| `/criar-usuario` | `CriarUsuario` | Pública |
| `/dashboard` | `Dashboard` | `AuthGuard` |
| `/cadastrar-cliente` | `CadastrarCliente` | `AuthGuard` |
| `/consultar-clientes` | `ConsultarClientes` | `AuthGuard` |
| `/editar-cliente` | `EditarCliente` | `AuthGuard` |

A rota vazia redireciona para `/autenticar-usuario`.

As páginas de cadastro, consulta e edição de clientes possuem apenas componentes gerados pelo Angular e ainda não estão implementadas funcionalmente.

## 7. Autenticação

### Tela de autenticação

A página `src/app/pages/autenticar-usuario/autenticar-usuario.ts` apresenta um formulário reativo com:

- E-mail obrigatório e em formato válido
- Senha obrigatória
- Senha válida com pelo menos oito caracteres
- Pelo menos uma letra maiúscula
- Pelo menos uma letra minúscula
- Pelo menos um número
- Pelo menos um símbolo
- Proibição de espaços

O envio realiza uma requisição `POST` para:

```text
/usuario/autenticar
```

na API de usuários configurada no ambiente.

Após sucesso:

1. Os dados retornados pela API são criptografados.
2. O texto criptografado é salvo em `sessionStorage` sob a chave `usuario`.
3. O navegador é redirecionado para `/dashboard`.

Em caso de erro, a aplicação tenta exibir `e.error.message`.

O template contém uma interface responsiva construída com Tailwind, validações visuais, mensagens de erro acessíveis e link para o cadastro de usuário.

### Cadastro de usuários

A página `src/app/pages/criar-usuario/criar-usuario.ts` possui um formulário reativo com:

- Nome obrigatório e com no mínimo oito caracteres
- E-mail obrigatório e em formato válido
- Senha com as mesmas regras exigidas na autenticação

O envio realiza uma requisição `POST` para:

```text
/usuario/criar
```

Se a API responder com sucesso, a mensagem recebida em `response.mensagem` é exibida e o formulário é resetado. Em caso de erro, tenta-se exibir `e.error.message`.

## 8. Proteção de sessão

A classe `AuthGuard` em `src/app/guards/auth.guard.ts` protege as rotas internas.

O guard:

1. Tenta ler o item `usuario` de `sessionStorage`.
2. Descriptografa seu conteúdo.
3. Verifica se o objeto resultante contém uma propriedade `accessToken`.
4. Aceita somente valores textuais não vazios.
5. Redireciona para `/autenticar-usuario` quando não existe sessão válida ou ocorre falha na descriptografia.

A proteção é baseada em dados mantidos no navegador e não em uma validação direta do token junto ao backend durante a navegação.

## 9. Criptografia

O `CriptografiaService` em `src/app/services/criptografia.service.ts` utiliza a Web Crypto API com AES-GCM.

Características:

- Importa uma chave AES de 256 bits a partir de uma chave Base64
- Gera aleatoriamente um IV de 12 bytes
- Serializa valores para JSON antes da criptografia
- Concatena IV e conteúdo criptografado em um único array de bytes
- Converte o resultado final para Base64
- Decodifica o texto Base64, separa o IV e realiza a descriptografia
- Converte o conteúdo criptografado de volta para JSON

A chave criptográfica está configurada no ambiente de desenvolvimento. Ela não deve ser tratada como chave segura para produção apenas por estar no frontend.

## 10. Dashboard

A página `src/app/pages/dashboard/dashboard.ts`:

- Executa uma leitura da sessão durante `ngOnInit`
- Descriptografa os dados armazenados
- Exibe o nome do usuário
- Exibe o perfil do usuário em um sinal
- Permite confirmar o logout
- Remove os dados de `usuario`
- Limpa todo o `sessionStorage`
- Redireciona para `/`

O template contém:

- Cabeçalho com identidade da aplicação
- Menu para dashboard
- Link para cadastro de cliente
- Link para consulta de clientes
- Mensagem de boas-vindas
- Botão de logout

O texto atual do perfil pode ser mostrado junto ao conteúdo fixo “Operador”.

## 11. Funcionalidades de clientes

Os seguintes componentes estão registrados nas rotas, mas não possuem funcionalidades implementadas:

- `CadastrarCliente`
- `ConsultarClientes`
- `EditarCliente`

Os templates de cadastro, consulta e edição exibem somente a mensagem padrão `<p>* works!</p>`.

Não existem atualmente:

- Formulários de clientes
- Chamadas à API de clientes
- Listagem de clientes
- Pesquisa ou filtros
- Paginação
- Cadastro de clientes
- Atualização de clientes
- Exclusão de clientes
- Navegação específica para editar um registro

A API de clientes está configurada no ambiente de desenvolvimento, mas não é utilizada por nenhum componente.

## 12. Interface e estilos

A interface utiliza classes utilitárias Tailwind diretamente nos templates. As páginas principais apresentam:

- Tema escuro predominante
- Gradientes azulados
- Cartões com bordas e sombras
- Campos de formulário com estados de validação
- Mensagens de sucesso e erro
- Layout responsivo
- Navegação simples no dashboard
- Controles com estados de foco e hover

O Tailwind é importado no arquivo global `src/styles.css`. Os arquivos CSS específicos dos componentes estão vazios ou não contêm regras relevantes no estado atual.

O idioma configurado no documento HTML é `en`, embora a interface esteja majoritariamente em português.

## 13. Build e ambientes

O projeto possui configuração de build para:

- Produção
- Desenvolvimento

A configuração de desenvolvimento:

- Desativa otimizações
- Desativa licenças extraídas
- Habilita source maps
- Substitui o ambiente vazio pelo ambiente de desenvolvimento

O limite inicial configurado para produção é de 500 kB para aviso e 1 MB para erro. CSS de componente possui aviso em 4 kB e erro em 8 kB.

Os assets públicos são obtidos da pasta `public/`.

## 14. Testes

Existe apenas o teste da aplicação em `src/app/app.spec.ts`.

Os testes verificam:

- Se o componente raiz pode ser criado
- Se o componente renderiza um título

O segundo teste espera pelo texto `Hello, WebAngular`, que não existe no HTML atual. Portanto, o teste parece desatualizado em relação ao componente implementado.

Não existem testes encontrados para:

- Autenticação
- Cadastro de usuário
- Guardas de rota
- Criptografia
- Dashboard
- Cadastro de clientes
- Consulta de clientes
- Edição de clientes

## 15. Estado geral do projeto

O projeto possui uma base funcional de autenticação de usuários e proteção de áreas internas. As principais áreas já implementadas são:

- Configuração Angular
- Roteamento
- Autenticação
- Cadastro de usuários
- Dashboard
- Proteção por guard
- Criptografia de sessão
- Interface com Tailwind

As principais áreas que ainda estão incompletas são:

- CRUD de clientes
- Integração da aplicação com a API de clientes
- Configuração real de produção
- Testes unitários cobrindo os comportamentos da aplicação
- Correção do teste existente desatualizado
- Navegação completa para edição de clientes

## 16. Observações técnicas

- O projeto depende de APIs externas que devem ser executadas separadamente nas portas configuradas.
- O frontend utiliza `sessionStorage`, portanto a sessão não persiste entre sessões de navegador fechadas.
- Os redirecionamentos usam `location.href` em vez do `Router`, causando recarregamento completo da aplicação.
- Os tipos das respostas HTTP são definidos como `any` em várias partes.
- A segurança da criptografia no cliente depende da forma como a chave é distribuída e protegida.
- A existência de um token criptografado no `sessionStorage` é utilizada como critério principal de acesso às rotas internas.
- Os componentes de clientes são apenas scaffolding inicial.
