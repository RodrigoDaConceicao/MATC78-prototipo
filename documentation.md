Projeto de Software Educativo — Auto Brain

Integrantes: Daniel Bonfim, João Victor Xavier Lima e Rodrigo Queiroz Souza Conceição.

# 1\. Descrição do projeto proposto

O Auto Brain é uma plataforma de formação inicial para funcionários, personalizada conforme a realidade de cada empresa e as necessidades de cada cargo. Seu objetivo é apoiar a integração de novos profissionais por meio de uma trilha obrigatória de aprendizagem sobre cultura organizacional, diversidade e inclusão, ética, capacitação técnica e desenvolvimento profissional.

A plataforma busca preparar o funcionário tanto para executar suas atividades quanto para conviver e trabalhar em um ambiente diverso, respeitoso e acessível. A diversidade será abordada como parte das relações de trabalho, envolvendo igualdade de oportunidades, respeito às diferenças, enfrentamento de preconceitos e responsabilidade diante de situações de discriminação e assédio.

O projeto contemplará diferenças de raça e etnia, gênero, idade, deficiência, orientação sexual, religião, origem regional e condições socioeconômicas. As atividades também abordarão barreiras de acessibilidade e diferentes necessidades de aprendizagem, evitando representações estereotipadas.

Diversidade e inclusão serão temas presentes em toda a trilha, além de possuírem um módulo específico. Por exemplo, as atividades de comunicação abordarão linguagem respeitosa; os exercícios técnicos considerarão acessibilidade; e os cenários de liderança discutirão critérios justos de participação e distribuição de oportunidades.

A aprendizagem acontecerá por meio de vídeos com perguntas durante a reprodução, cenários de tomada de decisão, identificação de erros, ordenação de procedimentos e questionários. As respostas receberão devolutivas explicativas, permitindo ao funcionário compreender seus erros e tentar novamente.

A obrigatoriedade da trilha será uma regra do programa de integração da empresa. Os conteúdos deverão distinguir normas internas, obrigações legais aplicáveis e iniciativas organizacionais de inclusão, sem apresentar todas as ações de diversidade como exigências legais universais.

# 2\. Problema e objetivos

## Problema identificado

Treinamentos de integração baseados apenas na leitura de documentos ou na reprodução de vídeos podem registrar a participação sem verificar se o funcionário compreendeu como aplicar os conhecimentos no cotidiano.

Além disso, conteúdos sobre diversidade podem ficar limitados a conceitos abstratos, sem preparar as pessoas para reconhecer situações de exclusão, agir com respeito ou procurar orientação.

## Objetivo geral

Desenvolver uma plataforma educativa que promova a integração profissional e verifique a aprendizagem por meio de atividades práticas, com destaque para diversidade, inclusão e convivência respeitosa.

## Objetivos específicos

-   Apresentar a cultura, os valores e as normas da empresa.

-   Desenvolver conhecimentos técnicos necessários para cada cargo.

-   Ensinar a reconhecer preconceitos, discriminação e barreiras à participação.

-   Exercitar decisões respeitosas em situações do cotidiano profissional.

-   Disponibilizar conteúdos acessíveis e diferentes formas de interação.

-   Oferecer feedback educativo e oportunidades de recuperação.

-   Permitir que o funcionário acompanhe sua aprendizagem.

-   Apoiar o gestor na identificação de dificuldades e na melhoria dos conteúdos.

# 3\. Organização da trilha de formação

| Módulo | Conteúdos principais | Exemplo de atividade |
| --- | --- | --- |
| 1\. Conhecendo a empresa | Cultura, valores, normas internas, responsabilidades e canais de apoio. | Identificar atitudes coerentes com os valores da empresa, incluindo acolhimento de novos colegas. |
| 2\. Diversidade e inclusão | Igualdade de oportunidades, preconceitos, discriminação, acessibilidade, respeito às identidades e prevenção de assédio. | Decidir como agir ao presenciar uma piada discriminatória ou a exclusão de um colega. |
| 3\. Ética e responsabilidades | Conduta profissional, privacidade, LGPD, propriedade intelectual e segurança da informação. | Identificar o compartilhamento inadequado de informações pessoais de um colega. |
| 4\. Capacitação técnica | Conhecimentos, ferramentas e procedimentos necessários para a função. | Ordenar um procedimento de trabalho e reconhecer barreiras de acessibilidade em sua execução. |
| 5\. Desenvolvimento profissional | Comunicação, colaboração, resolução de problemas e feedback. | Resolver um conflito em uma equipe com pessoas de diferentes idades, origens e necessidades. |

