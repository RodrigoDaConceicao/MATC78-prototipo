# Módulo

## Purpose
Tela de um módulo da trilha: apresenta objetivos, critérios de conclusão e a lista de atividades.

## Entry points
- Lista de módulos na view Trilha.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Cabeçalho com nome do módulo e status.
- Seção de objetivos e critérios de conclusão.
- Lista de atividades: cada atividade é um retângulo com o título da atividade; no canto direito do retângulo há um ícone de seta para cima ou para baixo indicando a expansão da atividade. A expansão é ativada clicando em todo o retângulo (a seta é apenas indicação). Do lado esquerdo do retângulo há um círculo com o número da atividade; se houver mais de uma atividade, uma barra liga os círculos, com 3 estados: cinza quando as duas atividades estão pendentes, metade de cima preta quando a atividade de cima está feita e a de baixo em andamento, e totalmente preta quando as duas atividades estiverem feitas. Ao expandir, o retângulo mostra o enunciado e o botão de acesso à atividade.
- Botão de avaliação (somente para módulos finalizados), no final de tudo.
- Navegação de volta para a Trilha.

## Arguments
- `moduloId` (string, obrigatório) — identificador do módulo mockado.

## Displays
- Atividade (`atividade.md`)

## Related tasks
- `specs/03-tasks/0.1.0/18-atividades-expandiveis-modulo.md`
- `specs/03-tasks/0.1.0/17-avaliacao-modulo-finalizado.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
