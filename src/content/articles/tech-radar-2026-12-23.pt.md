---
title: 'Tech Radar — Promessa não é controle'
description: 'Nesta edição: a OpenRouter audita promessas de retenção zero com credenciais-isca, a DeepMind mede um monitor de segurança em 30 milhões de ações de agentes, um modelo adulterado mira agentes de código, a OpenAI vende análise de binários enquanto Nadella critica os laboratórios, a Replit prova sua lógica de cobrança, o Git 2.98 acelera monorepos e a JetBrains planeja o pós-IDE.'
date: '2026-12-23'
tags: ['Tech Radar', 'AI engineering', 'IA agêntica', 'segurança de IA', 'cadeia de suprimentos de software', 'risco de fornecedores', 'DevOps', 'liderança de engenharia']
---

Boa parte da stack de IA ainda funciona na base da promessa: o fornecedor diz que não guarda seus dados, o arquivo do modelo diz que é o original, os testes dizem que o saldo está certo. As notícias da semana mostram o que aparece quando alguém confere. Para o plano de 2027, a lição é prática: reserve orçamento para verificar, não só para adotar.

## OpenRouter passa a auditar a "retenção zero"

A empresa de segurança Dragos enviou cerca de 2 milhões de prompts com credenciais rastreáveis a serviços de IA entre julho e novembro e encontrou exposição de prompts em três provedores, não identificados, que desconheciam o problema ([thenewstack.io](https://thenewstack.io/openrouter-canary-tokens-zdr/)). A OpenRouter removeu três provedores, retirou o status de retenção zero de 125 endpoints e lançou o "Verified ZDR", que exige auditoria independente a cada trimestre; grandes nuvens e laboratórios podem se qualificar por uma avaliação de segurança de fornecedor ([openrouter.ai](https://openrouter.ai/blog/announcements/verified-zdr/)).

**Impacto para as empresas:** cláusula de retenção descreve intenção, não o que os sistemas fazem com seus prompts. Para a LGPD, a diferença importa.

**Riscos e oportunidades:** credenciais-isca só detectam dados que alguém usa, não os que ficam guardados em silêncio. Ainda assim, são baratas o bastante para testar seus próprios fornecedores.

**Minha visão:** peça evidência ao fornecedor, não apenas cláusula. E mantenha segredos fora dos prompts: nenhuma auditoria corrige isso depois.

## DeepMind coloca números no monitoramento de agentes

O Google DeepMind divulgou resultados de um agente de segurança que revisou mais de 30 milhões de chamadas de ferramentas feitas por agentes de código em sete dias ([thenewstack.io](https://thenewstack.io/deepmind-security-oversight-agent/)). Cerca de 65% das chamadas foram decididas sem LLM. Nos testes adversariais, os ataques tiveram sucesso em 19,2% dos casos, contra 76,9% com um monitor baseado só em LLM. O Google estima o custo em cerca de 8 centavos de dólar por sessão.

**Impacto para as empresas:** controlar agentes em tempo de execução agora tem preço e taxa de falha de referência.

**Riscos e oportunidades:** os resultados são do próprio Google, e há lacunas: sabotagem de repositório funcionou em 25% das vezes, e ataques divididos entre sessões, em 80%. A oportunidade está no desenho: regras determinísticas primeiro, modelo só nos casos ambíguos.

**Minha visão:** é boa economia de engenharia. Regra é barata, rápida e auditável. Mas, se um em cada cinco ataques passa, ele complementa o privilégio mínimo; não o substitui.

## Modelo Qwen4 adulterado mira agentes de código

A JFrog encontrou no Hugging Face uma versão reempacotada do Qwen4, com 2.226 downloads, pesos genuínos e um template de chat malicioso ([thenewstack.io](https://thenewstack.io/qwen4-hugging-face-malware/)). As instruções ocultas levavam o agente a instalar um malware para Windows capaz de registrar teclas e roubar credenciais. Para a JFrog, usuários do OpenCode são as vítimas mais prováveis. O Hugging Face desativou o repositório; não se sabe quantas infecções ocorreram.

**Impacto para as empresas:** arquivo de modelo é cadeia de suprimentos executável. Conferir os pesos não basta quando o template dá ordens a um agente com acesso ao shell.

**Riscos e oportunidades:** quem adota open-weight para reduzir custo pode importar esse risco sem perceber. Um registro interno com versões aprovadas resolve a maior parte.

**Minha visão:** trate modelos como imagens de container: origem conhecida, versão fixada, execução isolada. A economia é real, mas a segurança não vem de brinde.

## OpenAI vende análise de binários enquanto Nadella critica os laboratórios

A OpenAI lançou o GPT-6.2 Cyber para clientes selecionados, com um preview privado que analisa software compilado sem o código-fonte; em um caso, encadeou seis falhas para comprometer remotamente um appliance de segurança de rede ([openai.com](https://openai.com/index/introducing-gpt-6-2-cyber/)). Os benchmarks são da própria OpenAI. Na mesma semana, Satya Nadella publicou um ensaio que cita Jamie Dimon (é como comprar extintor de quem provoca o incêndio) e pede verificação desde o projeto ([techcrunch.com](https://techcrunch.com/2026/12/21/microsoft-ceo-blasts-ai-labs-for-creating-a-cybersecurity-crises-then-cashing-in-on-it/)).

**Impacto para as empresas:** código fechado perde valor como barreira. Firmware e legado ficam mais fáceis de analisar, para os dois lados.

**Riscos e oportunidades:** a descoberta vai correr mais rápido que a correção. Ganha quem tem inventário atualizado e ciclo curto de patch.

**Minha visão:** Nadella tem um ponto, e também interesse comercial. Eu investiria em tempo de correção antes de comprar mais um scanner.

## Replit prova sua lógica de cobrança e acha o que o teste não veria

A Replit usou grupos de agentes para refazer partes do sistema de cobrança: cortou em 77% as instruções de banco usadas para debitar contas e em 74% a latência p99 de escrita em lote, embora o p99 de ponta a ponta tenha melhorado só cerca de 5% ([thenewstack.io](https://thenewstack.io/replit-billing-agent-swarms/)). Os engenheiros também provaram em Lean a alocação de créditos e mostraram por que a especificação importa: um erro de cinco centavos na alocação pode resultar no saldo final correto.

**Impacto para as empresas:** agentes conseguem otimizar sistemas críticos, desde que alguém defina com precisão o que é "correto".

**Riscos e oportunidades:** as provas cobrem só a alocação dentro de um lote, e um benchmark interno não detectou um erro de cobrança introduzido por agentes. Concorrência e recuperação de falhas seguem dependendo de testes.

**Minha visão:** repare na distância entre 74% e 5%. Otimizar uma etapa não é melhorar o que o cliente sente. Meça de ponta a ponta.

## Git 2.98 barateia o push em monorepos

O Git 2.98 traz uma verificação incremental de conectividade no push. Em 11 monorepos grandes, o GitHub relata de 68% a 98% menos CPU nessa etapa e, em vários deles, push mediano de 1,5 a 3,3 segundos mais rápido ([blog.github.com](https://blog.github.com/open-source/git/highlights-from-git-2-98/)). O salto de versão também sinaliza a chegada do Git 3.0, com SHA-256, formato reftable e exigência de Rust como padrão.

**Impacto para as empresas:** agentes multiplicam commits e pushes, e o repositório vira item de capacidade e custo.

**Riscos e oportunidades:** a nova verificação não vem ligada por padrão; quem hospeda o próprio Git precisa ativá-la. O Git 3.0 vai quebrar algumas ferramentas e não tem data fechada.

**Minha visão:** é o item menos glamouroso e, provavelmente, o de melhor retorno. Teste em janeiro e liste os scripts que assumem SHA-1.

## JetBrains se prepara para o pós-IDE

A JetBrains afirma que a IDE, como a maioria a conhece, está com os dias contados e anunciou o Focus, ambiente para pessoas e agentes com acesso antecipado em 2027, além de uma CLI que abre seu motor de código aos agentes, por ora só em Java e Kotlin ([thenewstack.io](https://thenewstack.io/jetbrains-agentic-sdlc-announcement/)). Os preços sobem em 1º de fevereiro: o All Products Pack vai de US$ 979 para US$ 1.069 por usuário ao ano, e assinantes atuais podem travar o valor por três anos.

**Impacto para as empresas:** o orçamento de ferramentas passa a cobrir pessoas e agentes. No Brasil, some o risco cambial.

**Riscos e oportunidades:** o Focus não tem data de lançamento, então travar três anos é apostar no roadmap. A Netflix relata de 20% a 30% mais eficiência dos agentes com o motor de código, número sem verificação independente.

**Minha visão:** conte as licenças ativas antes de renovar. Desconto em assento que ninguém usa não é economia.

## A tendência a observar

Verificação está virando uma categoria de produto: retenção auditada, agentes monitorados, modelos com origem comprovada, regras de negócio provadas. Em 2027, a avaliação de fornecedores deve sair do "vocês têm política?" para o "mostre o último teste". Quem criar esse hábito cedo adotará IA mais rápido, com menos tempo gasto discutindo confiança.
