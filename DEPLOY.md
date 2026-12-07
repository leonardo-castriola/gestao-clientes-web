# Guia de Deploy Gratuito (MonsterASP.NET + Vercel)

Este guia mostra como publicar toda a aplicação **100% de graça** (sem cartão de crédito) para exibir como demonstração ao vivo no GitHub:

- **Backend + Banco SQL Server:** [MonsterASP.NET](https://www.monsterasp.net/) *(Plano Free — 1 website .NET 10 + 1 banco SQL Server até 1 GB + HTTPS gratuito)*
- **Frontend Angular:** [Vercel](https://vercel.com/) *(Plano Hobby gratuito conectado ao GitHub)*

---

## Parte 1 — Publicar o Backend (`Api.Host`) e SQL Server no MonsterASP.NET

O projeto [`Api.Host`](./Api.Host) unifica as rotas da `Api.Usuarios` (`/api/v1/usuario/*`) e da `Api.Clientes` (`/api/v1/clientes/*`) em **um único website** e **um único banco SQL Server**, ideal para o limite do plano gratuito do MonsterASP.NET. Na primeira inicialização, as tabelas (`PERFIS`, `USUARIOS` e `CLIENTES`) são criadas automaticamente.

### 1. Criar conta, website e banco no MonsterASP.NET

1. Acesse https://www.monsterasp.net/ e crie uma conta no plano **Free**.
2. No painel, crie **1 Website** (anote o domínio gratuito gerado, ex.: `https://gestaoclientes.runasp.net`) e ative o **HTTPS gratuito (Let's Encrypt)** nas configurações de domínio/SSL.
3. No menu **Databases**, crie **1 banco SQL Server (MSSQL)** e anote os dados da connection string fornecidos pelo painel (`Server`, `Database`, `User Id`, `Password`).

### 2. Gerar os arquivos de publicação (`dotnet publish`)

Na raiz do repositório clonado, execute:

```bash
dotnet publish Api.Host/Api.Host.csproj -c Release -o ./publish-monsterasp
```

### 3. Configurar produção (`appsettings.Production.json`)

Abra o arquivo `./publish-monsterasp/appsettings.Production.json` e substitua os valores pelos dados reais do seu painel MonsterASP.NET:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=SEU_SERVIDOR_MSSQL;Database=SEU_BANCO;User Id=SEU_USUARIO;Password=SUA_SENHA;Encrypt=True;TrustServerCertificate=True;"
  },
  "Jwt": {
    "Key": "coloque-aqui-uma-chave-secreta-forte-com-32-ou-mais-caracteres"
  },
  "Cors": {
    "AllowedOrigins": [
      "http://localhost:4200",
      "https://SEU-PROJETO.vercel.app"
    ],
    "AllowVercelPreviews": true
  },
  "Database": {
    "AutoMigrate": true
  }
}
```

> **Dica de segurança:** nunca faça `git commit` das suas credenciais reais de banco ou chave JWT no repositório público. Edite o `appsettings.Production.json` apenas dentro da pasta publicada `./publish-monsterasp` (ou direto pelo Gerenciador de Arquivos / FTP do MonsterASP.NET).

### 4. Enviar para o MonsterASP.NET

Envie todo o conteúdo da pasta `./publish-monsterasp` para a pasta `wwwroot` do seu site no MonsterASP.NET usando uma das opções do painel:
- **Web File Manager** (compactando o conteúdo de `publish-monsterasp` em `.zip` e extraindo na raiz `wwwroot`), ou
- **FTP / SFTP** (ex.: FileZilla), ou
- **Visual Studio Web Deploy** (baixando o arquivo `.publishsettings` no painel do MonsterASP.NET).

### 5. Validar a API publicada

Abra no navegador:
- `https://SEU-SITE.runasp.net/health` → deve retornar `{"status":"ok",...}`
- `https://SEU-SITE.runasp.net/swagger` → deve exibir os endpoints de **Usuários** e **Clientes** juntos

---

## Parte 2 — Publicar o Frontend (`WebAngular`) na Vercel

### 1. Importar o repositório

1. Acesse https://vercel.com/ e faça login com sua conta do GitHub.
2. Clique em **Add New → Project** e selecione **`leonardo-castriola/gestao-clientes-web`**.
3. Em **Root Directory**, clique em **Edit** e selecione **`WebAngular`**.
4. O arquivo [`WebAngular/vercel.json`](./WebAngular/vercel.json) já configura automaticamente o comando de build (`npm run build:vercel`), a pasta de saída (`dist/WebAngular/browser`) e o fallback de rotas SPA.

### 2. Configurar as variáveis de ambiente na Vercel

Antes de clicar em **Deploy**, adicione em **Environment Variables**:

| Variável | Valor de exemplo | Obrigatória |
| :--- | :--- | :---: |
| `API_BASE_URL` | `https://SEU-SITE.runasp.net/api/v1` | Sim |
| `SECRET_KEY` | Chave Base64 de 32 bytes para AES-GCM *(opcional — há valor padrão)* | Não |

*(Caso algum dia publique as APIs separadamente, você pode usar `API_USUARIOS_URL` e `API_CLIENTES_URL` no lugar de `API_BASE_URL`.)*

### 3. Finalizar e conectar o CORS

1. Clique em **Deploy** e aguarde a URL final (ex.: `https://gestao-clientes-web.vercel.app`).
2. Se desejar restringir o CORS apenas à sua URL exata na Vercel, atualize `Cors:AllowedOrigins` no `appsettings.Production.json` no MonsterASP.NET e defina `"AllowVercelPreviews": false`.
3. No GitHub, abra o repositório → clique na engrenagem de **About** (lado direito) → cole a URL da Vercel no campo **Website** para exibi-la em destaque no topo do repositório!
