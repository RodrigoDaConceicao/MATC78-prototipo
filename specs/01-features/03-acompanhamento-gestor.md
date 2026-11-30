# 03 — Acompanhamento do gestor

## Behavior
O gestor de T&D acompanha os funcionários sob sua responsabilidade: filtra por cargo/situação/prazo, consulta o andamento de cada um e identifica atividades com dificuldades recorrentes.

## Inputs / outputs
- Inputs: filtros (cargo, situação, prazo) e seleção de funcionário.
- Outputs: lista de funcionários com progresso e status, detalhe do funcionário (mockados).

## Edge cases
- Funcionário sem trilha: exibir "Sem trilha atribuída".
- Funcionário fora da responsabilidade do gestor: bloquear acesso.

## Related views
- `specs/02-views/painel-gestor.md`
- `specs/02-views/detalhe-funcionario.md`

## Related tasks
- `specs/03-tasks/0.1.0/14-bug-filtros-painel-lado-a-lado.md`
- `specs/03-tasks/0.1.0/01-scaffold-app-shell.md`
- `specs/03-tasks/0.1.0/05-view-painel-gestor.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
