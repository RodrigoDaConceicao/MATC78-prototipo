# Atividade

## Purpose
Tela de uma atividade prática (cenário de decisão, identificação de erros, ordenação, questionário): apresenta o enunciado, as alternativas e o feedback.

## Entry points
- Lista de atividades na view Módulo.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Cabeçalho com nome da atividade e tipo.
- Enunciado do cenário.
- Alternativas de resposta (seleção única).
- Botão de confirmar resposta.
- Área de feedback explicativo após a resposta.
- Navegação de volta para o Módulo.
- Footer sticky sempre colado à parte inferior da tela, com os botões "passo anterior" e "próximo passo" (ocultos quando o passo anterior/próximo não existe); o botão "próximo passo" fica sempre à direita.

## Arguments
- `atividadeId` (string, obrigatório) — identificador da atividade mockada.

## Displays
- (nenhuma — feedback inline)

## Related tasks
- `specs/03-tasks/0.1.0/25-bug-feedback-depois-footer.md`
- `specs/03-tasks/0.1.0/24-footer-sticky-passos.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/16-bug-alternativas-resposta.md`
- `specs/03-tasks/0.1.0/03-view-atividade.md`