Os cenários utilizarão personagens fictícios e situações contextualizadas. O funcionário não precisará revelar experiências pessoais, deficiência, religião ou outras informações sensíveis para participar.

# 4\. Descrição dos usuários

| Usuário | Necessidades | Responsabilidades na plataforma |
| --- | --- | --- |
| Gestor de Treinamento e Desenvolvimento — T&D | Organizar a integração, acompanhar dificuldades e manter os conteúdos atualizados. | Criar e publicar módulos, configurar atividades, atribuir trilhas e acompanhar funcionários sob sua responsabilidade. |
| Funcionário | Entender suas responsabilidades, desenvolver competências e aprender em condições acessíveis. | Acessar a trilha, realizar atividades, consultar feedback, retomar estudos e solicitar apoio. |

Recursos de acessibilidade serão disponibilizados conforme a necessidade de uso, sem exigir que o funcionário apresente diagnóstico ou informe uma deficiência.

# 5\. Funcionalidades propostas

-   Gestão de módulos e trilhas por cargo.

-   Configuração de conteúdos obrigatórios, sequência e critérios de conclusão.

-   Reprodução de vídeos com perguntas em pontos definidos.

-   Atividades de decisão, identificação de erros e ordenação de procedimentos.

-   Feedback explicativo e novas tentativas.

-   Salvamento e retomada do progresso.

-   Recursos de acessibilidade nos conteúdos e na navegação.

-   Painéis de acompanhamento individual e gerencial.

-   Solicitação de apoio sobre conteúdo ou acesso.

-   Consulta aos canais institucionais de orientação.

-   Avaliação dos conteúdos pelos funcionários.

# 6\. Requisitos funcionais

## RF01 — Criar, editar e publicar módulos

| Campo | Especificação |
| --- | --- |
| Função | Gerenciar os módulos de treinamento. |
| Descrição | Permitir que o gestor crie módulos ou utilize módulos existentes, incluindo conteúdos sobre diversidade relacionados ao tema estudado. |
| Entradas e fonte | Título, descrição, objetivos de aprendizagem, conteúdos e recursos de acessibilidade informados pelo gestor. |
| Saídas e destino | Módulo salvo como rascunho ou publicado no catálogo da empresa. |
| Ação | Validar os campos obrigatórios e os itens de acessibilidade previstos para cada formato antes da publicação. |
| Pré-condição | Gestor autenticado e autorizado. |
| Pós-condição | Módulo registrado com versão identificável. Rascunhos não ficam disponíveis aos funcionários. |

## RF02 — Configurar e atribuir trilhas

| Campo | Especificação |
| --- | --- |
| Função | Organizar o programa de integração. |
| Descrição | Permitir selecionar módulos, definir sua ordem e atribuir a trilha por cargo ou funcionário. |
| Entradas e fonte | Módulos publicados, destinatários, prazo, pré-requisitos e critérios de aprovação definidos pelo gestor. |
| Saídas e destino | Trilha atribuída ao painel dos funcionários selecionados. |
| Ação | Validar a configuração e incluir o núcleo comum obrigatório, composto pelos módulos de cultura, diversidade e ética. |
| Pré-condição | Gestor autorizado, funcionários cadastrados e módulos publicados. |
| Pós-condição | Cada destinatário possui uma trilha com critérios e prazo visíveis. |

## RF03 — Acessar conteúdos e retomar os estudos

| Campo | Especificação |
| --- | --- |
| Função | Disponibilizar a trilha e preservar o andamento. |
| Descrição | Permitir que o funcionário acesse conteúdos liberados e retome o último ponto registrado. |
| Entradas e fonte | Identificação da sessão e seleção de módulo ou conteúdo. |
| Saídas e destino | Conteúdo e posição salva apresentados na interface de aprendizagem. |
| Ação | Verificar permissões e pré-requisitos, apresentar o conteúdo e salvar o andamento. |
| Pré-condição | Funcionário autenticado e com trilha atribuída. |
| Pós-condição | O andamento é preservado. Abrir um conteúdo não registra sua conclusão. |

## RF04 — Responder a perguntas durante vídeos

