# 11 — Revisão e novas tentativas

## Behavior
Quando o funcionário não atinge o critério de aprovação, o sistema apresenta os conceitos que precisam de revisão, disponibiliza os materiais indicados e permite nova tentativa. O histórico é preservado e a maior nota obtida na mesma versão da atividade é utilizada.

## Inputs / outputs
- Inputs: resultado da atividade e materiais de revisão.
- Outputs: orientação de estudo e nova tentativa (mockado).

## Edge cases
- Dificuldade persistente: o funcionário pode solicitar apoio.
- Nova tentativa: histórico preservado e maior nota utilizada. Nova tentativa só é liberada após o usuário clicar no botão "Agora eu saquei" no final da view Revisão (que navega de volta para a view Atividade).

## Related components
- `specs/05-components/resposta-incorreta.md`

## Related views
- `specs/02-views/revisao.md`

## Related tasks
- `specs/03-tasks/0.1.0/26-componente-resposta-incorreta.md`
- `specs/03-tasks/0.1.0/27-botao-agora-eu-saquei.md`
- `specs/03-tasks/0.1.0/10-view-revisao.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
