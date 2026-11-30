# Alternativas de resposta

## Description
Componente de alternativas de resposta (radio invisível): quando uma alternativa é selecionada, ela fica com bordas para indicar a seleção; ao confirmar a resposta, o background muda para verde (acerto) ou vermelho (erro).

## Props
- `alternativas` (string[], obrigatório) — lista de alternativas.
- `selecionada` (number | null, obrigatório) — índice da alternativa selecionada.
- `onSelecionar` (função, obrigatória) — callback ao selecionar uma alternativa.
- `confirmada` (boolean, obrigatório) — se a resposta foi confirmada.
- `correta` (boolean, obrigatório) — se a alternativa selecionada está correta.

## Output
- Emite `onSelecionar` ao selecionar uma alternativa.

## Edge cases
- Nenhuma alternativa selecionada: nenhuma borda de seleção.
- Confirmada: radio invisível permanece, bordas e background refletem o resultado.

## Related views
- `specs/02-views/atividade.md`
- `specs/02-views/video.md`

## Related features
- `specs/01-features/02-atividades-interativas.md`
- `specs/01-features/08-video-com-perguntas.md`

## Related tasks
- `specs/03-tasks/0.1.0/16-bug-alternativas-resposta.md`
