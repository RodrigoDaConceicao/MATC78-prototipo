# 10 — Canais institucionais

## Behavior
O funcionário consulta os canais institucionais de orientação cadastrados pela empresa (ex.: discriminação/assédio, suporte pedagógico). Para relatos sensíveis, o sistema apresenta o canal institucional específico em vez do formulário comum de apoio.

## Inputs / outputs
- Inputs: seleção de canal ou categoria de dificuldade.
- Outputs: canal institucional adequado apresentado (mockado).

## Edge cases
- Canal não cadastrado: exibir orientação para contatar o responsável.
- Relato sensível: apresentar canal específico sem solicitar relato no formulário comum.

## Related views
- `specs/02-views/canais-institucionais.md`

## Related tasks
- `specs/03-tasks/0.1.0/09-view-canais-institucionais.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
