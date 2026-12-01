# 01 — Trilha e progresso do funcionário

## Behavior
O funcionário acessa a trilha atribuída, consulta objetivos, critérios de conclusão e o progresso, e seleciona módulos e atividades para estudar. O progresso é calculado como módulos concluídos ÷ módulos atribuídos × 100.

## Inputs / outputs
- Inputs: seleção de módulo/atividade pelo funcionário.
- Outputs: trilha, módulos, atividades, percentual de progresso e status (mockados).

## Edge cases
- Sem trilha atribuída: exibir "Sem trilha atribuída" e orientação para contatar o responsável.
- Módulo em andamento: exibir status "em andamento".
- Módulo em rascunho: não é visível nem contabilizado na progressão do funcionário (views Trilha e Progresso).
- Módulo: a view Módulo apresenta uma lista única ordenada de passos (atividades, conteúdo e avaliação), com o passo de avaliação por último e sempre visível.
- Prazo vencido: sinalizar atraso sem bloquear acesso.

## Related views
- `specs/02-views/trilha.md`
- `specs/02-views/modulo.md`
- `specs/02-views/progresso.md`

## Related tasks
- `specs/03-tasks/0.1.0/24-footer-sticky-passos.md`
- `specs/03-tasks/0.1.0/21-modulos-rascunho-ocultos.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/19-steps-modulo.md`
- `specs/03-tasks/0.1.0/18-atividades-expandiveis-modulo.md`
- `specs/03-tasks/0.1.0/15-bug-nav-bar-responsiva.md`
- `specs/03-tasks/0.1.0/01-scaffold-app-shell.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
