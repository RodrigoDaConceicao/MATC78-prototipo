# 08 — Vídeo com perguntas

## Behavior
O funcionário reproduz um vídeo com perguntas em pontos definidos. O vídeo pausa em cada ponto de interação, apresenta a pergunta, recebe a resposta e registra a tentativa com feedback explicativo.

## Inputs / outputs
- Inputs: vídeo, perguntas e pontos de pausa (mockados); resposta do funcionário.
- Outputs: tentativa registrada e feedback explicativo (mockado).

## Edge cases
- Resposta incorreta: feedback explicativo e indicação do trecho correspondente. O feedback aparece depois da múltipla escolha, antes do footer sticky.
- Vídeo sem perguntas: reprodução normal sem interação.

## Related views
- `specs/02-views/video.md`

## Related tasks
- `specs/03-tasks/0.1.0/16-bug-alternativas-resposta.md`
- `specs/03-tasks/0.1.0/07-view-video-com-perguntas.md`

## Acceptance Criteria

- [x] Spec updated
- [x] Implementation
- [ ] Unit tests
- [ ] Integration tests
- [ ] Tests pass (`n/a (protótipo mockado, sem testes formais)`, `npx tsc --noEmit`)
- [ ] No regressions
