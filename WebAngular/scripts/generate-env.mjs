import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const normalize = (url) => (url ?? '').trim().replace(/\/+$/, '');

const apiBase = normalize(process.env.API_BASE_URL);
const apiUsuarios = normalize(process.env.API_USUARIOS_URL) || apiBase;
const apiClientes = normalize(process.env.API_CLIENTES_URL) || apiBase;
const secretKey =
  (process.env.SECRET_KEY ?? '').trim() ||
  '7SelkYMC0v0pX0yCB/f4N/whPFCgohWhM3OItMHTgaQ=';

if (!apiUsuarios || !apiClientes) {
  console.warn(
    '[generate-env] Aviso: defina API_BASE_URL (ou API_USUARIOS_URL e API_CLIENTES_URL) nas variáveis de ambiente da Vercel.',
  );
}

const content = `export const environment = {
  apiUsuarios: ${JSON.stringify(apiUsuarios)},
  apiClientes: ${JSON.stringify(apiClientes)},
  secretKey: ${JSON.stringify(secretKey)},
};
`;

const targetPath = resolve('src/environments/environment.ts');
writeFileSync(targetPath, content, 'utf8');
console.log('[generate-env] environment.ts gerado com sucesso.');
