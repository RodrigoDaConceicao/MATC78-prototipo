# Módulo

## Purpose
Tela de um módulo da trilha: apresenta objetivos, critérios de conclusão e a lista de steps (atividades, conteúdo e avaliação).

## Entry points
- Lista de módulos na view Trilha.

## Display modes
- `full-page` — ocupa a área principal da janela.

## Layout
- Cabeçalho com nome do módulo (sem indicador de status).
- Seção de objetivos e critérios de conclusão.
- Lista única ordenada de passos (título da seção: "Passos"): cada passo é um retângulo com o título do passo; no canto direito do retângulo há um ícone de seta para cima ou para baixo indicando a expansão do step. A expansão é ativada clicando em todo o retângulo (a seta é apenas indicação). Do lado esquerdo do retângulo há um círculo com o número do passo: background preto quando o passo está concluído, cinza quando pendente, e branco com borda e texto cinza quando indisponível (o passo anterior não está concluído); se houver mais de um step, uma barra liga os círculos, com 3 estados: cinza quando as duas atividades estão pendentes, metade de cima preta quando a atividade de cima está feita e a de baixo em andamento, e totalmente preta quando as duas atividades estiverem feitas. Ao expandir, o retângulo mostra a descrição do passo e o botão para abrir a view do passo.
- Tipos de passo: `atividade` (cada atividade), `conteúdo` (vídeo ou apostila — conteúdo em texto) e `avaliação` (avaliação do módulo).
- Ordem dos passos: atividades e conteúdo na ordem em que devem ser concluídos, com o passo de avaliação por último.
- Conclusão de um passo: passo de atividade concluído quando a atividade está concluída; passo de conteúdo concluído quando o vídeo/apostila foi visto; passo de avaliação concluído quando a avaliação foi enviada.
- O passo de avaliação aparece sempre (não só para módulos finalizados).
- A view do passo (atividade, vídeo, avaliação) contém os botões "passo anterior" e "próximo passo", ocultos quando o passo anterior/próximo não existe.
- Navegação de volta para a Trilha.

## Arguments
- `moduloId` (string, obrigatório) — identificador do módulo mockado.

## Displays
- Atividade (`atividade.md`)

## Related tasks
- `specs/03-tasks/0.1.0/28-status-visual-passos.md`
- `specs/03-tasks/0.1.0/20-passos-navegacao.md`
- `specs/03-tasks/0.1.0/19-steps-modulo.md`
- `specs/03-tasks/0.1.0/18-atividades-expandiveis-modulo.md`
- `specs/03-tasks/0.1.0/17-avaliacao-modulo-finalizado.md`
- `specs/03-tasks/0.1.0/02-view-trilha-funcionario.md`