| Campo | Especificação |
| --- | --- |
| Função | Inserir momentos de participação durante a reprodução. |
| Descrição | Pausar o vídeo em pontos configurados e apresentar perguntas relacionadas ao conteúdo. |
| Entradas e fonte | Perguntas e pontos de pausa definidos pelo gestor; respostas fornecidas pelo funcionário. |
| Saídas e destino | Resposta registrada e feedback apresentado ao funcionário. |
| Ação | Pausar o vídeo, apresentar a pergunta, receber a resposta e aplicar a regra de continuidade. |
| Pré-condição | Vídeo disponível e atividade configurada. |
| Pós-condição | A tentativa é registrada e o funcionário recebe orientação para continuar ou revisar. |

## RF05 — Realizar atividades práticas e cenários de decisão

| Campo | Especificação |
| --- | --- |
| Função | Exercitar a aplicação dos conhecimentos. |
| Descrição | Disponibilizar cenários de decisão, identificação de erros, ordenação de procedimentos e questionários. |
| Entradas e fonte | Enunciado, alternativas, critérios e feedback cadastrados pelo gestor; respostas do funcionário. |
| Saídas e destino | Resultado da tentativa e explicação das consequências das escolhas. |
| Ação | Avaliar a resposta conforme os critérios cadastrados e apresentar feedback educativo. |
| Pré-condição | Atividade publicada e acessível ao funcionário. |
| Pós-condição | Tentativa registrada e situação da atividade atualizada. |

Nos cenários de diversidade, o feedback deverá explicar qual barreira ou atitude está presente, quem pode ser afetado e qual ação favorece uma convivência respeitosa.

## RF06 — Oferecer revisão e novas tentativas

| Campo | Especificação |
| --- | --- |
| Função | Apoiar a recuperação da aprendizagem. |
| Descrição | Apresentar explicações e conteúdos de revisão quando o funcionário não atingir o critério de aprovação. |
| Entradas e fonte | Resultado da atividade e materiais de revisão associados pelo gestor. |
| Saídas e destino | Orientação de estudo e nova tentativa na interface do funcionário. |
| Ação | Indicar os conceitos que precisam ser revistos e disponibilizar outra tentativa. |
| Pré-condição | Atividade respondida com resultado insuficiente. |
| Pós-condição | Histórico preservado e nova oportunidade de aprendizagem disponibilizada. |

## RF07 — Calcular conclusão e consultar progresso

| Campo | Especificação |
| --- | --- |
| Função | Registrar conclusão e apresentar o andamento da trilha. |
| Descrição | Permitir a consulta individual e o acompanhamento dos funcionários pelo gestor responsável. |
| Entradas e fonte | Registros de conteúdos, atividades e critérios da versão atribuída da trilha. |
| Saídas e destino | Percentual de progresso e módulos não iniciados, em andamento e concluídos. |
| Ação | Concluir o módulo somente após o cumprimento dos conteúdos e das atividades obrigatórias. Calcular o progresso pela proporção de módulos concluídos. |
| Pré-condição | Usuário autenticado e autorizado a consultar os dados. |
| Pós-condição | Progresso exibido conforme os registros existentes. A consulta não altera resultados. |

## RF08 — Utilizar recursos de acessibilidade

| Campo | Especificação |
| --- | --- |
| Função | Permitir diferentes formas de acesso e participação. |
| Descrição | Oferecer legendas, transcrições, descrição de informações visuais relevantes e alternativas acessíveis para atividades. |
| Entradas e fonte | Preferências do funcionário e recursos cadastrados com o conteúdo. |
| Saídas e destino | Conteúdo apresentado no formato selecionado. |
| Ação | Aplicar as preferências e permitir atividades equivalentes quando o formato original apresentar barreiras. |
| Pré-condição | Conteúdo disponível com os recursos necessários. |
| Pós-condição | O funcionário participa sem redução de nota pelo uso de recurso ou formato acessível. |

## RF09 — Solicitar apoio e consultar canais institucionais

| Campo | Especificação |
| --- | --- |
| Função | Apoiar a resolução de dúvidas e barreiras de aprendizagem. |
| Descrição | Permitir solicitar ajuda sobre conteúdo, acesso ou acessibilidade e consultar os canais institucionais cadastrados pela empresa. |
| Entradas e fonte | Categoria e descrição da dificuldade fornecidas pelo funcionário; contatos cadastrados pelo gestor. |
| Saídas e destino | Solicitação encaminhada ao responsável pelo treinamento ou apresentação do canal institucional adequado. |
| Ação | Registrar a solicitação de apoio e disponibilizar seu acompanhamento. Para relatos sensíveis, apresentar o canal institucional específico. |
| Pré-condição | Funcionário autenticado e responsável pelo atendimento configurado. |
| Pós-condição | Solicitação registrada ou orientação de encaminhamento apresentada. |

