# Trilha (funcionário)

## Purpose
Tela inicial do funcionário: apresenta a trilha atribuída, o prazo, o progresso e a lista de módulos.

## Entry points
- Acesso à área de aprendizagem (início da sessão do funcionário).

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Cabeçalho com nome do funcionário e perfil.
- Resumo: percentual de progresso (módulos concluídos ÷ módulos atribuídos × 100), prazo da trilha, módulos concluídos/em andamento/pendentes.
- Lista de módulos da trilha (nome, botão de acesso) — módulos em rascunho não são exibidos.
- Navegação para: módulo, progresso, apoio, avaliação.

## Arguments
- Nenhum (dados mockados).

## Displays
- Módulo (`modulo.md`)
- Progresso (`progresso.md`)
- Apoio (`apoio.md`)

## Related tasks
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/28-status-visual-passos.md`
- `specs/03-tasks/0.1.0/21-modulos-rascunho-ocultos.md`
- `specs/03-tasks/0.1.0/15-bug-nav-bar-responsiva.md`
- `specs/03-tasks/0.1.0/01-scaffold-app-shell.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
