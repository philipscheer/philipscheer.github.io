---
title: 'Tech Radar — A IA ganha um plano de controle'
description: 'Nesta edição: a DoorDash corta 98% do custo de busca com LLM ao desacoplar a recuperação, o Azure AI Gateway chega à disponibilidade geral com orçamentos aplicados, o Microsoft Foundry ganha um ciclo de otimização de agentes, a AWS centraliza o acesso a roles IAM, a Pinecone leva busca vetorial filtrada para dentro do PostgreSQL e a startup de vibe coding Rocket encerra as atividades.'
date: '2026-11-30'
tags: ['Tech Radar', 'AI engineering', 'IA agêntica', 'FinOps', 'segurança em cloud', 'bancos de dados', 'arquitetura de software', 'liderança de engenharia']
---

O modelo já não é a parte mais interessante de um sistema de IA. As melhores notícias desta semana tratam de tudo o que está ao redor dele: gateways que aplicam orçamento, caches que derrubam a conta de busca, ciclos que melhoram agentes com aprovação humana e identidade que mostra quem fez o quê. Para a liderança de tecnologia, a mensagem é prática: IA está virando infraestrutura, e infraestrutura precisa de plano de controle, dono e custo unitário.

## DoorDash corta 98% do custo de busca com LLM ao separar recuperação de raciocínio