O Auto Brain não realizará investigação de denúncias. Essa atividade ficará fora do escopo inicial, sob responsabilidade dos canais próprios da empresa.

## RF10 — Avaliar os conteúdos

| Campo | Especificação |
| --- | --- |
| Função | Coletar informações para melhorar a formação. |
| Descrição | Permitir avaliar clareza, relevância, acessibilidade e representatividade dos materiais. |
| Entradas e fonte | Avaliação e comentário opcional do funcionário. |
| Saídas e destino | Feedback disponível ao gestor responsável pelo conteúdo. |
| Ação | Registrar a avaliação sem alterar a nota ou a conclusão do funcionário. |
| Pré-condição | Funcionário com acesso ao módulo avaliado. |
| Pós-condição | Feedback registrado para revisão do material. |

# 7\. Requisitos não funcionais

| Código | Requisito | Critério de verificação |
| --- | --- | --- |
| RNF01 | Acessibilidade da interface: permitir navegação por teclado, foco visível, identificação de campos e uso com leitores de tela. | Os fluxos de acesso, estudo, resposta e consulta de progresso devem funcionar sem mouse e ser verificados com leitor de tela. |
| RNF02 | Clareza e inclusão: utilizar linguagem compreensível, respeitosa e livre de estereótipos. | Conteúdos e mensagens devem passar por revisão pedagógica antes da publicação. |
| RNF03 | Controle de acesso: limitar informações e ações conforme o perfil e a responsabilidade do usuário. | Tentativas de consultar dados de outra empresa ou de funcionário fora da responsabilidade do gestor devem ser bloqueadas. |
| RNF04 | Minimização de dados: coletar somente informações necessárias ao treinamento. | O cadastro não deve exigir raça, religião, orientação sexual ou diagnóstico de deficiência para liberar a formação. |
| RNF05 | Responsividade: permitir utilização em computador, tablet e celular. | Os principais fluxos devem funcionar sem perda de informação ou de controles em telas menores. |
| RNF06 | Persistência: preservar respostas confirmadas e progresso salvo. | Após sair e entrar novamente, o sistema deve recuperar os registros confirmados. |
| RNF07 | Desempenho: apresentar os principais painéis em até três segundos nas condições de teste acordadas. | A verificação deve registrar quantidade de usuários simultâneos, volume de dados e condições de conexão. |
| RNF08 | Rastreabilidade: registrar alterações em conteúdos, trilhas e critérios de aprovação. | Deve ser possível identificar autor, data e versão de cada alteração publicada. |

# 8\. Regras de negócio

| Código | Regra |
| --- | --- |
| RN01 | Toda trilha de integração deve incluir os módulos comuns de cultura organizacional, diversidade e inclusão, e ética. |
| RN02 | Cada módulo deve apresentar seus objetivos, atividades obrigatórias e critérios de aprovação antes do início. |
| RN03 | A conclusão exige o cumprimento dos conteúdos e das atividades obrigatórias; abrir uma página ou iniciar um vídeo não é suficiente. |
| RN04 | A nota mínima padrão será de 70% nas atividades avaliativas. Qualquer ajuste deverá ocorrer antes da atribuição da trilha. |
| RN05 | O funcionário poderá revisar os materiais e realizar novas tentativas. O sistema preservará o histórico e utilizará a maior nota obtida na mesma versão da atividade. |
| RN06 | Recursos de acessibilidade e atividades equivalentes não poderão gerar penalização na avaliação. |
| RN07 | O progresso será calculado por: módulos concluídos ÷ módulos atribuídos × 100. Na ausência de trilha, o sistema exibirá “Sem trilha atribuída”. |
| RN08 | Mudanças em módulos publicados criarão uma nova versão, preservando os resultados anteriores. Uma atualização obrigatória deverá ser atribuída explicitamente. |
| RN09 | O funcionário visualizará seus próprios resultados. O gestor visualizará apenas os funcionários sob sua responsabilidade. |
| RN10 | Não haverá ranking público de desempenho individual. Os resultados serão utilizados para acompanhamento pedagógico. |
| RN11 | Atividades sobre diversidade não exigirão relatos pessoais nem exposição de características sensíveis dos participantes. |
| RN12 | O vencimento do prazo sinalizará atraso, mas não bloqueará o acesso ao treinamento ou às atividades de recuperação. |

