# 02 — Atividades interativas

## Behavior
O funcionário responde a atividades práticas (cenário de decisão, identificação de erros, ordenação de procedimentos, questionário). Após a resposta, recebe feedback explicativo e pode tentar novamente.

## Inputs / outputs
- Inputs: enunciado, alternativas e resposta do funcionário.
- Outputs: resultado da tentativa, feedback explicativo e atualização do status da atividade (mockados).

## Edge cases
- Resposta correta: a atividade é marcada como concluída e o próximo passo é liberado.
- Resposta incorreta: feedback explicativo (componente Resposta incorreta: título, texto breve pedindo revisão do conteúdo do módulo e botão "Revisar" que navega para a view Revisão) e nova tentativa. O feedback aparece depois da múltipla escolha, antes do footer sticky. Nova tentativa só é liberada após o usuário clicar no botão "Agora eu saquei" na view Revisão.
- Resposta correta: feedback positivo e atualização do progresso.
- Atividade sobre diversidade: feedback explica a barreira/atitude, quem pode ser afetado e a ação favorecida.

## Related views
- `specs/02-views/atividade.md`

## Related components
- `specs/05-components/formulario.md`
- `specs/05-components/resposta-incorreta.md`

## Related tasks
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/26-componente-resposta-incorreta.md`
- `specs/03-tasks/0.1.0/25-bug-feedback-depois-footer.md`
- `specs/03-tasks/0.1.0/16-bug-alternativas-resposta.md`
- `specs/03-tasks/0.1.0/03-view-atividade.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
