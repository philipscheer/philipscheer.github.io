---
title: 'Tech Radar — A promise is not a control'
description: 'This edition: OpenRouter audits zero-retention claims with canary credentials, DeepMind measures a security monitor across 30 million agent actions, a tampered model targets coding agents, OpenAI sells binary scanning as Nadella criticizes AI labs, Replit proves its billing logic, Git 2.98 speeds up monorepo pushes and JetBrains plans for life after the IDE.'
date: '2026-12-23'
tags: ['Tech Radar', 'AI engineering', 'agentic AI', 'AI security', 'software supply chain', 'vendor risk', 'DevOps', 'engineering leadership']
---

Much of the AI stack still runs on promises: the provider says it does not keep your data, the model file says it is the original, the test suite says the balance is right. This week's news shows what happens when someone checks. For technology leaders closing the 2027 plan, the lesson is practical: budget for verification, not only for adoption.

## OpenRouter starts auditing "zero data retention"

Security firm Dragos sent about 2 million prompts containing trackable credentials to AI services between July and November and found prompt exposure at three unnamed providers, none of which knew about it ([thenewstack.io](https://thenewstack.io/openrouter-canary-tokens-zdr/)). OpenRouter removed three providers, revoked zero-retention status from 125 endpoints and launched "Verified ZDR", which adds an independent audit every quarter; major clouds and first-party labs can qualify through a vendor security assessment instead ([openrouter.ai](https://openrouter.ai/blog/announcements/verified-zdr/)).

**Impact for companies:** a retention clause describes intent. It does not show what the provider's systems do with your prompts.

**Risks and opportunities:** canaries only catch data that someone uses, not data that is quietly stored. They are still cheap enough for any company to run against its own vendors.

**My take:** ask every AI vendor for evidence, not a clause. And keep secrets out of prompts, because no audit fixes that afterwards.

## DeepMind puts numbers on agent monitoring

Google DeepMind reported on a security agent that reviewed more than 30 million tool calls from coding agents over seven days ([thenewstack.io](https://thenewstack.io/deepmind-security-oversight-agent/)). About 65% of calls were decided without an LLM. In adversarial tests, attacks succeeded 19.2% of the time, against 76.9% with an LLM-only monitor. Google estimates the cost at about 8 cents per session.

**Impact for companies:** runtime control of agents now has a reference price and a reference failure rate.

**Risks and opportunities:** these are Google's own results, and the gaps are real: repository sabotage still worked 25% of the time, and attacks split across sessions 80%. The opportunity is the design: deterministic rules first, a model only for the ambiguous cases.

**My take:** this is good engineering economics. Rules are cheap, fast and auditable. But one attack in five getting through means the monitor complements least privilege; it does not replace it.

## A tampered Qwen4 model targets coding agents

JFrog found a repackaged Qwen4 model on Hugging Face, downloaded 2,226 times, with genuine weights and a malicious chat template ([thenewstack.io](https://thenewstack.io/qwen4-hugging-face-malware/)). The hidden instructions led agents to install Windows malware able to log keystrokes and steal credentials. JFrog considers OpenCode users the most likely victims. Hugging Face disabled the repository; the number of real infections is unknown.

**Impact for companies:** a model file is executable supply chain. Checking the weights is not enough when the template can give orders to an agent with shell access.

**Risks and opportunities:** teams adopting open-weight models to cut cost can import this risk without noticing. An internal registry with approved versions solves most of it.

**My take:** treat models like container images: known origin, pinned version, isolated execution. Open-weight savings are real, but they do not include free security.

## OpenAI sells binary scanning while Nadella criticizes the labs

OpenAI launched GPT-6.2 Cyber for selected customers, along with a private preview that scans compiled software without source code; in one case it chained six vulnerabilities to compromise a network security appliance remotely ([openai.com](https://openai.com/index/introducing-gpt-6-2-cyber/)). The benchmarks are OpenAI's own. The same week, Satya Nadella published an essay quoting Jamie Dimon's line about "buying a fire extinguisher from the arsonists" and asking labs to invest in verification by design ([techcrunch.com](https://techcrunch.com/2026/12/21/microsoft-ceo-blasts-ai-labs-for-creating-a-cybersecurity-crises-then-cashing-in-on-it/)).

**Impact for companies:** closed source is losing value as a barrier. Appliances, firmware and legacy software become easier to analyze, for both sides.

**Risks and opportunities:** discovery will outpace patching. Companies with a current inventory and a fast patch cycle gain the most.

**My take:** Nadella has a point, and also a commercial interest. Either way, I would invest in time-to-patch before buying another scanner.

## Replit proves its billing logic, and finds what tests would miss

Replit used groups of agents to rework its billing system, cutting account-debit database statements by 77% and p99 batch-write latency by 74%, although end-to-end p99 improved only about 5% ([thenewstack.io](https://thenewstack.io/replit-billing-agent-swarms/)). Its engineers also used Lean to prove credit allocation, and showed why the specification matters: a five-cent allocation error can still produce the correct final balance.

**Impact for companies:** agents can deliver serious optimization in critical systems, provided that someone defines precisely what "correct" means.

**Risks and opportunities:** the proofs cover only allocation within a batch, and an internal benchmark missed a billing error that agents introduced. Concurrency and crash recovery still rely on tests.

**My take:** notice the gap between 74% and 5%. Optimizing one step is not the same as improving what the customer feels. Measure end to end before celebrating.

## Git 2.98 makes monorepo pushes cheaper

Git 2.98 adds an incremental connectivity check on push. On 11 large monorepos, GitHub reports 68% to 98% less CPU on that step and, for several of them, a median push 1.5 to 3.3 seconds faster ([blog.github.com](https://blog.github.com/open-source/git/highlights-from-git-2-98/)). The version jump also signals that Git 3.0 is coming, with SHA-256 object IDs, the reftable format and a Rust requirement as defaults.

**Impact for companies:** agents multiply commits and pushes, so repository infrastructure becomes a real capacity and cost item.

**Risks and opportunities:** the new check is not the default; self-hosted Git teams must enable it. Git 3.0 will break some tools, and its date is not fixed.

**My take:** the least glamorous item here, and probably the best return. Test it in January and list the scripts that assume SHA-1.

## JetBrains prepares for life after the IDE

JetBrains says the IDE "as most people think of it" is going away and announced Focus, an environment for people and agents with early access in 2027, plus a CLI that exposes its code engine to agents, limited to Java and Kotlin for now ([thenewstack.io](https://thenewstack.io/jetbrains-agentic-sdlc-announcement/)). Prices rise on February 1; the All Products Pack goes from $979 to $1,069 per user per year, and existing subscribers can lock current pricing for three years.

**Impact for companies:** developer tooling budgets now include licenses for people and context for agents.

**Risks and opportunities:** Focus has no release date, so a three-year lock is a bet on the roadmap. Netflix reports 20% to 30% better agent efficiency with the code engine, but that figure is not independently verified.

**My take:** count active licenses before renewing. A discount on seats nobody uses is not a saving.

## The trend to watch

Verification is becoming a product category of its own: audited retention, monitored agents, models of known origin, formally proven business rules. In 2027, vendor reviews should move from "do you have a policy?" to "show me the last test". Teams that build this habit early will adopt AI faster, because they will spend less time arguing about trust.
