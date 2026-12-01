# Revisão e novas tentativas

## Purpose
Tela de revisão: apresenta os conceitos que precisam de revisão e disponibiliza nova tentativa.

## Entry points
- Feedback de atividade incorreta na view Atividade.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Lista de conceitos a revisar.
- Materiais de revisão indicados.
- Botão "Agora eu saquei" no final da view: ao clicar, navega de volta para a view Atividade (nova tentativa só é liberada após este clique).

## Arguments
- `atividadeId` (string, obrigatório) — identificador da atividade mockada.

## Displays
- Atividade (`atividade.md`)

## Related components
- `specs/05-components/resposta-incorreta.md`

## Related tasks
- `specs/03-tasks/0.1.0/27-botao-agora-eu-saquei.md`
- `specs/03-tasks/0.1.0/10-view-revisao.md`
