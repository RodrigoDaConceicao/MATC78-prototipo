# Vídeo com perguntas

## Purpose
Tela de reprodução de vídeo com perguntas em pontos definidos: pausa o vídeo, apresenta a pergunta e registra a resposta.

## Entry points
- Lista de atividades na view Módulo (atividade do tipo vídeo).

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Player de vídeo (mockado): ao clicar no vídeo, o tempo avança de 00:00 para o tempo final e o estado muda para concluído.
- Pontos de pausa com perguntas.
- Alternativas de resposta e botão de confirmar.
- Área de feedback explicativo.
- Footer sticky sempre colado à parte inferior da tela, com os botões "passo anterior" e "próximo passo" (ocultos quando o passo anterior/próximo não existe); o botão "próximo passo" fica sempre à direita.

## Arguments
- `atividadeId` (string, obrigatório) — identificador da atividade mockada.

## Displays
- (nenhuma — feedback inline)

## Related tasks
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/25-bug-feedback-depois-footer.md`
- `specs/03-tasks/0.1.0/24-footer-sticky-passos.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/16-bug-alternativas-resposta.md`
- `specs/03-tasks/0.1.0/07-view-video-com-perguntas.md`
