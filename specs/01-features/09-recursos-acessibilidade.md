# 09 — Recursos de acessibilidade

## Behavior
O funcionário ativa recursos de acessibilidade (legendas, transcrições, alternativas acessíveis) e os recursos são aplicados aos conteúdos compatíveis. O funcionário participa sem redução de nota pelo uso de recurso acessível.

## Inputs / outputs
- Inputs: preferências do funcionário (legendas, transcrição, alternativas).
- Outputs: conteúdo apresentado no formato selecionado (mockado).

## Edge cases
- Conteúdo sem recurso acessível: exibir aviso e permitir participação sem penalização.
- Preferência não suportada: ignorar e informar.

## Related views
- `specs/02-views/preferencias-acessibilidade.md`

## Related components
- `specs/05-components/formulario.md`

## Related tasks
- `specs/03-tasks/0.1.0/23-bug-preferencias-acessibilidade-layout.md`
- `specs/03-tasks/0.1.0/08-view-preferencias-acessibilidade.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
