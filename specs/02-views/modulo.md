# Módulo

## Purpose
Tela de um módulo da trilha: apresenta objetivos, critérios de conclusão e a lista de steps (atividades, conteúdo e avaliação).

## Entry points
- Lista de módulos na view Trilha.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Cabeçalho com nome do módulo e status.
- Seção de objetivos e critérios de conclusão.
- Lista única ordenada de steps: cada step é um retângulo com o título do step; no canto direito do retângulo há um ícone de seta para cima ou para baixo indicando a expansão do step. A expansão é ativada clicando em todo o retângulo (a seta é apenas indicação). Do lado esquerdo do retângulo há um círculo com o número do step; se houver mais de um step, uma barra liga os círculos, com 3 estados: cinza quando as duas atividades estão pendentes, metade de cima preta quando a atividade de cima está feita e a de baixo em andamento, e totalmente preta quando as duas atividades estiverem feitas. Ao expandir, o retângulo mostra o conteúdo do step e o botão de acesso.
- Tipos de step: `atividade` (cada atividade), `conteúdo` (vídeo ou apostila — conteúdo em texto) e `avaliação` (avaliação do módulo).
- Ordem dos steps: atividades e conteúdo na ordem em que devem ser concluídos, com o step de avaliação por último.
- Conclusão de um step: step de atividade concluído quando a atividade está concluída; step de conteúdo concluído quando o vídeo/apostila foi visto; step de avaliação concluído quando a avaliação foi enviada.
- O step de avaliação aparece sempre (não só para módulos finalizados).
- Navegação de volta para a Trilha.

## Arguments
- `moduloId` (string, obrigatório) — identificador do módulo mockado.

## Displays
- Atividade (`atividade.md`)

## Related tasks
- `specs/03-tasks/0.1.0/19-steps-modulo.md`
- `specs/03-tasks/0.1.0/18-atividades-expandiveis-modulo.md`
- `specs/03-tasks/0.1.0/17-avaliacao-modulo-finalizado.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
