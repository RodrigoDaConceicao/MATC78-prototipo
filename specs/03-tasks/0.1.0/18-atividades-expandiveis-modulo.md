# 18 — Atividades expansíveis na view Módulo

## Build
0.1.0

## Description
Na view Módulo, cada atividade vira um retângulo com o título da atividade; no canto direito, um ícone de seta para cima/baixo indicando a expansão. A expansão é ativada clicando em todo o retângulo (a seta é só indicação). Do lado esquerdo, um círculo com o número da atividade; se houver mais de uma atividade, uma barra liga os círculos com 3 estados: cinza (ambas pendentes), metade de cima preta (a de cima feita e a de baixo em andamento) e totalmente preta (ambas feitas). Ao expandir, o retângulo mostra o enunciado e o botão de acesso à atividade.

## Attached features
- `specs/01-features/01-trilha-e-progresso.md`

## Attached views
- `specs/02-views/modulo.md`

## Dependencies
- `02-view-trilha-funcionario.md`

## Acceptance criteria
- [x] Cada atividade é um retângulo com título e ícone de seta (indicação de expansão)
- [x] Expansão ativada clicando em todo o retângulo
- [x] Círculo com número da atividade à esquerda; barra ligando os círculos com 3 estados (cinza / metade preta / totalmente preta)
- [x] Ao expandir, o retângulo mostra enunciado e botão de acesso à atividade
- [x] `npm run build` passa
- [x] Unit tests written and passing (n/a — protótipo mockado, sem testes formais)

## Status
[x]
