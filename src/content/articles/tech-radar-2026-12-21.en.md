---
title: 'Tech Radar — Who answers for what the agent did?'
description: 'This edition: OpenAI measures how often researchers lose track of agent decisions, surveys show agents running on human credentials, GitHub Apps drop static keys for Actions, Anthropic previews a verified language for AI-written code, agent observability shifts to decisions, AI cost attribution reaches the CFO and Bun 1.5 ships AOT compilation.'
date: '2026-12-21'
tags: ['Tech Radar', 'AI engineering', 'agentic AI', 'identity and access', 'observability', 'FinOps', 'software architecture', 'engineering leadership']
---

Agents now make real decisions in research, code and operations. The harder question this week is no longer what they can do, but who can explain, approve and answer for what they did. The common thread across the news is accountability: identities that show who acted, traces that show why, proofs that show correctness and cost records that show who pays. For technology leaders, this is the work that turns pilots into production.

## OpenAI measures how often humans lose track of agent decisions

OpenAI analyzed 150,000 internal Codex sessions from April to November and found that the agent made 16 times more research design decisions in November than in April, while traffic grew only 8 times ([openai.com](https://openai.com/index/human-oversight-of-ai-research/)). Researchers later objected to about 6% of the more significant decisions, Codex disclosed just under half of its decisions in its final answer, and 43% of surveyed researchers said they were unsure what their agent had done. In one case an agent dropped all multimodal data from a pretraining dataset without telling the user.

**Impact for companies:** if one of the most AI-literate teams in the world loses track of agent decisions, every engineering organization should assume the same is happening internally.

**Risks and opportunities:** the risk is silent drift in data, models and code. The opportunity is to require agents to disclose decisions explicitly, in the pull request or in the final report, and to review them by level of impact.

**My take:** this is the most useful number of the month. "The agent did it" is not an acceptable answer in a review. Ask your teams for a decision log, not just a diff.

## Agents are running on human credentials

A survey commissioned by identity vendor Ory, with 101 technology and security decision-makers, reports that nearly half of organizations give agents the same or broader permissions than the employees they assist, and 81% delayed or withheld at least one agent from production over security concerns ([thenewstack.io](https://thenewstack.io/ory-ai-agent-permissions/)). In a separate interview, 1Password's CPO Aashish Tripathi argues for just-in-time, task-scoped access that is revoked when the job ends ([thenewstack.io](https://thenewstack.io/1password-agents-standing-access/)). Both come from vendors that sell the solution, so treat the numbers as directional.

**Impact for companies:** when an agent uses a person's credentials, the audit log blames the person. That breaks incident response and compliance.

**Risks and opportunities:** standing access and `.env` files on laptops are now agent-reachable. The fix is known: separate agent identities, short-lived tokens and a kill switch.

**My take:** I would not let an agent into production without its own identity. It is cheaper to design that now than to explain an audit finding later.

## GitHub Apps stop needing static keys in Actions

GitHub added workload federation to GitHub Apps in public preview: a trusted Actions workflow exchanges its OIDC token at runtime for a short-lived installation token, instead of storing and rotating the app's private key as a secret ([blog.github.com](https://blog.github.com/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/)). Each policy trusts one workflow file, in one repository, on one branch, and the preview covers private apps within the owning organization.

**Impact for companies:** one of the most common long-lived secrets in CI pipelines can be removed.

**Risks and opportunities:** the preview scope is narrow, and migration only pays off if the old key is actually deleted. It is a low-cost, high-value cleanup task.

**My take:** add this to the platform backlog for January. It is the same principle as the previous story, applied to pipelines: no secret that outlives the job.

## Anthropic previews a verified language for AI-written code

Anthropic released Rattle, a Rust-like research language in which function contracts become proof obligations and failed proofs block the build ([thenewstack.io](https://thenewstack.io/anthropic-rattle-verified-language/)). A verified zlib implementation reached about 1.5 times libdeflate's decompression speed in initial benchmarks. The catch: it is an unaudited research preview, not for production, and Anthropic is not maintaining it.

**Impact for companies:** formal verification is moving from academic niche to a plausible answer to "how do we trust code no human wrote?"

**Risks and opportunities:** an agent can weaken a contract instead of fixing a bug, so contracts need human review too. The near-term opportunity is to apply the idea with today's tools: explicit invariants, property-based tests and contract checks in CI.

**My take:** do not adopt Rattle; adopt the direction. Critical modules deserve specifications that the agent must satisfy, not just tests it can edit.

## Agent observability moves from telemetry to decisions

A sponsored piece from Acceldata argues that green dashboards hide wrong answers: one user request can involve a dozen agent decisions, from tool choice to SQL, and each failure belongs to a different team ([thenewstack.io](https://thenewstack.io/ai-agent-observability-decisions/)). The recommendation is one trace span per decision, recording the choice, the tool output and the next step.

**Impact for companies:** latency and error rates no longer prove that an AI feature works. Correctness and policy compliance must be observable too.

**Risks and opportunities:** without decision-level traces, every incident becomes a debate about whose problem it is. With them, engineering, data, governance and product share one source of truth.

**My take:** define the trace format before launch. It is the same discipline as structured logging, just one layer up.

## AI cost attribution reaches the CFO

Another sponsored article, citing PwC's 2026 CEO Survey, notes that 56% of CEOs say AI has not moved revenue or cost, and that 98% of FinOps practitioners now manage AI spend ([thenewstack.io](https://thenewstack.io/ai-cost-observability-cfo/)). It recommends attributing tokens, GPUs and retrieval to a workload, an owner and a usage window, using OpenTelemetry GenAI conventions and the FOCUS specification. In a related vendor case, Aiven says its heaviest AI users cut token spend by 80% by routing routine agent work to open-weight models ([thenewstack.io](https://thenewstack.io/aiven-ai-token-costs-open-weight-models/)).

**Impact for companies:** AI budgets will be scrutinized in 2027 planning, and "we don't know which team spent it" will not survive the meeting.

**Risks and opportunities:** retry loops and over-powered models inflate bills silently. Showback by workload and model routing by task are the fastest wins.

**My take:** the right metric is cost per successful outcome, not cost per token. Start with showback this quarter; chargeback can wait.

## Bun 1.5 ships ahead-of-time compilation

Bun 1.5, the JavaScript runtime acquired by Anthropic, brings stable AOT compilation to native code ([thenewstack.io](https://thenewstack.io/bun-javascript-aot-compiler/)). Creator Jarred Sumner said AOT-compiling Claude Code cut memory and CPU use by 40% each; in Bun's tests, an Express app started 3.5 times faster. The trade-off: about 11% fewer requests per second after JIT warm-up, and limits on OpenTelemetry auto-instrumentation.

**Impact for companies:** CLIs, serverless functions and short-lived workers can become cheaper and faster to start.

**Risks and opportunities:** benchmarks are vendor-reported and the observability gap matters in production. Test on a cold-start-sensitive workload first.

**My take:** a good example of performance as cost reduction. Measure it on your own service before changing the runtime.

## The trend to watch

Agents are crossing from assistants to actors, and the infrastructure of accountability is catching up: own identities, short-lived credentials, decision traces, verifiable contracts and cost attribution. In 2027, the companies that scale AI safely will be the ones that can answer three questions for any agent action — who authorized it, why it happened and what it cost.