# 9\. Casos de uso

## CU01 — Preparar e atribuir a trilha de integração

Ator: gestor de T&D.

Requisitos relacionados: RF01 e RF02.

Pré-condições: gestor autenticado e autorizado.

Gatilho: necessidade de preparar a integração de funcionários.

Fluxo principal:

1.  O gestor acessa o catálogo de módulos.

2.  Seleciona módulos existentes ou cadastra novos conteúdos.

3.  Define objetivos, atividades e recursos de acessibilidade.

4.  Publica os módulos que estão prontos.

5.  Monta a trilha com o núcleo comum obrigatório e a capacitação específica do cargo.

6.  Define sequência, prazo e critérios de aprovação.

7.  Seleciona os destinatários e confirma a atribuição.

8.  O sistema disponibiliza a trilha aos funcionários.

Alternativas e exceções: conteúdos incompletos permanecem em rascunho. A ausência de módulo obrigatório impede a atribuição e gera orientação para correção.

Pós-condição: trilha atribuída com regras visíveis e versão registrada.

## CU02 — Iniciar ou retomar o treinamento

Ator: funcionário.

Requisitos relacionados: RF03 e RF08.

Pré-condições: funcionário autenticado e com trilha atribuída.

Gatilho: acesso à área de aprendizagem.

Fluxo principal:

1.  O sistema apresenta a trilha, o prazo e o progresso.

2.  O funcionário seleciona um módulo liberado.

3.  Consulta os objetivos e os critérios de conclusão.

4.  Escolhe os recursos de acessibilidade desejados.

5.  Inicia o conteúdo ou retoma a posição salva.

6.  O sistema registra o andamento.

Alternativas e exceções: se houver pré-requisito pendente, o sistema informa qual atividade precisa ser concluída. Sem trilha atribuída, apresenta orientação para contatar o responsável.

Pós-condição: conteúdo acessado e andamento preservado.

## CU03 — Responder a uma pergunta durante um vídeo

Ator: funcionário.

Requisitos relacionados: RF04 e RF06.

Pré-condições: vídeo com perguntas configuradas.

Gatilho: reprodução chega a um ponto de interação.

Fluxo principal:

1.  O sistema pausa o vídeo e apresenta a pergunta.

2.  O funcionário seleciona e confirma uma resposta.

3.  O sistema registra a tentativa.

4.  Apresenta feedback explicativo.

5.  Libera a continuidade conforme a regra da atividade.

Alternativas e exceções: quando a resposta exige revisão, o sistema indica o trecho correspondente e permite nova tentativa. Na perda de conexão, informa que a resposta ainda não foi confirmada.

Pós-condição: tentativa confirmada e feedback apresentado.

## CU04 — Resolver um cenário sobre diversidade e inclusão

Ator: funcionário.

Requisitos relacionados: RF05 e RF06.

Pré-condições: cenário disponível na trilha.

Gatilho: seleção de uma atividade prática.

Fluxo principal:

1.  O sistema apresenta uma situação fictícia de trabalho.

2.  O funcionário analisa o contexto e as ações possíveis.

3.  Seleciona uma decisão.

4.  O sistema apresenta as consequências da escolha.

5.  Explica sua relação com respeito, inclusão e responsabilidades profissionais.

6.  Registra o resultado e orienta a continuidade.

Exemplo: durante uma reunião, um colega faz comentários depreciativos sobre o sotaque de outra pessoa. A atividade pede que o funcionário escolha como intervir e apoiar o colega.

Alternativas e exceções: uma resposta inadequada gera explicação e oportunidade de revisão, sem exposição pública do funcionário.

Pós-condição: decisão registrada e orientação educativa apresentada.

## CU05 — Revisar conteúdo e recuperar a aprendizagem

Ator: funcionário.

Requisitos relacionados: RF06 e RF07.

Pré-condições: resultado abaixo do critério de aprovação.

Gatilho: funcionário consulta o feedback de uma atividade.

Fluxo principal:

1.  O sistema apresenta os conceitos que precisam de revisão.

2.  O funcionário acessa os materiais indicados.

