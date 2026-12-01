# Formulário

## Description
Componente genérico de formulário reutilizável: textos dos campos à esquerda e, caso seja um checkbox, o checkbox à direita da linha. Os textos dos formulários devem estar alinhados.

## Props
- `children` (ReactNode, obrigatório) — conteúdo do formulário (campos, botões).
- `onSubmit` (function, opcional) — callback chamado ao submeter o formulário.

## Output
- Emite `onSubmit` ao submeter o formulário.

## Edge cases
- Checkbox: o checkbox fica à direita da linha; o texto do label fica à esquerda.
- Textos dos campos alinhados verticalmente.

## Related views
- `specs/02-views/apoio.md`
- `specs/02-views/avaliacao.md`
- `specs/02-views/preferencias-acessibilidade.md`
- `specs/02-views/login.md`
- `specs/02-views/atribuir-trilha.md`
- `specs/02-views/publicar-modulo.md`

## Related features
- `specs/01-features/06-solicitacao-apoio.md`
- `specs/01-features/07-avaliacao-conteudo.md`
- `specs/01-features/09-recursos-acessibilidade.md`
- `specs/01-features/14-login.md`
- `specs/01-features/13-atribuicao-trilhas.md`
- `specs/01-features/12-publicacao-modulos.md`

## Related tasks
- `specs/03-tasks/0.1.0/22-componente-formulario.md`
