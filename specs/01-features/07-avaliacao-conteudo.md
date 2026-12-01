# 07 — Avaliação de conteúdo

## Behavior
O funcionário avalia clareza, relevância, acessibilidade e representatividade de um módulo, com comentário opcional. A avaliação é uma view de passo (como Atividade, Vídeo e Questionário), não um modal. Cada pergunta de escala (1–5) mostra os números um ao lado do outro, com o número selecionado tendo borda. A avaliação é registrada (mockada) e marca o passo de avaliação como concluído. A opção de avaliar só está disponível para módulos considerados finalizados; o botão de avaliação fica no final de tudo (ao final da view Módulo).

## Inputs / outputs
- Inputs: avaliações (escala) e comentário opcional.
- Outputs: confirmação de envio (mockada).

## Edge cases
- Avaliação dispensada: não afeta a conclusão.
- Comentário vazio: permitido.
- Módulo não finalizado: o passo de avaliação aparece sempre, mas só pode ser concluído quando o módulo está finalizado.

## Related views
- `specs/02-views/avaliacao.md`

## Related components
- `specs/05-components/formulario.md`

## Related tasks
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/24-footer-sticky-passos.md`
- `specs/03-tasks/0.1.0/22-componente-formulario.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/19-steps-modulo.md`
- `specs/03-tasks/0.1.0/17-avaliacao-modulo-finalizado.md`
- `specs/03-tasks/0.1.0/04-views-apoio-avaliacao.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
