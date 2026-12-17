# Publicação demonstrativa — Ponto-Vital

## 1. Banco Neon

Crie um projeto e um banco PostgreSQL no Neon. Copie a **pooled connection string** (hostname normalmente contém `-pooler`) e guarde-a para configurar `DATABASE_URL` na Vercel. Não publique essa URL.

Execute os arquivos no SQL Editor do Neon nesta ordem, cada um uma única vez em um banco novo:

1. `database/schema.sql`
2. `database/seed.sql`
3. `database/migrations/001_campos_tarefa.sql`
4. `database/migrations/002_desfecho.sql`
5. `database/migrations/003_cadastro_responsavel.sql`
6. `database/migrations/004_normalizacao_registros.sql`
7. `database/migrations/005_validacao_coren.sql`
8. `database/migrations/006_controle_acesso.sql`

**Por que o seed vem antes das migrations?** A migration `002_desfecho.sql` cria `internacoes`, migra as tarefas existentes e torna `tarefas_cuidado.internacao_id` obrigatório. O `seed.sql` atual não informa esse campo; por isso os dados de demonstração precisam ser inseridos antes dessa migration.

`schema.sql` contém comandos `DROP TABLE`. Eles não executam por sessão nem por acesso ao site: só apagam os dados quando alguém executa esse arquivo novamente. Não o execute novamente depois de carregar os dados, a menos que queira zerar o banco.

## 2. Vercel

Importe a pasta `01-Vercel` como projeto na Vercel. O projeto usa `api/index.ts` como entrada serverless e `src/app.ts` como aplicação Express. `src/server.ts` continua disponível apenas para desenvolvimento local.

Configure estas variáveis em **Project Settings → Environment Variables**:

- `DATABASE_URL`: pooled connection string do Neon, com SSL habilitado (`sslmode=require`).
- `SESSION_SECRET`: uma chave aleatória longa e exclusiva. Gere localmente com `openssl rand -base64 48`.
- `NODE_ENV`: `production` (a Vercel normalmente define esse valor automaticamente).

Depois faça um novo deploy. A rota `/api/status` deve responder com `status: online`.

## 3. O que mudou para serverless

- A configuração Express foi movida para `src/app.ts`, que exporta a aplicação sem abrir uma porta.
- `api/index.ts` exporta a aplicação para a Vercel.
- `src/server.ts` é usado somente no desenvolvimento local (`npm run dev`).
- A sessão deixou de depender de um `Map` em memória: agora o cookie contém um token HMAC assinado com validade de 8 horas, validado em qualquer instância. O middleware consulta o Neon para confirmar que o profissional continua ativo.
- O pool PostgreSQL foi limitado a uma conexão por instância; use a URL pooled do Neon.

## 4. Limitações importantes da demonstração

- O logout remove o cookie do navegador. Como o token é stateless, um token copiado anteriormente pode continuar válido até expirar (no máximo 8 horas).
- Os contadores de tentativas de login e de autorização administrativa ainda ficam em memória; em serverless, esses contadores não são compartilhados entre instâncias. Para uso real, devem ser movidos para um serviço persistente/compartilhado.
- Use somente dados fictícios. Não publique informações reais de pacientes, profissionais ou credenciais.
- O sistema é uma demonstração acadêmica, não deve ser usado para operação hospitalar real ou para armazenar dados pessoais/sensíveis reais.

## 5. Desenvolvimento local

Na pasta do projeto:

```bash
npm ci
cp .env.example .env
# Edite .env com DATABASE_URL e SESSION_SECRET
npm run dev
```

A aplicação local ficará em `http://localhost:3000`.
