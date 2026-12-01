# 30 — Aba Trilha com cards de trilhas e abas de módulos

## Build
0.1.0

## Description
Modificar a aba Trilha para mostrar todas as trilhas atribuídas ao funcionário em formato de cards. Ao clicar em uma trilha, aparece a página da trilha (como aparece agora) com a mudança de que os módulos aparecem como cards também e têm 3 abas (Todos, Concluídos, Pendentes) que apenas filtram os cards de módulos a serem exibidos. Uma trilha é um conjunto de módulos que podem se repetir entre as trilhas; uma trilha é considerada concluída quando todos os módulos que ela possui estão concluídos. A página da trilha mantém o resumo (prazo, progresso, módulos concluídos/total) mas não mostra o funcionário (redundante).

## Attached features
- `specs/01-features/01-trilha-e-progresso.md`

## Attached views
- `specs/02-views/trilha.md`

## Dependencies
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`

## Acceptance criteria
- [x] Aba Trilha mostra todas as trilhas atribuídas ao funcionário em formato de cards
- [x] Ao clicar em uma trilha, aparece a página da trilha com resumo (prazo, progresso, módulos concluídos/total) sem o funcionário
- [x] Módulos aparecem como cards na página da trilha
- [x] 3 abas (Todos, Concluídos, Pendentes) filtram os cards de módulos exibidos
- [x] Uma trilha é concluída quando todos os módulos que ela possui estão concluídos
- [x] Módulos em rascunho não são exibidos
- [ ] Unit tests written and passing (n/a — protótipo mockado, sem testes formais)

## Status
[x] Done
