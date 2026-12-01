# Avaliação de conteúdo

## Purpose
View de avaliação de um módulo: o funcionário avalia clareza, relevância, acessibilidade e representatividade, com comentário opcional. É uma view de passo (como Atividade, Vídeo e Questionário), não um modal.

## Entry points
- Navegação na view Módulo (passo de avaliação).

## Display modes
- (nenhuma)

## Layout
- Título da view ("Avaliar: <módulo>").
- Perguntas de avaliação (escala 1–5): os números 1 a 5 ficam um ao lado do outro (linha horizontal); o número selecionado tem borda.
- Comentário opcional.
- Botão de enviar / dispensar.
- Footer sticky sempre colado à parte inferior da tela, com os botões "passo anterior" e "próximo passo" (ocultos quando o passo anterior/próximo não existe); o botão "próximo passo" fica sempre à direita.

## Arguments
- `moduloId` (string, obrigatório) — identificador do módulo mockado.

## Displays
- (nenhuma)

## Related tasks
- `specs/03-tasks/0.1.0/24-footer-sticky-passos.md`
- `specs/03-tasks/0.1.0/22-componente-formulario.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/17-avaliacao-modulo-finalizado.md`
- `specs/03-tasks/0.1.0/04-views-apoio-avaliacao.md`
