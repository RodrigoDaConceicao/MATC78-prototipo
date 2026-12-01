# Progresso (funcionário)

## Purpose
Tela de consulta do progresso do funcionário na trilha: percentual, módulos concluídos/em andamento/pendentes e próxima atividade.

## Entry points
- Navegação na view Trilha.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Percentual de progresso (módulos concluídos ÷ módulos atribuídos × 100) — módulos em rascunho não são contabilizados. O estado de conclusão dos passos e módulos é mantido em estado global (App.tsx) e reflete as escolhas do usuário na demonstração; ao atualizar a página, não há persistência.
- Lista de módulos — módulos em rascunho não são exibidos.
- Próxima atividade disponível.

## Arguments
- Nenhum (dados mockados).

## Displays
- Módulo (`modulo.md`)

## Related tasks
- `specs/03-tasks/0.1.0/29-refatorar-estado-passos.md`
- `specs/03-tasks/0.1.0/28-status-visual-passos.md`
- `specs/03-tasks/0.1.0/21-modulos-rascunho-ocultos.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
