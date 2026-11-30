# 19 — Steps na view Módulo

## Build
0.1.0

## Description
Introduzir o conceito de step na view Módulo: o módulo tem vários steps que devem ser concluídos em sequência para que esteja completo. Cada atividade é um step do tipo atividade, cada vídeo é um step do tipo conteúdo, assim como apostila (conteúdo em texto). Avaliar módulo também é um step avaliação. Lista única ordenada de steps, com o step de avaliação por último. O step de avaliação aparece sempre.

## Attached features
- `specs/01-features/01-trilha-e-progresso.md`
- `specs/01-features/07-avaliacao-conteudo.md`

## Attached views
- `specs/02-views/modulo.md`

## Dependencies
- `18-atividades-expandiveis-modulo.md`

## Acceptance criteria
- [x] Lista única ordenada de steps na view Módulo (atividades, conteúdo, avaliação)
- [x] Tipos de step: atividade, conteúdo (vídeo/apostila) e avaliação
- [x] Step de avaliação por último e sempre visível
- [x] Conclusão de step: atividade concluída / conteúdo visto / avaliação enviada
- [x] `npm run build` passa
- [x] Unit tests written and passing (n/a — protótipo mockado, sem testes formais)

## Status
[x]
