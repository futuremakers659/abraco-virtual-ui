# Abraço Virtual UI

Interface React + Vite que consome a Abraço Virtual API: canais de emergência, grupos de apoio (listar, filtrar, cadastrar), diário de humor anônimo e contatos de confiança.

## Rodar localmente
```
cp .env.example .env   # VITE_API_URL=http://localhost:3333
npm install
npm run dev
```

## Publicar na Vercel
1. Vercel → Add New → Project → importe `abraco-virtual-ui` (Framework: Vite).
2. Environment Variables: `VITE_API_URL` = `https://SEU-SERVICO.onrender.com` (sem barra no final).
3. Deploy. Depois coloque a URL da Vercel em `CORS_ORIGIN` no Render.
