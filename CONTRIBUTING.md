# Contribuindo

Obrigado por contribuir! Este projeto usa PRs pequenos, Conventional Commits e CI automatizado.

## Como começar
1. Fork e clone seu repositório.
2. Crie uma branch descritiva: `feat/...`, `fix/...`, `chore/...`, `docs/...`.
3. Siga os padrões de código:
   - WP Plugin: PHP 8+, PSR-12/WPCS.
   - Web: Next 14+ com TypeScript, ESLint/Prettier.
4. Rode os checks locais:
   - PHP: `php -l` nos arquivos alterados.
   - Web: `pnpm lint && pnpm build` (se `/web` existir).

## Commits
- Siga Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`.
- Mensagens curtas e objetivas; use corpo para contexto extra.

## Pull Requests
- Descreva o contexto, mudanças, testes e riscos.
- Inclua screenshots quando houver UI.
- Checklist:
  - [ ] Lint e build passaram
  - [ ] Sem segredos no código
  - [ ] README/Docs atualizados

## Código de Conduta
- Respeito, colaboração e feedback construtivo.
