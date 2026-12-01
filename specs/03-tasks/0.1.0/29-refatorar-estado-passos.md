# 29 — Refatorar estado de passos e porcentagem de conclusão

## Build
0.1.0

## Description
Refatorar a aplicação para que na demonstração as escolhas reflitam o estado: ao completar um passo, o próximo é liberado, e a porcentagem de conclusão é refletida. O estado é mantido em estado global (App.tsx) e não persiste ao atualizar a página. O vídeo e o questionário são passos separados na view Módulo. O passo de vídeo é concluído ao clicar no vídeo (o tempo avança de 00:00 para o tempo final e o estado muda para concluído). O passo de atividade é concluído quando a resposta está correta. O passo de questionário é concluído ao responder corretamente. O passo de avaliação é concluído ao enviar a avaliação. Um passo é indisponível quando o passo anterior não está concluído.

## Attached features
- `specs/01-features/01-trilha-e-progresso.md`
- `specs/01-features/02-atividades-interativas.md`
- `specs/01-features/08-video-com-perguntas.md`
- `specs/01-features/07-avaliacao-conteudo.md`

## Attached views
- `specs/02-views/modulo.md`
- `specs/02-views/trilha.md`
- `specs/02-views/progresso.md`
- `specs/02-views/video.md`

## Dependencies
- None

## Acceptance criteria
- [x] Estado global em App.tsx para conclusão dos passos e módulos
- [x] Ao completar um passo, o próximo é liberado
- [x] Vídeo e questionário são passos separados na view Módulo
- [x] Passo de vídeo concluído ao clicar no vídeo (tempo avança de 00:00 para o tempo final)
- [x] Passo de atividade concluído quando a resposta está correta
- [x] Passo de questionário concluído ao responder corretamente
- [x] Passo de avaliação concluído ao enviar a avaliação
- [x] Porcentagem de conclusão refletida na view Módulo (por módulo) e na view Trilha/Progresso (por trilha)
- [x] Sem persistência ao atualizar a página
- [ ] Unit tests written and passing (n/a — protótipo mockado, sem testes formais)

## Status
[x] Done
