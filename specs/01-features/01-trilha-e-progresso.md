# 01 — Trilha e progresso do funcionário

## Behavior
O funcionário acessa a aba Trilha, que mostra todas as trilhas atribuídas a ele em formato de cards. Ao clicar em uma trilha, aparece a página da trilha com o resumo (prazo, progresso, módulos concluídos/total) e os módulos em formato de cards, com 3 abas (Todos, Concluídos, Pendentes) que apenas filtram os cards exibidos. Uma trilha é um conjunto de módulos que podem se repetir entre trilhas; uma trilha é concluída quando todos os módulos que ela possui estão concluídos. O funcionário consulta objetivos, critérios de conclusão e o progresso, e seleciona módulos e atividades para estudar. Os cards de módulos (na página da trilha e na view Progresso) mostram uma barra de progresso e a quantidade de passos completados. A view Progresso mostra estatísticas: trilhas concluídas, módulos concluídos, atividades concluídas com porcentagem de acerto, questionários concluídos e progresso geral (porcentagem de todos os passos concluídos). Uma resposta incorreta não impede o progresso (o passo de atividade é concluído mesmo com resposta incorreta), mas a porcentagem de acerto cai. O progresso é calculado como módulos concluídos ÷ módulos atribuídos × 100. O estado de conclusão dos passos e módulos é mantido em estado global (App.tsx) e reflete as escolhas do usuário na demonstração (ex.: ao completar um passo, o próximo é liberado); ao atualizar a página, não há persistência.

## Inputs / outputs
- Inputs: seleção de módulo/atividade pelo funcionário.
- Outputs: trilha, módulos, atividades, percentual de progresso e status (mockados).

## Edge cases
- Sem trilha atribuída: exibir "Sem trilha atribuída" e orientação para contatar o responsável.
- Módulo em andamento: exibir status "em andamento".
- Módulo em rascunho: não é visível nem contabilizado na progressão do funcionário (views Trilha e Progresso).
- Módulo: a view Módulo apresenta uma lista única ordenada de passos (atividades, vídeo, questionário e avaliação), com o passo de avaliação por último e sempre visível. O vídeo e o questionário são passos separados. O passo de vídeo é concluído ao clicar no vídeo (o tempo avança de 00:00 para o tempo final e o estado muda para concluído). O passo de questionário é concluído ao responder corretamente. O passo de avaliação é concluído ao enviar a avaliação. Um passo é indisponível quando o passo anterior não está concluído.
- Prazo vencido: sinalizar atraso sem bloquear acesso.

## Related views
- `specs/02-views/trilha.md`
- `specs/02-views/modulo.md`
- `specs/02-views/progresso.md`

## Related tasks
- `specs/03-tasks/0.1.0/32-barra-progresso-card-modulo.md`
- `specs/03-tasks/0.1.0/31-progresso-estatisticas.md`
- `specs/03-tasks/0.1.0/30-aba-trilha-cards-e-abas.md`
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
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
