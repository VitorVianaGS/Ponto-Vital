# Deploy na Vercel

Esta pasta é a raiz do projeto que deve ser importada na Vercel.

Configure as variáveis de ambiente:
- DATABASE_URL: pooled connection string do Neon (com sslmode=require).
- SESSION_SECRET: chave aleatória longa; gere com `openssl rand -base64 48`.
- NODE_ENV: production (normalmente definido automaticamente pela Vercel).

A entrada serverless é `api/index.ts`. Não execute `src/server.ts` na Vercel.
Consulte `../LEIA-ME.md` para a ordem correta dos scripts SQL e limitações da demonstração.
