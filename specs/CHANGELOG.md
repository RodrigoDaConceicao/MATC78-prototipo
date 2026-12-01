# Specs Changelog

This file tracks changes made to the project specs. Each build has a section named after the build version, with bullet points of each spec change made during that build. A build is closed when it has a small summary at the end of its section; a build without a summary is the current build.

The current build is always the last section in this file.

## Build 0.1.0

- Criada a task 16 (bug: componente de alternativas de resposta) e o componente `alternativas-resposta.md`.
- Criadas as tasks 14 e 15 (bug: filtros do painel lado a lado; bug: nav bar responsiva com scroll interno).
- Criada a feature 14 (login e sessão), a view Login e o componente Nav bar, e a task 13.
- Criadas as tasks 07-12 da build 0.1.0 (vídeo com perguntas, preferências de acessibilidade, canais institucionais, revisão e novas tentativas, publicar módulo, atribuir trilha).
- Criadas as features 08-13 (vídeo com perguntas, recursos de acessibilidade, canais institucionais, revisão e novas tentativas, publicação de módulos, atribuição de trilhas) e as views correspondentes.
- Criadas as tasks da build 0.1.0 em `specs/03-tasks/0.1.0/` (scaffold, views do funcionário, atividade, apoio/avaliação, painel do gestor, catálogo/trilhas).
- Criadas as specs de views (`specs/02-views/`) e features (`specs/01-features/`) do protótipo de baixa fidelidade: trilha e progresso, atividades interativas, acompanhamento do gestor, catálogo de módulos, trilhas (gestor), solicitação de apoio e avaliação de conteúdo.

- Removed technology-specific references from the template (React, Prisma, Electron, renderer/preload/IPC, Node.js/npm version pins) so the template is usable by any project.
- Replaced npm/Node-specific commands and manifest references with generic placeholders (`{{INSTALL_COMMAND}}`, `{{DEV_COMMAND}}`, `{{BUILD_COMMAND}}`, `{{START_COMMAND}}`, `{{TEST_COMMAND}}`, `{{TEST_E2E_COMMAND}}`, `{{TYPECHECK_COMMAND}}`, `{{DB_MIGRATE_COMMAND}}`, `{{DB_GENERATE_COMMAND}}`, `{{REQUIREMENTS}}`) so the template is usable in any development environment.
- A opção de avaliar módulo só está disponível em módulos finalizados; o botão de avaliação fica no final de tudo (view Módulo).
- Criada a task 17 (avaliação de módulo apenas em módulos finalizados, botão no final da view Módulo).
- Criada a task 18 (atividades expansíveis na view Módulo) e atualizada a view Módulo.
- Criada a task 19 (steps na view Módulo) e atualizada a view Módulo.
- Criada a task 20 (passos: título e botões de navegação) e atualizadas as views Módulo, Atividade, Vídeo e Avaliação.
- Criada a task 21 (módulos em rascunho ocultos da progressão) e atualizadas as views Trilha e Progresso.
- Criada a task 22 (componente de formulário reutilizável) e o componente `formulario.md`.
- Criada a task 23 (bug: layout da aba Acessibilidade).
- Criada a task 24 (footer sticky com botões de navegação entre passos) e atualizadas as views Atividade, Vídeo e Avaliação.
- Footer sticky sempre colado à parte inferior da tela; botão "próximo passo" sempre à direita.
- Criada a task 25 (bug: feedback de resposta incorreta aparece depois do footer).
- Revisão sistemática das features: atualizadas features 01, 02, 06, 07, 08, 09 e 14 (passos, footer sticky, formulário, módulos em rascunho).
- Criado o componente `resposta-incorreta.md` (título, texto breve pedindo revisão do conteúdo do módulo e botão "Revisar" que navega para a view Revisão); atualizadas as views Atividade e Revisão, as features 02 e 11 e o índice de componentes.
- Criadas as tasks 26 (componente Resposta incorreta) e 27 (botão "Agora eu saquei" na view Revisão).
- Criada a task 28 (status visual de módulos e passos) e atualizadas as views Módulo, Trilha, Progresso, Catálogo, Trilhas, Painel e Detalhe do funcionário (spans de status removidos; círculo de número do passo com background preto/cinza/branco com borda).
- Criada a task 29 (refatorar estado de passos e porcentagem de conclusão) e atualizadas as features 01, 02, 07 e 08 e as views Módulo, Trilha, Progresso e Vídeo.
- Avaliação de módulo: a view de avaliação deixa de ser um modal e passa a ser uma view de passo (como Atividade, Vídeo e Questionário); as perguntas de escala (1–5) mostram os números um ao lado do outro, com o número selecionado tendo borda.
- Aba Trilha: mostra todas as trilhas atribuídas ao funcionário em formato de cards; ao clicar em uma trilha, aparece a página da trilha (resumo sem o funcionário + módulos em cards com abas Todos/Concluídos/Pendentes). Uma trilha é concluída quando todos os módulos que ela possui estão concluídos.
- Criada a task 30 (aba Trilha com cards de trilhas e abas de módulos) e atualizadas as features 01 e as views Trilha.
- Criada a task 31 (progresso com estatísticas) e atualizadas as views Progresso e Trilha e a feature 01.
- Criada a task 32 (barra de progresso e passos completados no card de módulo) e atualizadas as views Trilha e Progresso e a feature 01.

**Resumo da build 0.1.0:** protótipo de baixa fidelidade da plataforma Auto Brain implementado — shell de navegação, views do funcionário (Trilha, Módulo, Atividade, Vídeo, Acessibilidade, Canais, Revisão, Progresso), views do gestor (Painel, Detalhe do funcionário, Catálogo, Trilhas, Publicar módulo, Atribuir trilha), Login e nav bar, além de componentes reutilizáveis (formulário, alternativas de resposta, resposta incorreta) e correções de bugs de layout/responsividade. Todas as 32 tasks da build foram concluídas.
