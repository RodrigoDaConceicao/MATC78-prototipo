# Trilha (funcionário)

## Purpose
Aba Trilha do funcionário: mostra todas as trilhas atribuídas ao funcionário em formato de cards. Ao clicar em uma trilha, aparece a página da trilha (resumo + módulos).

## Entry points
- Acesso à área de aprendizagem (início da sessão do funcionário).

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Aba Trilha (lista): cards de trilhas atribuídas ao funcionário (nome, prazo, progresso, módulos concluídos/total, status de conclusão da trilha). Uma trilha é concluída quando todos os módulos que ela possui estão concluídos.
- Página da trilha (ao clicar no card): resumo da trilha (prazo, percentual de progresso, módulos concluídos/total) — sem mostrar o funcionário (redundante) — e lista de módulos da trilha em formato de cards, com 3 abas: "Todos", "Concluídos" e "Pendentes", que apenas filtram os cards de módulos exibidos. Cada card de módulo mostra uma barra de progresso e a quantidade de passos completados (ex.: "2/5 passos"). Módulos em rascunho não são exibidos.
- Navegação para: módulo, apoio, avaliação. (O botão "Ver progresso" foi removido da aba Trilha; o progresso é acessado pela navbar.)

## Arguments
- Nenhum (dados mockados).

## Displays
- Módulo (`modulo.md`)
- Progresso (`progresso.md`)
- Apoio (`apoio.md`)

## Related tasks
- `specs/03-tasks/0.1.0/32-barra-progresso-card-modulo.md`
- `specs/03-tasks/0.1.0/30-aba-trilha-cards-e-abas.md`
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/28-status-visual-passos.md`
- `specs/03-tasks/0.1.0/21-modulos-rascunho-ocultos.md`
- `specs/03-tasks/0.1.0/15-bug-nav-bar-responsiva.md`
- `specs/03-tasks/0.1.0/01-scaffold-app-shell.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
