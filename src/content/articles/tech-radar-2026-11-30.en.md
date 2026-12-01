---
title: 'Tech Radar — AI gets a control plane'
description: 'This edition: DoorDash cuts LLM search costs by 98% by decoupling retrieval, Azure AI Gateway goes GA with enforced budgets, Microsoft Foundry adds an optimization loop for agents, AWS centralizes workforce access to IAM roles, Pinecone brings filtered vector search into PostgreSQL and vibe-coding startup Rocket shuts down.'
date: '2026-11-30'
tags: ['Tech Radar', 'AI engineering', 'agentic AI', 'FinOps', 'cloud security', 'databases', 'software architecture', 'engineering leadership']
---

The model is no longer the most interesting part of an AI system. This week's best news is about everything around it: gateways that enforce budgets, caches that cut retrieval bills, loops that improve agents with human approval, and identity that tells you who actually did what. For technology leaders the message is practical — AI is becoming infrastructure, and infrastructure needs a control plane, owners and unit economics.

## DoorDash cuts LLM search costs by 98% by decoupling retrieval from reasoning

DoorDash built Decoupled Search Grounding, an MCP-compatible gateway that separates web retrieval from model reasoning, with interchangeable search providers, exact and semantic caching, configurable retrieval depth and provider fallback ([infoq.com](https://www.infoq.com/news/2026/11/doordash-decoupled-search/)). On 7,988 retail queries it reached 93.90% accuracy versus 93.40% for native search grounding, while search cost fell from $7.90 to $0.11 per 1,000 queries; with a warm cache, the hit rate went to 99.4% and average latency dropped from 4,570 ms to 1,465 ms. These numbers exclude model inference, and native search still did better on freshness-sensitive questions.

**Impact for companies:** retrieval becomes a shared platform capability with its own telemetry, not a feature hidden inside each vendor's API.

**Risks and opportunities:** caching trades freshness for cost, and third-party providers add another dependency to monitor. The opportunity is vendor independence: swap the model or the search provider without rewriting agents.

**My take:** this is classic architecture applied to AI — separate concerns, cache aggressively, measure per request. Before negotiating a bigger model contract, check what you are paying for around the model.

## Azure AI Gateway goes GA with budgets that actually stop requests

Microsoft made Azure AI Gateway generally available as a standalone service to govern access to models and MCP tools across providers — Foundry, OpenAI, Anthropic, Bedrock, Vertex AI and OpenAI-compatible endpoints ([infoq.com](https://www.infoq.com/news/2026/11/azure-ai-gateway-ga/)). It tracks tokens and estimated cost by user, team, app and agent, and enforced budgets block new requests once the limit is reached. Each gateway gets 10,000 free requests per month; from January 1, 2027, the price is $500 per gateway per month for up to 10 million requests, plus $20 per additional million. Private networking is still in preview.

**Impact for companies:** a per-caller spend limit enforced before the model call is the FinOps control agents have been missing.

**Risks and opportunities:** early adopters note that the gateway does not block direct calls to Foundry unless private endpoints and RBAC force traffic through it, and that budgets use estimated, not invoiced, spend. The opportunity is one policy point for models and tools.

**My take:** a report after the fact is too late for an agent stuck in a loop. I would pilot it on one team with a hard budget, and close the bypass before calling it governance.

## Microsoft Foundry adds an optimization loop for production agents

Foundry now links production traces, expert annotations and evaluations to an agent optimizer that proposes and ranks changes to instructions, skills, tool descriptions and model choice; a developer approves before deployment ([infoq.com](https://www.infoq.com/news/2026/11/foundry-agent-optimizer-loop/)). Production insights are generally available; the optimizer, golden datasets and training options remain in preview. Microsoft claims its model router saves up to 65% versus always calling a frontier model — its own testing.

**Impact for companies:** agent quality becomes an engineering loop — baseline, evaluate, optimize, release — instead of prompt tweaking in production.

**Risks and opportunities:** self-modifying agents without review are an incident waiting to happen, and vendor savings claims are ceilings, not forecasts. The opportunity is treating agent configuration like code: diffs, regression sets, staged rollout and rollback.

**My take:** the most useful detail is that the human approves the release. Start with a small golden dataset for high-risk actions; without it, "optimized" just means "different".

## AWS centralizes workforce access to IAM roles across accounts

AWS launched Account Access Manager, which assigns workforce users and groups to existing IAM roles across an organization while preserving custom trust policies and ABAC, and propagates individual identity into role sessions ([infoq.com](https://www.infoq.com/news/2026/11/aws-centralized-workforce-access/)). Actions can now be attributed to a specific person even when people share a role, with a dedicated API namespace and CloudTrail events. It is free in all commercial regions and ships with an open-source migration tool.

**Impact for companies:** central federation without giving up account-specific roles, and audit trails that name people instead of roles.

**Risks and opportunities:** as Corey Quinn noted, it is one more option on top of IAM, SSO and Identity Center, so fragmentation is real. The opportunity is to retire per-account federation and simplify audits.

**My take:** last week's lesson was that source control is production. Identity is too. Knowing exactly who assumed which role is a cheap control with a big payoff — run the migration tool in discovery mode first.

## Pinecone brings filtered vector search inside PostgreSQL

Pinecone released pg_pinecone, an Apache 2.0 PostgreSQL extension that adds vector search to existing pgvector columns with no Pinecone account required ([infoq.com](https://www.infoq.com/news/2026/11/pinecone-postgresql-vector/)). It uses an IVF index with RaBitQ quantization and applies filters during search, not after. In Pinecone's own benchmark with 10% of rows matching, it reached 1.000 recall in 12.3 ms versus 0.920 for HNSW; one million 768-dimension vectors needed a 136 MB index versus 2 GB for pgvector HNSW.

**Impact for companies:** many RAG workloads can stay in the database teams already operate, with tenant filtering that does not silently drop results.

**Risks and opportunities:** benchmarks are vendor-published and not independently verified, and there is an optional path to the managed service. The opportunity is fewer moving parts and a smaller memory bill.

**My take:** "Postgres first" keeps winning for a reason — one backup, one access model, one on-call. Test it with your own skewed tenant sizes before you believe the numbers.

## Rocket, a vibe-coding startup, shuts down

Rocket, an Indian rival to Lovable and Replit, will shut down on December 31 and asked users to download their code and data ([techcrunch.com](https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/)). The company says investors canceled a round after the CEO's health emergency; a Moneycontrol report cited due-diligence discrepancies in revenue figures, which Rocket disputes. The startup raised about $25.2 million and claims more than 1.5 million users.

**Impact for companies:** AI tooling vendors can disappear in weeks, taking code, data and workflows with them.

**Risks and opportunities:** the risk is lock-in to platforms whose economics nobody has verified. The opportunity is to make portability a selection criterion — standard repos, exportable data, open formats.

**My take:** I evaluate an AI tool's exit path before its demo. If you cannot get your code out in a day, you are not a customer, you are a hostage.

## The trend to watch

AI is moving from feature to platform, and platforms are judged by their control plane: who can call what, at what cost, with which evidence, and how fast you can switch. The teams that win in 2027 will treat gateways, caches, evaluation loops and identity as first-class architecture — and will measure cost per useful answer, not tokens per month.
