# Resposta incorreta

## Description
Componente de feedback de resposta incorreta: exibe o título "Resposta incorreta", um texto breve pedindo para o usuário revisar o conteúdo do módulo, e um botão "Revisar" que navega para a view Revisão.

## Props
- `atividadeId` (string, obrigatório) — identificador da atividade mockada.
- `onRevisar` (função, obrigatória) — callback ao clicar no botão "Revisar".

## Output
- Emite `onRevisar` ao clicar no botão "Revisar".

## Edge cases
- Nenhuma alternativa selecionada: o componente não é exibido (feedback só aparece após confirmação da resposta).
- Resposta correta: o componente não é exibido (feedback positivo é exibido em vez disso).

## Related views
- `specs/02-views/atividade.md`

## Related features
- `specs/01-features/02-atividades-interativas.md`
- `specs/01-features/11-revisao-e-novas-tentativas.md`

## Related tasks
- (nenhuma)
