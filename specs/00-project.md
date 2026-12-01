# Auto Brain (Baixa Fidelidade) — Project Specification

## Overview

Protótipo de baixa fidelidade da interface da plataforma Auto Brain — plataforma de formação inicial para funcionários (cultura, diversidade e inclusão, ética, capacitação técnica e desenvolvimento profissional). Apenas a interface é implementada; todo o resto é mockado.

## Tech Stack

| Layer       | Technology                              |
| ----------- | --------------------------------------- |
| Desktop shell | N/A (web app)                          |
| Language    | TypeScript                              |
| Bundler     | Vite                                    |
| Database    | N/A (tudo mockado)                      |
| AI          | N/A                                     |

## Domain Model

- **Módulo** — unidade de conteúdo da trilha (ex.: Conhecendo a empresa, Diversidade e inclusão, Ética e responsabilidades, Capacitação técnica, Desenvolvimento profissional).
- **Trilha** — sequência ordenada de módulos atribuída a um cargo/funcionário.
- **Atividade** — exercício dentro de um módulo (vídeo com perguntas, decisão, identificação de erros, ordenação de procedimentos, questionário).
- **Progresso** — estado de avanço do funcionário na trilha (módulos concluídos, atividades feitas, tentativas).

Relações: uma trilha contém módulos; um módulo contém atividades; o progresso referencia a trilha e registra o estado de cada módulo/atividade.

## App Structure (current)

```
Auto Brain (Baixa Fidelidade)/
  app/                      # Application source
  database/                 # Database schema and migrations (mirrors specs/04-schema/)
  tests/e2e/                # Integration tests
  out/                      # Build output (generated — never edit by hand)
  specs/                    # Project documentation
    00-project.md           # This file: overview, domain model, feature index, view index, schema index, component index
    01-features/            # One file per feature (source of truth for each feature)
    02-views/               # One file per view (source of truth for each view)
    03-tasks/               # Tasks organized by build (one folder per build version)
    04-schema/              # One file per database object (fields, relations, CRUD operations)
    05-components/          # One file per reusable UI component
```

## Features

One specification per feature, in `specs/01-features/` (format defined in `specs/01-features/README.md`). This index lists all features; add a link here when a feature is specified.

| Feature | Spec |
| ------- | ---- |
| Trilha e progresso do funcionário | `specs/01-features/01-trilha-e-progresso.md` |
| Atividades interativas | `specs/01-features/02-atividades-interativas.md` |
| Acompanhamento do gestor | `specs/01-features/03-acompanhamento-gestor.md` |
| Catálogo de módulos | `specs/01-features/04-catalogo-modulos.md` |
| Trilhas (gestor) | `specs/01-features/05-trilhas-gestor.md` |
| Solicitação de apoio | `specs/01-features/06-solicitacao-apoio.md` |
| Avaliação de conteúdo | `specs/01-features/07-avaliacao-conteudo.md` |
| Vídeo com perguntas | `specs/01-features/08-video-com-perguntas.md` |
| Recursos de acessibilidade | `specs/01-features/09-recursos-acessibilidade.md` |
| Canais institucionais | `specs/01-features/10-canais-institucionais.md` |
| Revisão e novas tentativas | `specs/01-features/11-revisao-e-novas-tentativas.md` |
| Publicação de módulos | `specs/01-features/12-publicacao-modulos.md` |
| Atribuição de trilhas | `specs/01-features/13-atribuicao-trilhas.md` |
| Login e sessão | `specs/01-features/14-login.md` |

## Views

One specification per view, in `specs/02-views/` (format defined in `specs/02-views/README.md`). This index lists all views; add a link here when a view is specified.

| View | Spec |
| ---- | ---- |
| Trilha (funcionário) | `specs/02-views/trilha.md` |
| Módulo | `specs/02-views/modulo.md` |
| Atividade | `specs/02-views/atividade.md` |
| Progresso (funcionário) | `specs/02-views/progresso.md` |
| Apoio | `specs/02-views/apoio.md` |
| Avaliação de conteúdo | `specs/02-views/avaliacao.md` |
| Painel do gestor | `specs/02-views/painel-gestor.md` |
| Detalhe do funcionário | `specs/02-views/detalhe-funcionario.md` |
| Catálogo de módulos | `specs/02-views/catalogo-modulos.md` |
| Trilhas (gestor) | `specs/02-views/trilhas.md` |
| Vídeo com perguntas | `specs/02-views/video.md` |
| Preferências de acessibilidade | `specs/02-views/preferencias-acessibilidade.md` |
| Canais institucionais | `specs/02-views/canais-institucionais.md` |
| Revisão e novas tentativas | `specs/02-views/revisao.md` |
| Publicar módulo | `specs/02-views/publicar-modulo.md` |
| Atribuir trilha | `specs/02-views/atribuir-trilha.md` |
| Login | `specs/02-views/login.md` |

## Components

One specification per reusable UI component, in `specs/05-components/` (format defined in `specs/05-components/README.md`). This index lists all components; add a link here when a component is specified.

| Component | Spec |
| --------- | ---- |
| Nav bar | `specs/05-components/nav-bar.md` |
| Alternativas de resposta | `specs/05-components/alternativas-resposta.md` |
| Formulário | `specs/05-components/formulario.md` |
| Resposta incorreta | `specs/05-components/resposta-incorreta.md` |

## Schema

One specification per database object, in `specs/04-schema/` (format defined in `specs/04-schema/README.md`). This index lists all database objects; add a link here when an object is specified.

| Object | Spec |
| ------ | ---- |

## Persistence

- **Database**: N/A — protótipo de baixa fidelidade, todos os dados são mockados em memória/arquivos estáticos.
- **Database objects**: every object stored in the database is specified in `specs/04-schema/` — one file per object with its fields, relations, and CRUD operations. The database schema mirrors those documents; migrations for an object are generated only once its document exists.
- **Database location**: resolved by the app's database location abstraction depending on the app mode (development vs packaged).

## Technical Conventions

- App web (Vite + React + TypeScript), sem backend.
- Dados mockados (módulos, trilhas, atividades, progresso) — sem persistência real.
- Interface de baixa fidelidade: foco na estrutura e na navegação, sem polimento visual.

## Testing

- Test libraries: nenhuma (protótipo mockado, sem testes formais)
- Tests are written together with the feature they cover, not in advance. A feature is not done until its unit and integration tests exist.
- Unit and component tests run headless (no app window required for pure logic).
- Integration tests launch the app and exercise the full path the app uses (e.g. UI → bridge → main-process handler).
