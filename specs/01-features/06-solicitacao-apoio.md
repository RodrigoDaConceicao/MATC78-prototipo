# 06 — Solicitação de apoio

## Behavior
O funcionário solicita apoio sobre conteúdo, acesso ou acessibilidade: seleciona a categoria da dificuldade, descreve o problema e confirma o envio. O sistema registra a solicitação (mockada).

## Inputs / outputs
- Inputs: categoria e descrição da dificuldade.
- Outputs: confirmação de envio (mockada).

## Edge cases
- Descrição vazia: impedir envio e orientar preenchimento.
- Relato sensível (discriminação/assédio): apresentar canal institucional específico em vez do formulário comum.

## Related views
- `specs/02-views/apoio.md`

## Related components
- `specs/05-components/formulario.md`

## Related tasks
- `specs/03-tasks/0.1.0/22-componente-formulario.md`
- `specs/03-tasks/0.1.0/04-views-apoio-avaliacao.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
