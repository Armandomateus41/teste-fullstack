# Web (Next.js)

App Next.js 14+ consumindo o WordPress (`Meu Plugin`) via REST.

## Variáveis
Crie `.env.local`:

```
NEXT_PUBLIC_WP_BASE_URL=http://localhost:8080
```

## Rodar
```
pnpm i
pnpm dev
```
Acesse `http://localhost:3000`.

## Deploy (Vercel)
- Root Directory: `web`
- Build: `pnpm build` (ou `npm run build`)
- Install: `pnpm i` (ou `npm i`)
- Env:
  - `NEXT_PUBLIC_WP_BASE_URL=https://seu-wp.exemplo.com`
- Opcional: `vercel.json` na raiz do repo com roteamento para `web/` (já incluso via PR `chore/vercel-monorepo`).

## Estratégias de renderização
- Home (`/`): ISR com `revalidate: 600` para equilibrar frescor e performance, pois a lista tolera leve defasagem dentro do TTL do cache no WP.
- Detalhe (`/products/[id]`): SSR (`dynamic = 'force-dynamic'`) para refletir o estado do cache do WordPress em tempo real e retornar 404 imediatamente quando não existir.

## Critérios de aceite
- `/` lista `id` e `name` de produtos.
- `/products/[id]` mostra detalhes (`data`) renderizados de forma legível.
- Sem erros de CORS em dev (plugin habilita GET permissivo para seu namespace).

## UX
- Skeletons: `app/loading.tsx` e `app/products/[id]/loading.tsx` melhoram percepção de performance.
- Tratamento de erros: `app/error.tsx` e `app/products/[id]/error.tsx` exibem mensagens claras.
