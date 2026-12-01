# 31 — Progresso com estatísticas

## Build
0.1.0

## Description
Mudar a aba de progresso para mostrar as estatísticas de trilhas concluídas, módulos concluídos, atividades concluídas com porcentagem de acerto, questionários concluídos e progresso geral (porcentagem de todos os passos concluídos). Remover o botão "Ver progresso" da aba Trilha (o progresso é acessado pela navbar). Uma resposta incorreta não impede o progresso (o passo de atividade é concluído mesmo com resposta incorreta), mas a porcentagem de acerto cai.

## Attached features
- `specs/01-features/01-trilha-e-progresso.md`

## Attached views
- `specs/02-views/progresso.md`
- `specs/02-views/trilha.md`

## Dependencies
- `specs/03-tasks/0.1.0/30-aba-trilha-cards-e-abas.md`

## Acceptance criteria
- [x] Aba Progresso mostra trilhas concluídas
- [x] Aba Progresso mostra módulos concluídos
- [x] Aba Progresso mostra atividades concluídas com porcentagem de acerto
- [x] Aba Progresso mostra questionários concluídos
- [x] Aba Progresso mostra progresso geral (porcentagem de todos os passos concluídos)
- [x] Botão "Ver progresso" removido da aba Trilha
- [x] Resposta incorreta não impede o progresso (passo de atividade concluído mesmo com resposta incorreta)
- [x] Porcentagem de acerto cai com respostas incorretas
- [ ] Unit tests written and passing (n/a — protótipo mockado, sem testes formais)

## Status
[x] Done
