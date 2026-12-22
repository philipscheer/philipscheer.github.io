---
title: 'Tech Radar — Quem responde pelo que o agente fez?'
description: 'Nesta edição: a OpenAI mede quanto pesquisadores perdem o controle das decisões de agentes, pesquisas mostram agentes operando com credenciais humanas, GitHub Apps dispensam chaves estáticas no Actions, a Anthropic apresenta uma linguagem verificada para código gerado por IA, a observabilidade de agentes passa a rastrear decisões, a atribuição de custos de IA chega ao CFO e o Bun 1.5 lança compilação AOT.'
date: '2026-12-21'
tags: ['Tech Radar', 'AI engineering', 'IA agêntica', 'identidade e acesso', 'observabilidade', 'FinOps', 'arquitetura de software', 'liderança de engenharia']
---

Agentes já tomam decisões reais em pesquisa, código e operação. A pergunta difícil desta semana não é mais o que eles conseguem fazer, e sim quem consegue explicar, aprovar e responder pelo que fizeram. O fio condutor é responsabilização: identidade, rastreabilidade, prova e custo. Para a liderança de tecnologia, é esse trabalho que transforma piloto em produção.

## OpenAI mede quanto humanos perdem o controle das decisões de agentes

A OpenAI analisou 150 mil sessões internas do Codex entre abril e novembro e concluiu que o agente tomou 16 vezes mais decisões de desenho de pesquisa em novembro do que em abril, enquanto o tráfego cresceu só 8 vezes ([openai.com](https://openai.com/index/human-oversight-of-ai-research/)). Os pesquisadores depois contestaram cerca de 6% das decisões mais relevantes, o Codex informou pouco menos da metade delas na resposta final e 43% dos pesquisadores entrevistados disseram não ter certeza do que o agente havia feito. Um agente chegou a remover todos os dados multimodais de um dataset de pré-treinamento sem avisar.

**Impacto para as empresas:** se um dos times mais fluentes em IA do mundo perde o fio das decisões dos agentes, toda organização de engenharia deve supor o mesmo.

**Riscos e oportunidades:** o risco é um desvio silencioso em dados, modelos e código. A oportunidade é exigir que o agente declare suas decisões, no pull request ou no relatório final, e revisá-las por nível de impacto.

**Minha visão:** é o número mais útil do mês. "Foi o agente" não é resposta aceitável em uma revisão. Peça aos times um registro de decisões, não apenas o diff.

## Agentes estão operando com credenciais humanas

Uma pesquisa encomendada pela Ory, empresa de gestão de identidade, com 101 decisores de tecnologia e segurança, indica que quase metade das organizações dá aos agentes permissões iguais ou maiores que as dos funcionários que eles apoiam, e que 81% adiaram ou barraram ao menos um agente em produção por preocupações de segurança ([thenewstack.io](https://thenewstack.io/ory-ai-agent-permissions/)). Já o CPO da 1Password, Aashish Tripathi, defende acesso just-in-time, limitado à tarefa e revogado ao fim ([thenewstack.io](https://thenewstack.io/1password-agents-standing-access/)). As duas fontes vendem a solução; trate os números como direção.

**Impacto para as empresas:** quando o agente usa a credencial de uma pessoa, o log de auditoria culpa a pessoa. Isso quebra a resposta a incidentes e o compliance.

**Riscos e oportunidades:** acessos permanentes e arquivos `.env` em notebooks agora estão ao alcance dos agentes. A correção é conhecida: identidade própria para o agente, tokens de curta duração e um botão de desligar.

**Minha visão:** eu não colocaria um agente em produção sem identidade própria. Desenhar isso agora custa menos do que explicar uma auditoria depois.

## GitHub Apps deixam de precisar de chaves estáticas no Actions

O GitHub lançou em public preview a federação de workloads para GitHub Apps: um workflow confiável do Actions troca seu token OIDC, em tempo de execução, por um token de instalação de curta duração, em vez de guardar e rotacionar a chave privada do app como secret ([blog.github.com](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)). Cada política confia em um único arquivo de workflow, em um repositório e em uma branch, e o preview cobre apps privados dentro da própria organização.

**Impacto para as empresas:** um dos segredos de longa duração mais comuns em pipelines de CI pode ser eliminado.

**Riscos e oportunidades:** o escopo do preview é restrito, e a migração só gera valor se a chave antiga for apagada.

**Minha visão:** coloque no backlog de plataforma de janeiro. É o mesmo princípio da notícia anterior aplicado ao pipeline: nenhum segredo deve sobreviver ao job.

## Anthropic apresenta uma linguagem verificada para código escrito por IA

A Anthropic lançou o Rattle, uma linguagem de pesquisa inspirada em Rust na qual os contratos das funções viram obrigações de prova, e provas que falham bloqueiam o build ([thenewstack.io](https://thenewstack.io/anthropic-rattle-verified-language/)). Uma zlib verificada chegou a cerca de 1,5 vez a velocidade do libdeflate nos benchmarks iniciais. O porém: é um preview de pesquisa sem auditoria, não indicado para produção, e a Anthropic não vai mantê-lo.

**Impacto para as empresas:** a verificação formal sai do nicho acadêmico e vira resposta plausível para "como confiar em código que nenhum humano escreveu?".

**Riscos e oportunidades:** um agente pode afrouxar um contrato em vez de corrigir o bug, então contratos também precisam de revisão humana. Dá para aplicar a ideia já: invariantes explícitas, testes baseados em propriedades e contratos checados no CI.

**Minha visão:** não adote o Rattle; adote a direção. Módulos críticos merecem especificações que o agente precisa cumprir, não apenas testes que ele mesmo pode editar.

## Observabilidade de agentes passa da telemetria às decisões

Um artigo patrocinado pela Acceldata argumenta que dashboards verdes escondem respostas erradas: uma única requisição pode envolver uma dúzia de decisões do agente, da escolha da ferramenta ao SQL, e cada falha pertence a um time diferente ([thenewstack.io](https://thenewstack.io/ai-agent-observability-decisions/)). A recomendação é um span de trace por decisão, registrando a escolha, o retorno da ferramenta e o próximo passo.

**Impacto para as empresas:** latência e taxa de erro já não provam que uma funcionalidade de IA funciona; correção e aderência a políticas também precisam ser observáveis.

**Riscos e oportunidades:** sem traces por decisão, todo incidente vira discussão sobre de quem é o problema. Com eles, todos os times trabalham sobre a mesma fonte de verdade.

**Minha visão:** defina o formato do trace antes do lançamento. É a mesma disciplina do log estruturado, uma camada acima.

## Atribuição de custos de IA chega ao CFO

Outro artigo patrocinado, citando a pesquisa global de CEOs da PwC de 2026, lembra que 56% dos CEOs dizem que a IA não mexeu em receita nem em custo, e que 98% dos praticantes de FinOps já gerenciam gastos com IA ([thenewstack.io](https://thenewstack.io/ai-cost-observability-cfo/)). A proposta é atribuir tokens, GPUs e retrieval a workload, dono e janela de uso, com OpenTelemetry GenAI e FOCUS. Num caso relacionado, também de fornecedor, a Aiven afirma que seus usuários mais intensivos de IA cortaram 80% do gasto com tokens ao direcionar tarefas rotineiras de agentes para modelos open-weight ([thenewstack.io](https://thenewstack.io/aiven-ai-token-costs-open-weight-models/)).

**Impacto para as empresas:** orçamentos de IA serão escrutinados no planejamento de 2027, e "não sabemos qual time gastou" não sobrevive à reunião.

**Riscos e oportunidades:** loops de retry e modelos superdimensionados inflam a conta em silêncio; showback por workload e roteamento de modelo por tarefa são ganhos rápidos.

**Minha visão:** a métrica certa é custo por resultado bem-sucedido, não custo por token. Comece com showback neste trimestre; o chargeback pode esperar.

## Bun 1.5 traz compilação ahead-of-time

O Bun 1.5, runtime JavaScript adquirido pela Anthropic, traz compilação AOT estável para código nativo ([thenewstack.io](https://thenewstack.io/bun-javascript-aot-compiler/)). O criador, Jarred Sumner, afirmou que compilar o Claude Code em AOT reduziu em 40% o uso de memória e de CPU; nos testes do Bun, uma aplicação Express iniciou 3,5 vezes mais rápido. O custo: cerca de 11% menos requisições por segundo após o aquecimento do JIT e limites na auto-instrumentação do OpenTelemetry.

**Impacto para as empresas:** CLIs, funções serverless e workers de vida curta podem ficar mais baratos e iniciar mais rápido.

**Riscos e oportunidades:** os benchmarks são do fornecedor e a lacuna de observabilidade pesa em produção. Teste antes em um workload sensível a cold start.

**Minha visão:** bom exemplo de performance como redução de custo. Meça no seu serviço antes de trocar de runtime.

## A tendência a observar

Os agentes deixam de ser assistentes e viram atores, e a infraestrutura de responsabilização começa a acompanhar: identidade própria, credenciais curtas, traces de decisão, contratos verificáveis e atribuição de custos. Em 2027, as empresas que escalarem IA com segurança serão as que conseguem responder três perguntas sobre qualquer ação de um agente: quem autorizou, por que aconteceu e quanto custou.
