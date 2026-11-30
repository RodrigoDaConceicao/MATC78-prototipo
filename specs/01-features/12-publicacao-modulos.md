# 12 — Publicação de módulos

## Behavior
O gestor publica módulos do catálogo: valida campos obrigatórios e recursos de acessibilidade antes da publicação. Módulos incompletos permanecem em rascunho. Publicação cria uma versão identificável.

## Inputs / outputs
- Inputs: módulo selecionado e ação de publicação.
- Outputs: módulo publicado com versão identificável (mockado).

## Edge cases
- Módulo incompleto: permanece em rascunho e exibe campos pendentes.
- Módulo publicado: não pode ser editado diretamente (nova versão).

## Related views
- `specs/02-views/publicar-modulo.md`

## Related tasks
- `specs/03-tasks/0.1.0/11-view-publicar-modulo.md`

## Acceptance Criteria

- [ ] Spec updated
- [ ] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
