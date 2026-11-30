# 05 — Trilhas (gestor)

## Behavior
O gestor lista as trilhas atribuídas, acessa detalhes e atribui trilhas a funcionários/cargos com sequência, prazo e critérios de aprovação.

## Inputs / outputs
- Inputs: seleção de trilha e ação de atribuição.
- Outputs: lista de trilhas com destinatários, prazo e status (mockados).

## Edge cases
- Trilha sem módulo obrigatório: impedir atribuição e orientar correção.
- Trilha atribuída: exibir prazo e critérios visíveis.

## Related views
- `specs/02-views/trilhas.md`

## Related tasks
- `specs/03-tasks/0.1.0/06-views-catalogo-trilhas.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
