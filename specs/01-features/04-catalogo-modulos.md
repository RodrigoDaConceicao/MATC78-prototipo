# 04 — Catálogo de módulos

## Behavior
O gestor lista os módulos da empresa (rascunhos e publicados), acessa detalhes e publica módulos prontos.

## Inputs / outputs
- Inputs: seleção de módulo e ação de publicação.
- Outputs: lista de módulos com status e versão (mockados).

## Edge cases
- Módulo incompleto: permanece em rascunho.
- Módulo publicado: não pode ser editado diretamente (nova versão).

## Related views
- `specs/02-views/catalogo-modulos.md`

## Related tasks
- `specs/03-tasks/0.1.0/06-views-catalogo-trilhas.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
