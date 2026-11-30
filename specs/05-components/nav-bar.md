# Nav bar

## Description
Barra de navegação da home com a foto e o nome do usuário no canto direito. Ao clicar, abre um dropdown com a opção "Sair".

## Props
- `usuario` (objeto, obrigatório) — nome, foto e perfil do usuário logado.
- `onSair` (função, obrigatória) — callback de saída.

## Output
- Emite `onSair` ao clicar em "Sair".

## Edge cases
- Dropdown fechado ao clicar fora.
- Dropdown fechado ao clicar em "Sair".

## Related views
- `specs/02-views/trilha.md`
- `specs/02-views/painel-gestor.md`

## Related features
- `specs/01-features/14-login.md`

## Related tasks
- `specs/03-tasks/0.1.0/15-bug-nav-bar-responsiva.md`
- `specs/03-tasks/0.1.0/13-view-login.md`
