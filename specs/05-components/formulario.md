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
- (nenhuma — será usada por todos os formulários)

## Related features
- (nenhuma — será usada por todos os formulários)

## Related tasks
- `specs/03-tasks/0.1.0/22-componente-formulario.md`
