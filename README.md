# Agentic Landing (Next.js + Tailwind)

Aplicação Next.js 14 com Tailwind CSS, UI moderna e rota de saúde. Preparada para deploy em produção na Vercel.

## Requisitos
- Node.js 18+
- npm

## Instalação
```bash
npm install
```

## Desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000`.

## Build de produção
```bash
npm run build && npm start
```

## Rotas
- Página inicial: `/`
- Healthcheck: `/api/health`

## Deploy (Vercel)
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-6237188e
```
