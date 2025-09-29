# Pull Requests

## PR-1: Plugin WordPress — cache/REST/admin/CLI
- Visão Geral: Implementa plugin `Meu Plugin` com cache de produtos (Transients), páginas de admin, REST `meuplugin/v1` e WP‑CLI.
- Mudanças principais: bootstrap, ApiClient, CacheStore, Admin (Menu/ProductsTable/CachePage), REST (Routes/ProductsController), CLI (CacheCommand), README do plugin.
- Como testar:
  - Ativar plugin no WP;
  - Admin → Meu Plugin → “Produtos em Cache” e “Cache”;
  - REST: `GET /wp-json/meuplugin/v1/products` e `/products/{id}`;
  - WP-CLI: `wp meuplugin cache clear`.
- Riscos: Intermitência da API externa; mitigado com cache TTL 600s.
- Commit: `feat(wp-plugin): cache de produtos com admin, REST e WP-CLI`
- Branch: `feat/wp-plugin-cache`

## PR-2: Next.js — Home (ISR) e Detalhe (SSR)
- Visão Geral: App Next 14+ com TS; Home usa ISR (600s) e Detalhe usa SSR para refletir cache em tempo real.
- Mudanças principais: scaffold, `lib/wp.ts`, páginas `/` e `/products/[id]`, README com justificativas ISR/SSR.
- Como testar: `.env.local` com `NEXT_PUBLIC_WP_BASE_URL`, `pnpm i && pnpm dev`.
- Commit: `feat(web): Next.js app consumindo WP REST (ISR na home, SSR no detalhe)`
- Branch: `feat/web-next-products`

## PR-3: UX + CORS
- Visão Geral: Skeletons e telas de erro no Next; CORS ampliado (methods/headers) no plugin.
- Mudanças principais: `loading.tsx`/`error.tsx` na home e detalhe; headers CORS atualizados no plugin; READMEs com notas de UX/CORS.
- Como testar: observar skeletons e erros; verificar headers em `GET /wp-json/meuplugin/v1/products`.
- Commit: `feat(ux,cors): skeletons/erros no Next e headers CORS no plugin`
- Branch: `feat/ux-cors-improvements`
