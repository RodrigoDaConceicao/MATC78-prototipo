# Progresso (funcionário)

## Purpose
Tela de consulta das estatísticas de progresso do funcionário na trilha atribuída.

## Entry points
- Navegação na navbar (aba Progresso).

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Estatísticas:
  - Trilhas concluídas (contagem de trilhas atribuídas concluídas).
  - Módulos concluídos (contagem de módulos da trilha atribuída concluídos).
  - Atividades concluídas com porcentagem de acerto (contagem de atividades concluídas e porcentagem de respostas corretas).
  - Questionários concluídos (contagem de passos de questionário concluídos).
  - Progresso geral: porcentagem de todos os passos concluídos (todos os módulos da trilha atribuída).
- Lista de módulos da trilha atribuída em formato de cards; cada card de módulo mostra uma barra de progresso e a quantidade de passos completados (ex.: "2/5 passos"). Módulos em rascunho não são contabilizados. O estado de conclusão dos passos e módulos é mantido em estado global (App.tsx) e reflete as escolhas do usuário na demonstração; ao atualizar a página, não há persistência.

## Arguments
- Nenhum (dados mockados).

## Displays
- Módulo (`modulo.md`)

## Related tasks
- `specs/03-tasks/0.1.0/32-barra-progresso-card-modulo.md`
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/28-status-visual-passos.md`
- `specs/03-tasks/0.1.0/21-modulos-rascunho-ocultos.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
- `specs/03-tasks/0.1.0/31-progresso-estatisticas.md`