A DoorDash criou o Decoupled Search Grounding, um gateway compatível com MCP que separa a busca na web do raciocínio do modelo, com provedores intercambiáveis, cache exato e semântico e fallback ([infoq.com](https://www.infoq.com/news/2026/11/doordash-decoupled-search/)). Em 7.988 consultas de varejo, atingiu 93,90% de acurácia contra 93,40% da busca nativa, enquanto o custo de busca caiu de US$ 7,90 para US$ 0,11 a cada mil consultas; com cache aquecido, a taxa de acerto chegou a 99,4% e a latência média caiu de 4.570 ms para 1.465 ms. Os números não incluem inferência do modelo, e a busca nativa ainda foi melhor em perguntas que dependem de informação recente.

**Impacto para empresas:** a recuperação de contexto vira capacidade de plataforma, com telemetria própria, e não um recurso escondido na API de cada fornecedor.

**Riscos e oportunidades:** cache troca atualidade por custo, e provedores terceiros são mais uma dependência para monitorar. A oportunidade é independência: trocar o modelo ou o provedor de busca sem reescrever os agentes.

**Minha leitura:** é arquitetura clássica aplicada à IA — separar responsabilidades, cachear com critério e medir por requisição. Antes de negociar um contrato maior de modelo, vale olhar quanto se paga ao redor dele.

## Azure AI Gateway chega à disponibilidade geral com orçamento que bloqueia de verdade

A Microsoft lançou o Azure AI Gateway como serviço independente para governar o acesso a modelos e ferramentas MCP de vários provedores ([infoq.com](https://www.infoq.com/news/2026/11/azure-ai-gateway-ga/)). Ele acompanha tokens e custo estimado por usuário, time, aplicação e agente, e o orçamento bloqueia novas requisições quando o limite é atingido. Cada gateway tem 10 mil requisições gratuitas por mês; a partir de 1º de janeiro de 2027, o preço é de US$ 500 por gateway ao mês para até 10 milhões de requisições, mais US$ 20 por milhão adicional. A rede privada ainda está em preview.

**Impacto para empresas:** um limite de gasto por chamador, aplicado antes da chamada ao modelo, é o controle de FinOps que faltava para agentes.

**Riscos e oportunidades:** quem já testou observa que o gateway não impede chamadas diretas ao Foundry sem private endpoints e RBAC. A oportunidade é ter um único ponto de política para modelos e ferramentas.

**Minha leitura:** relatório depois do fato chega tarde para um agente preso em loop. Eu faria um piloto com um time e orçamento rígido, e fecharia o desvio antes de chamar isso de governança.

## Microsoft Foundry ganha um ciclo de otimização para agentes em produção

O Foundry agora conecta traces de produção, anotações de especialistas e avaliações a um otimizador que propõe e ranqueia mudanças em instruções, skills, descrições de ferramentas e escolha de modelo; um desenvolvedor aprova antes do deploy ([infoq.com](https://www.infoq.com/news/2026/11/foundry-agent-optimizer-loop/)). Os insights de produção estão em disponibilidade geral; o otimizador, os golden datasets e as opções de treinamento seguem em preview.

**Impacto para empresas:** a qualidade do agente vira um ciclo de engenharia — baseline, avaliação, otimização, release — em vez de ajuste de prompt em produção.

**Riscos e oportunidades:** agente que se modifica sem revisão é incidente anunciado. A oportunidade é tratar a configuração do agente como código: diff, conjunto de regressão, rollout gradual e rollback.

**Minha leitura:** o detalhe mais importante é que o humano aprova o release. Comece com um golden dataset pequeno para ações de alto risco; sem ele, "otimizado" significa apenas "diferente".

## AWS centraliza o acesso da força de trabalho a roles IAM entre contas

A AWS lançou o Account Access Manager, que atribui usuários e grupos a roles IAM existentes em toda a organização, e propaga a identidade individual para a sessão da role ([infoq.com](https://www.infoq.com/news/2026/11/aws-centralized-workforce-access/)). Assim, cada ação pode ser atribuída a uma pessoa mesmo quando várias compartilham a mesma role. O recurso é gratuito em todas as regiões comerciais e vem com uma ferramenta open source de migração.

**Impacto para empresas:** federação centralizada sem abrir mão de roles específicas por conta, e trilhas de auditoria que mostram pessoas, não apenas roles.

**Riscos e oportunidades:** como observou Corey Quinn, é mais uma opção somada a IAM, SSO e Identity Center, e a fragmentação é real. A oportunidade é aposentar a federação conta a conta e simplificar auditorias.

**Minha leitura:** a lição da semana passada foi que controle de versão é produção. Identidade também. Saber exatamente quem assumiu qual role é um controle barato com retorno alto — eu rodaria a ferramenta de migração primeiro em modo de descoberta.

## Pinecone leva busca vetorial filtrada para dentro do PostgreSQL

A Pinecone lançou o pg_pinecone, extensão PostgreSQL sob licença Apache 2.0 que adiciona busca vetorial às colunas pgvector existentes, sem exigir conta na Pinecone ([infoq.com](https://www.infoq.com/news/2026/11/pinecone-postgresql-vector/)). Ela usa índice IVF com quantização RaBitQ e aplica os filtros durante a busca, não depois. No benchmark da própria Pinecone, com 10% das linhas elegíveis, atingiu recall de 1,000 em 12,3 ms contra 0,920 do HNSW.

**Impacto para empresas:** muitos casos de RAG podem continuar no banco que o time já opera, com filtro por tenant que não descarta resultados silenciosamente.

**Riscos e oportunidades:** os benchmarks são do fornecedor e ainda não foram verificados de forma independente. A oportunidade é ter menos peças móveis.

**Minha leitura:** "Postgres primeiro" continua vencendo por um motivo: um backup, um modelo de acesso, um plantão. Teste com os seus tenants de tamanhos desiguais antes de acreditar nos números.

## Rocket, startup de vibe coding, encerra as atividades

A Rocket, concorrente indiana de Lovable e Replit, vai encerrar as atividades em 31 de dezembro e pediu aos usuários que baixem código e dados ([techcrunch.com](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)). A empresa diz que os investidores cancelaram uma rodada após a emergência de saúde do CEO; uma reportagem do Moneycontrol citou divergências de receita na due diligence, o que a Rocket contesta.

**Impacto para empresas:** fornecedores de ferramentas de IA podem desaparecer em semanas, levando junto código, dados e fluxos de trabalho.

**Riscos e oportunidades:** o risco é o lock-in em plataformas cuja economia ninguém verificou. A oportunidade é tornar a portabilidade um critério de escolha — repositórios padrão, dados exportáveis, formatos abertos.

**Minha leitura:** eu avalio a saída de uma ferramenta de IA antes da demo. Se você não consegue tirar seu código de lá em um dia, você não é cliente, é refém.

## A tendência a observar

A IA está deixando de ser funcionalidade para virar plataforma, e plataformas são julgadas pelo plano de controle: quem pode chamar o quê, a que custo, com qual evidência e com que rapidez é possível trocar de fornecedor. Os times que vão se destacar em 2027 tratarão gateways, caches, ciclos de avaliação e identidade como arquitetura de primeira classe — e medirão custo por resposta útil, não tokens por mês.