3.  Realiza uma nova tentativa.

4.  O sistema registra a resposta e apresenta novo feedback.

5.  Atualiza a situação da atividade e verifica a conclusão do módulo.

Alternativas e exceções: se a dificuldade persistir, o funcionário pode solicitar apoio.

Pós-condição: nova tentativa registrada e progresso atualizado quando os critérios forem atendidos.

## CU06 — Consultar progresso e identificar necessidades de apoio

Atores: funcionário e gestor de T&D.

Requisito relacionado: RF07.

Pré-condições: usuário autenticado e autorizado.

Gatilho: acesso ao painel de acompanhamento.

Fluxo principal — funcionário:

1.  Acessa seu painel.

2.  Consulta o percentual de progresso.

3.  Identifica módulos concluídos, pendentes e em andamento.

4.  Seleciona a próxima atividade disponível.

Fluxo alternativo — gestor:

1.  Acessa o painel de funcionários sob sua responsabilidade.

2.  Filtra os registros por cargo, situação ou prazo.

3.  Consulta o andamento de um funcionário.

4.  Identifica atividades com dificuldades recorrentes para orientar apoio ou revisão do conteúdo.

Exceção: consultas sem permissão são bloqueadas.

Pós-condição: informações exibidas sem alteração dos resultados.

## CU07 — Solicitar apoio ou localizar um canal institucional

Ator: funcionário.

Requisito relacionado: RF09.

Pré-condições: funcionário autenticado.

Gatilho: dúvida, barreira de acesso ou necessidade de orientação.

Fluxo principal:

1.  O funcionário acessa a opção de ajuda.

2.  Seleciona a categoria da dificuldade.

3.  Descreve o problema e confirma a solicitação.

4.  O sistema registra o pedido e o encaminha ao responsável.

5.  O funcionário acompanha a resposta.

Fluxo alternativo: ao buscar orientação sobre discriminação ou assédio, o sistema apresenta o canal institucional específico, sem solicitar o relato no formulário comum de suporte pedagógico.

Pós-condição: pedido de apoio registrado ou canal adequado apresentado.

## CU08 — Avaliar a qualidade de um módulo

Ator: funcionário.

Requisito relacionado: RF10.

Pré-condições: acesso ao módulo avaliado.

Gatilho: funcionário seleciona a opção de avaliação.

Fluxo principal:

1.  O sistema apresenta perguntas sobre clareza, relevância, acessibilidade e representatividade.

2.  O funcionário preenche a avaliação.

3.  Adiciona um comentário, se desejar.

4.  Confirma o envio.

5.  O sistema registra o feedback para análise do gestor.

Alternativa: o funcionário pode dispensar a avaliação sem prejuízo à conclusão.

Pós-condição: feedback registrado sem alteração de nota.

# 10\. Jornadas dos usuários

## Jornada 1 — Integração de uma nova funcionária

Persona: Ana, recém-contratada para atendimento.

Objetivo: compreender a empresa, suas atividades e as formas esperadas de convivência.

| Etapa | Ação da usuária | Resposta da plataforma | Necessidade atendida |
| --- | --- | --- | --- |
| Primeiro acesso | Entra na plataforma. | Apresenta a trilha, os objetivos, o prazo e os critérios. | Entender o que precisa fazer. |
| Conhecimento da empresa | Acessa o módulo inicial. | Apresenta valores, responsabilidades e canais de apoio. | Orientar-se no novo ambiente. |
| Formação em diversidade | Analisa um cenário de exclusão de um colega. | Solicita uma decisão e explica as consequências das alternativas. | Aprender a reconhecer e enfrentar atitudes excludentes. |
| Revisão | Consulta o feedback de uma resposta incorreta. | Oferece explicação e nova tentativa. | Aprender sem constrangimento. |
| Conclusão | Finaliza as atividades obrigatórias. | Atualiza o progresso e confirma a conclusão da trilha. | Reconhecer seu avanço e os conteúdos aprendidos. |

## Jornada 2 — Aprendizagem com recursos de acessibilidade

Persona: Bruno, funcionário com deficiência auditiva.

Objetivo: participar da formação com autonomia e acesso às mesmas informações.

