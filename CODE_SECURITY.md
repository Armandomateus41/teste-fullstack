# Segurança de Código

Boas práticas aplicadas e recomendações para evoluções seguras.

## Segredos e Tokens
- Nunca commitar segredos. Use `secrets` no GitHub (ex.: `CODECOV_TOKEN`).
- Mantenha `.env` fora do versionamento; forneça `.env.example`.

## WordPress Plugin
- Capabilities restritas (`manage_options`) para páginas de admin.
- Nonce nas ações sensíveis (ex.: limpar cache).
- CORS mínimo necessário: liberado apenas para GET do namespace do plugin.
- Sanitização/escape de dados na renderização do admin.
- Logs: `error_log()` somente em dev; evitar PII.

## Frontend (Next.js)
- Variáveis públicas: `NEXT_PUBLIC_*` apenas para config não sensível.
- Fetch sem incluir credenciais; tratar erros de rede.
- SSR/ISR conforme necessidade; evitar expor dados privados.

## Dependências e Atualizações
- Use `npm audit`/`pnpm audit` periodicamente.
- Atualizações de segurança via Dependabot (sugerido).

## Relato de Vulnerabilidades
- Abra um issue com o rótulo `security` descrevendo o impacto e passos de reprodução.