| Etapa | Ação do usuário | Resposta da plataforma | Necessidade atendida |
| --- | --- | --- | --- |
| Preparação | Ativa as legendas. | Aplica a preferência aos conteúdos compatíveis. | Acessar informações sonoras. |
| Estudo | Consulta o vídeo e sua transcrição. | Disponibiliza texto com falas e informações sonoras relevantes. | Compreender integralmente o conteúdo. |
| Atividade | Responde a uma pergunta originalmente baseada em áudio. | Apresenta uma alternativa textual equivalente. | Demonstrar aprendizagem em condições acessíveis. |
| Barreira encontrada | Informa uma legenda incorreta. | Registra a solicitação para correção. | Participar da melhoria do material. |
| Conclusão | Cumpre os critérios do módulo. | Registra a conclusão sem penalização pelo formato utilizado. | Ter sua aprendizagem reconhecida. |

## Jornada 3 — Gestora organiza uma integração inclusiva

Persona: Carla, gestora de T&D.

Objetivo: preparar uma formação adequada aos cargos e acompanhar dificuldades.

| Etapa | Ação da usuária | Resposta da plataforma | Necessidade atendida |
| --- | --- | --- | --- |
| Planejamento | Define os objetivos da integração. | Permite selecionar módulos comuns e específicos. | Alinhar a formação ao trabalho. |
| Preparação | Insere cenários com personagens de diferentes perfis. | Permite configurar decisões e feedback explicativo. | Trabalhar diversidade em situações concretas. |
| Revisão | Confere linguagem e recursos de acessibilidade. | Indica campos e recursos obrigatórios pendentes. | Reduzir barreiras antes da publicação. |
| Atribuição | Seleciona funcionários, critérios e prazo. | Disponibiliza a trilha configurada. | Organizar a participação. |
| Acompanhamento | Identifica erros frequentes em uma atividade. | Apresenta resultados dos funcionários sob sua responsabilidade. | Distinguir necessidade de apoio de possível problema no conteúdo. |
| Melhoria | Revisa a atividade e publica nova versão. | Preserva resultados anteriores e identifica a atualização. | Melhorar a formação com rastreabilidade. |

## Jornada 4 — Funcionário aprende a reconhecer exclusão cotidiana

Persona: Diego, profissional experiente iniciando em uma nova empresa.

Objetivo: compreender como atitudes aparentemente comuns podem prejudicar colegas.

| Etapa | Ação do usuário | Resposta da plataforma | Necessidade atendida |
| --- | --- | --- | --- |
| Contato com o cenário | Analisa uma situação em que um profissional mais velho é excluído de uma capacitação. | Apresenta o contexto sem antecipar a resposta. | Refletir sobre critérios de participação. |
| Primeira decisão | Escolhe priorizar apenas os mais jovens. | Explica o problema de presumir capacidade com base na idade. | Reconhecer um preconceito no processo de decisão. |
| Revisão | Consulta critérios relacionados à função e às necessidades de desenvolvimento. | Apresenta formas mais justas de distribuir oportunidades. | Relacionar inclusão a decisões profissionais. |
| Nova tentativa | Escolhe uma alternativa baseada em critérios pertinentes. | Explica por que a decisão favorece igualdade de oportunidades. | Consolidar a aprendizagem. |
| Aplicação | Consulta orientações e canais de apoio. | Disponibiliza referências internas da empresa. | Saber onde buscar orientação no cotidiano. |

# 11\. Avaliação da aprendizagem e do projeto

A avaliação deverá verificar a capacidade de reconhecer situações, analisar consequências e escolher ações adequadas, além da memorização de conceitos.

Serão considerados:

-   Desempenho nas atividades práticas.

-   Evolução entre tentativas.

-   Dificuldades recorrentes por conteúdo.

-   Conclusão dos módulos e da trilha.

-   Avaliações de clareza, acessibilidade e representatividade.

-   Barreiras relatadas durante a utilização.

Concluir um módulo sobre diversidade demonstra o cumprimento dos critérios educativos definidos; não comprova, isoladamente, mudança de comportamento ou ausência de preconceito. Os resultados devem orientar a formação continuada, o acolhimento e a melhoria das práticas da empresa.

# 12\. Escopo inicial

A primeira versão contemplará os dois perfis de usuário, os cinco módulos da formação inicial, atividades interativas, acessibilidade, recuperação da aprendizagem, acompanhamento do progresso e solicitações de apoio.

Ficarão fora do escopo inicial a comercialização de cursos, a criação de uma rede social interna, a investigação de denúncias e a classificação automática do comportamento dos funcionários.
