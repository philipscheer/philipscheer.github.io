import type { Dictionary } from './types';

export const en: Dictionary = {
  locale: 'en',
  meta: {
    home: {
      title: 'Philip Scheer — Engineering & Technology Manager | Remote Technology Leader',
      description:
        'Technology leader with 20+ years in software architecture, real-time platforms, cloud cost optimization and engineering team management. Open to remote opportunities.',
    },
    recruiters: {
      title: 'For Recruiters — Philip Scheer | Remote Engineering Manager',
      description:
        'Executive summary, target roles, measurable results and downloadable resume. Engineering & Technology Manager open to remote opportunities (GMT-3).',
    },
    experience: {
      title: 'Experience — Philip Scheer | Engineering Leadership Timeline',
      description:
        'Professional timeline: Scheer Tecnologia, Dexco, Dell Technologies, Restoque and 99 (DiDi). 20+ years in technology, 10+ leading teams.',
    },
    projects: {
      title: 'Projects & Case Studies — Philip Scheer',
      description:
        'Real-time platforms for 1M+ concurrent users, ~57% cloud cost reduction, FinOps, data platforms and AI-assisted engineering case studies.',
    },
    resume: {
      title: 'Resume — Philip Scheer | Engineering & Technology Manager',
      description:
        'Online resume with PDF download in English and Portuguese. Engineering management, solutions architecture, cloud, data and AI/ML.',
    },
    contact: {
      title: 'Contact — Philip Scheer | Open to Remote Opportunities',
      description:
        'Contact Philip Scheer for remote technology leadership opportunities: Engineering Manager, Head of Technology, Solutions Architect.',
    },
    about: {
      title: 'About — Philip Scheer | Technology Leadership Story',
      description:
        'Professional story, leadership style and values. 20+ years connecting technology strategy, architecture and hands-on engineering to business outcomes.',
    },
    leadership: {
      title: 'Technical Leadership — Philip Scheer | Teams, Governance & Roadmaps',
      description:
        'How I lead engineering organizations: squad design, technical roadmaps, governance, metrics, engineering culture and stakeholder management.',
    },
    articles: {
      title: 'Articles & Insights — Philip Scheer',
      description:
        'Technical and executive articles on software architecture, AI-assisted engineering, FinOps, engineering leadership and technology governance.',
    },
    playbook: {
      title: 'Engineering Playbook — Philip Scheer | Templates & Checklists',
      description:
        'Practical engineering templates: design.md, ADR, technical RFC, cloud cost checklist and rollout/rollback checklist. Free to download and adapt.',
    },
    play: {
      title: 'Career Quest — Play Philip Scheer’s 20-Year Journey in Tech',
      description:
        'A playable resume: walk through 20+ years of technology leadership, unlock development, management and business skills, and beat real-world bosses — from the first Hello World to 1M+ concurrent users.',
    },
    speaking: {
      title: 'Speaking & Press Kit — Philip Scheer',
      description:
        'Bios, talk topics and facts for event organizers, podcasts and press: cloud cost through architecture, agentic coding with governance and real-time platforms at 1M+ users.',
    },
  },
  nav: {
    home: 'Home',
    recruiters: 'For Recruiters',
    experience: 'Experience',
    projects: 'Case Studies',
    resume: 'Resume',
    contact: 'Contact',
    about: 'About',
    leadership: 'Leadership',
    articles: 'Articles',
    playbook: 'Playbook',
    play: 'Career Quest',
    speaking: 'Speaking',
  },
  speaking: {
    title: 'Speaking & Press Kit',
    intro:
      'For event organizers, podcast hosts and press: ready-to-use bios, the topics I speak about and the facts you may need. Copy freely.',
    biosTitle: 'Bios',
    bios: [
      {
        label: 'One line',
        text: 'Philip Scheer is an Engineering & Technology Manager and Solutions Architect who turns ideas into low-cost, high-performance products.',
      },
      {
        label: 'Short (≈50 words)',
        text: 'Philip Scheer is an Engineering & Technology Manager and Solutions Architect with 20+ years in technology and 10+ leading remote-first teams. He architected a real-time sports platform that scaled to 1M+ concurrent users at ~57% lower operating cost, and helps companies bring FinOps and AI-assisted engineering into daily practice.',
      },
      {
        label: 'Long (≈110 words)',
        text: 'Philip Scheer is an Engineering & Technology Manager and Solutions Architect based in São Paulo, Brazil. Across 20+ years in technology, he has led squads of 80+ people and a R$26M+ project portfolio in finance, sports-tech, retail and pharma. His path includes payments architecture at 99 (a DiDi company) across Brazil, the USA and China, the enterprise design system at Dell Technologies, senior technology management at Dexco, and founding Scheer Tecnologia. Today he leads engineering and architecture for a real-time platform serving over a million concurrent users, scaled 10x at ~57% lower cost. He writes about architecture, FinOps and agentic coding with governance.',
      },
    ],
    topicsTitle: 'Talk topics',
    topics: [
      {
        title: 'Architecture is your best FinOps tool',
        body: 'Why right-sizing has a ceiling, and how architecture decisions scaled a real-time platform 10x while cutting operating cost by ~57%.',
        link: 'finops-architecture',
      },
      {
        title: 'Agentic coding with governance',
        body: 'How to put Claude Code and MCP-based agents into production workflows with context files, approval gates and quality gates — productivity without losing control.',
        link: 'claude-code-agentic-coding',
      },
      {
        title: 'Real-time at 1M+ concurrent users',
        body: 'The architecture behind a live sports data platform: gRPC/Protobuf ingestion, Redis pub/sub and Go WebSocket fan-out at sub-300ms P99.',
      },
    ],
    formatsTitle: 'Formats',
    formats: [
      'Conference talks and keynotes (30–45 min)',
      'Panels and podcasts',
      'Internal workshops for engineering leadership teams',
      'In English or Portuguese, remote or in person',
    ],
    factsTitle: 'Quick facts',
    facts: [
      { label: 'Name', value: 'Philip Scheer' },
      { label: 'Title', value: 'Engineering & Technology Manager · Solutions Architect' },
      { label: 'Based in', value: 'São Paulo, Brazil (GMT-3)' },
      { label: 'Languages', value: 'English, Portuguese, German (intermediate)' },
      { label: 'Website', value: 'philipscheer.github.io' },
    ],
    cta: 'Invite me to speak',
    readRelated: 'Read the related article',
  },
  about: {
    title: 'About',
    intro: 'Technology leadership built from the ground up — from code to boardroom.',
    story: [
      'I started in technology more than 20 years ago, writing code and integrating systems — and never lost that hands-on foundation. Over the years I moved through software engineering, payments architecture at 99 (a DiDi company) across Brazil, USA and China, design systems at Dell Technologies, innovation management in retail, senior technology management at Dexco, and founding my own consultancy delivering dedicated teams and solution architecture for enterprise clients.',
      'That path shaped a conviction: technology only matters when it moves a business metric. The architectures I am most proud of are not the most elegant diagrams — they are the ones that cut operating cost in half while scaling tenfold, or turned a chaotic delivery process into a roadmap stakeholders trust.',
      'Today I lead engineering and architecture for real-time platforms serving over a million concurrent users, while helping companies bring governance, FinOps discipline and AI-assisted engineering into their daily practice.',
    ],
    positioningTitle: 'Executive positioning',
    positioning:
      'I turn ideas into low-cost, high-performance products. I operate at the intersection of strategy and execution: fluent enough in business to sit with the board, hands-on enough to review an architecture decision record or a pull request.',
    leadershipStyleTitle: 'Leadership style',
    leadershipStyle:
      'Context over control. I build squads with clear missions, give engineers ownership of outcomes, and keep decision-making transparent through ADRs, RFCs and open roadmaps. I am demanding on clarity and measurement, and generous with autonomy. Remote-first by conviction, not convenience — I have led distributed teams across the US, China, Europe and Brazil since 2017.',
    valuesTitle: 'Professional values',
    values: [
      {
        title: 'Results over rituals',
        body: 'Process exists to serve delivery. Every ceremony, document or gate must pay for itself in clarity or quality — otherwise it goes.',
      },
      {
        title: 'Truth through data',
        body: 'Decisions anchored on metrics everyone trusts. Engineering indicators, product analytics and cost visibility are non-negotiable.',
      },
      {
        title: 'Lean by design',
        body: 'The cheapest infrastructure is the one your architecture no longer needs. Efficiency is an engineering value, not a finance afterthought.',
      },
      {
        title: 'People grow products',
        body: 'Sustainable delivery comes from engineers who understand the why, own the how, and see their growth connected to the product’s success.',
      },
    ],
    visionTitle: 'Technology & business vision',
    vision:
      'The next decade belongs to organizations that treat AI as an engineering discipline — with governance, validation and measurable productivity — rather than a novelty. My focus is helping companies adopt AI-assisted development, modern architecture and FinOps as one integrated operating model, where every technical decision has a visible business consequence.',
    languagesTitle: 'Languages',
    languages: 'English (full professional) · Portuguese (native) · German (intermediate)',
  },
  leadership: {
    title: 'Technical Leadership',
    intro:
      'How I structure and lead engineering organizations — the operating model behind the results.',
    sections: [
      {
        title: 'Team & squad design',
        body: 'Squads organized around missions, not technologies: each team owns a slice of product outcome with clear interfaces to the rest. I have led organizations from 3 teams (27 people) to cross-functional squads of 80+, always balancing autonomy with alignment. Staffing follows the architecture — Conway’s law is a tool, not a trap.',
      },
      {
        title: 'Technical roadmap',
        body: 'A single prioritized roadmap connecting business goals to engineering capacity, reviewed biweekly with stakeholders. Technical debt, platform work and product features compete transparently in the same backlog — which forces honest conversations about trade-offs instead of invisible erosion.',
      },
      {
        title: 'Architecture governance',
        body: 'Architecture Review Boards with teeth but no bureaucracy: decisions documented as ADRs, significant changes proposed as RFCs, reusable solution templates that cut delivery time across teams. At Crefisa this model reduced both delivery time and infrastructure cost for financial-services squads.',
      },
      {
        title: 'Engineering metrics',
        body: 'Delivery cadence, lead time, incident trends, cost per workload and quality indicators — visible to the team and to the business. Metrics exist to drive conversations, not rankings. What gets measured honestly gets improved sustainably.',
      },
      {
        title: 'Engineering culture',
        body: 'Ownership, written communication and blameless learning. Documentation as a first-class deliverable: design.md before building, ADRs when deciding, postmortems when failing. AI-assisted development with human review and quality gates — productivity with governance.',
      },
      {
        title: 'Stakeholder management',
        body: 'Translating between engineering and business is the core of the job. Executives get risk, cost and time in their language; engineers get context and stable priorities in theirs. Bad news travels fast, with options attached.',
      },
    ],
    closing:
      'The result of this operating model: predictable delivery, auditable decisions, costs under control and teams that grow with the product. The case studies show it applied to real platforms.',
  },
  articles: {
    title: 'Articles & Insights',
    intro:
      'Technical and executive writing on architecture, AI-assisted engineering, FinOps and engineering leadership.',
    readArticle: 'Read article',
    backToArticles: '← All articles',
    radarRepoNote: 'The Tech Radar and this whole site are open source: Next.js static export, Markdown articles, free on GitHub Pages.',
    radarRepoLink: 'See the code on GitHub ★',
    publishedLabel: 'Published',
    minuteRead: 'min read',
    empty: 'New articles coming soon.',
    essaysTitle: 'Essays & deep dives',
    essaysIntro: 'Long-form pieces on architecture, FinOps and AI-assisted engineering, grounded in real platforms.',
    essentialLabel: 'Essential',
    radarTitle: 'Tech Radar',
    radarIntro: 'Curated technology news for engineering leaders, three times a week: what happened, the business impact and my take.',
    showAllEditions: 'Show all {count} editions',
  },
  playbook: {
    title: 'Engineering Playbook',
    intro:
      'Practical templates and checklists I use to bring governance and clarity to engineering work. Download, adapt and use them in your team — no attribution required.',
    templatesTitle: 'Templates',
    downloadLabel: 'Download template',
    templates: [
      {
        name: 'design.md',
        description:
          'Design document template: context, scope, requirements, proposed architecture, decisions, risks, test strategy, rollout and rollback plans. The single most effective tool for aligning humans — and AI assistants — before code is written.',
        file: '/playbook/design-md-template.md',
      },
      {
        name: 'ADR — Architecture Decision Record',
        description:
          'Lightweight record of one architectural decision: context, options considered, decision and consequences. Makes the "why" auditable long after everyone forgot the meeting.',
        file: '/playbook/adr-template.md',
      },
      {
        name: 'Technical RFC',
        description:
          'Proposal template for significant changes: problem, proposal, alternatives, impact analysis, security and operational considerations, open questions. Built for async, written decision-making.',
        file: '/playbook/rfc-template.md',
      },
      {
        name: 'PRD — Product Requirements',
        description:
          'Product management template: problem evidence, success metrics, jobs to be done, scoped requirements with acceptance criteria, launch and measurement plans. Aligns product, engineering and design before anything is built.',
        file: '/playbook/prd-template.md',
      },
      {
        name: 'Digital Product Creation Flow',
        description:
          'Stage-gated flow from idea to operation: opportunity framing, discovery, definition, build, launch and operate — each stage with a clear gate decision (persevere, pivot or stop). Rigor scales with the size of the bet.',
        file: '/playbook/product-creation-flow.md',
      },
      {
        name: 'ARB — Architecture Review Board Playbook',
        description:
          'Operating model for an ARB that serves teams instead of blocking them: scope, composition, 48h pre-reads, 45-minute review format, decision rules with SLA, ADR artifacts and the anti-patterns to refuse.',
        file: '/playbook/arb-playbook.md',
      },
    ],
    checklistsTitle: 'Checklists',
    checklists: [
      {
        title: 'Cloud cost (FinOps)',
        items: [
          'Cost visibility per workload/service — not just per account',
          'Right-sizing review: CPU/memory utilization vs. allocation',
          'Storage lifecycle policies and orphaned resources sweep',
          'Reserved capacity / savings plans coverage for steady workloads',
          'Architecture review: can a redesign eliminate the cost entirely?',
          'Cost regression alerts wired into the team’s routine',
        ],
      },
      {
        title: 'Rollout & rollback',
        items: [
          'Feature flag or staged rollout path defined',
          'Database migrations backward-compatible with previous release',
          'Rollback procedure tested — not just documented',
          'Observability: dashboards and alerts for the new path before traffic',
          'Success metrics and abort thresholds agreed before deploy',
          'Communication plan: who is notified, when, through which channel',
        ],
      },
      {
        title: 'Observability minimum',
        items: [
          'Golden signals (latency, traffic, errors, saturation) per service',
          'Structured logs with correlation IDs end to end',
          'Alerts tied to user impact, not raw thresholds',
          'Dashboards reviewed in incident drills, not built during incidents',
          'P99 — not averages — as the latency conversation',
        ],
      },
      {
        title: 'Financial-environment security',
        items: [
          'Segregation of duties: no single person deploys and approves money-moving changes',
          'Every financial mutation behind an explicit state machine with audit trail',
          'PII masked at rest and in logs; access on least-privilege with periodic review',
          'Secrets in a vault, rotated; no credentials in code, config or CI logs',
          'Idempotency keys on every payment operation — retries must be safe',
          'Reconciliation jobs comparing internal ledger vs. provider statements',
          'Pen test and dependency/secret scanning wired into CI, not annual rituals',
          'Incident playbook for financial impact: freeze, assess, communicate, reconcile',
        ],
      },
    ],
  },
  home: {
    availability: 'Open to remote opportunities · São Paulo, Brazil (GMT-3)',
    headline: 'I turn ideas into low-cost, high-performance products.',
    subheadline:
      'Engineering & Technology Manager and Solutions Architect. I help companies scale real-time platforms, reduce cloud costs and connect engineering strategy to business outcomes.',
    pitch:
      'Across 20+ years in technology — 10+ leading cross-functional, remote-first teams — I connect strategy, architecture and hands-on engineering to ship software that scales without scaling cost. I have led squads of 80+ people and a portfolio of R$26M+ in technology projects across finance, sports-tech, retail and pharma.',
    targetRolesLabel: 'Target roles',
    targetRoles: [
      'Engineering Manager',
      'Head of Engineering',
      'Head of Technology',
      'Technology Manager',
      'Solutions Architect',
      'Technical Product Manager',
    ],
    credentialsLabel: 'Built and led at',
    credentials: ['99 (a DiDi company)', 'Dell Technologies', 'Dexco', 'Accenture / Avanade', 'Restoque'],
    metrics: [
      { value: '1M+', label: 'concurrent users on a real-time platform, scaled 10x' },
      { value: '-57%', label: 'operating cost after architecture redesign' },
      { value: '80+', label: 'people led across cross-functional squads' },
      { value: 'R$26M+', label: 'technology project portfolio delivered' },
    ],
    ctas: {
      resume: 'View Resume',
      contact: 'Contact Me',
      schedule: 'Schedule a 20-min call',
      linkedin: 'Connect on LinkedIn',
      cases: 'Explore Case Studies',
    },
    technical: {
      title: 'Technical Leadership in Practice',
      intro:
        'Depth where it matters, clarity where it counts. These are the areas where I deliver as a technology leader — always connecting technical decisions to business results.',
      areas: [
        {
          title: 'Software Architecture',
          body: 'Real-time systems (WebSockets, gRPC/Protobuf, pub/sub), event-driven design (Kafka, IBM MQ), microservices and API/BFF patterns. Architecture Review Boards, ADRs and reusable solution templates that cut delivery time across teams.',
        },
        {
          title: 'Cloud Cost Optimization & FinOps',
          body: 'Architecture redesigns that scale traffic 10x while cutting operating cost by half. FinOps practices, workload review, observability and spend predictability on AWS, Azure and GCP.',
        },
        {
          title: 'Engineering Team Management',
          body: 'Squads of 80+ people across product, engineering, data and design. Roadmaps, delivery cadence, stakeholder management and an engineering culture built on ownership and measurable outcomes.',
        },
        {
          title: 'Data Platforms & Analytics',
          body: 'Pipelines with Airflow and dbt, BigQuery, Redshift, CDC integration and decision-support analytics. Data governance and product metrics that turn raw data into executive decisions.',
        },
        {
          title: 'AI Applied to Engineering',
          body: 'Generative AI for process automation, NLP chatbots in production, and AI-assisted development workflows — with validation, governance and human review built in.',
        },
        {
          title: 'DevOps, SRE & Observability',
          body: 'CI/CD governance, Docker, Prometheus, resilient HTTP clients, caching strategies and zero-downtime migrations. Reliability as a feature, not an afterthought.',
        },
      ],
    },
    recruiterCta: {
      title: 'Looking for a remote technology leader?',
      body: "Let's discuss how I can help your engineering organization scale — with leaner architecture, predictable delivery and lower operating cost.",
      button: 'Get in touch',
    },
    paths: {
      title: 'Two ways to work together',
      intro: 'Hiring a technology leader, or need senior help on a specific problem? Pick the path that fits.',
      hiring: {
        eyebrow: 'For recruiters & hiring managers',
        title: 'Full-time remote leadership role',
        body: 'Engineering Manager, Head of Engineering or Head of Technology for a remote-first team — international companies preferred.',
        bullets: [
          'GMT-3 with daily overlap with the US and Europe',
          'Fluent English, native Portuguese, intermediate German',
          'Leading distributed teams since 2017 across the US, China and Brazil',
        ],
        primary: 'Schedule a 20-min call',
        secondary: 'Download resume',
      },
      consulting: {
        eyebrow: 'For companies · Scheer Tecnologia',
        title: 'Consulting & dedicated teams',
        body: 'Targeted engagements through my consultancy when you need senior architecture and engineering leadership without a full-time hire.',
        bullets: [
          'Architecture and cloud cost diagnostic (FinOps)',
          'Solution architecture and dedicated engineering teams',
          'AI-assisted engineering adoption with governance and quality gates',
        ],
        primary: 'Request a diagnostic',
        secondary: 'See case studies',
      },
    },
  },
  recruiters: {
    title: 'For Recruiters',
    intro: 'Everything you need to evaluate a fit, on one page.',
    summary:
      'Engineering & Technology Manager and Solutions Architect with 20+ years in technology, 10+ leading cross-functional, remote-first teams across finance, sports-tech, retail and pharma. Hands-on from strategy and architecture to delivery: real-time systems, microservices, design systems and AI/ML. Fluent in English and Portuguese; intermediate German.',
    rolesTitle: 'Target roles',
    roles: [
      'Engineering Manager / Software Engineering Manager',
      'Head of Engineering / Head of Technology / Technology Manager',
      'Solutions Architect / Software Architecture Manager',
      'Technical Product Manager',
    ],
    workModelTitle: 'Work model',
    workModel:
      'Remote-first (fully remote preferred). Based in São Paulo, Brazil (GMT-3) — convenient overlap with US and European time zones. Experienced working remotely across US, China and Brazil teams.',
    competenciesTitle: 'Core competencies',
    competencies: [
      'Engineering management & technical roadmaps',
      'Solutions architecture: real-time, event-driven, microservices, API/BFF',
      'Cloud (AWS, Azure, GCP), FinOps & cost optimization',
      'Data platforms: Airflow, dbt, BigQuery, Redshift, CDC',
      'AI/ML: generative AI, NLP, AI-assisted engineering',
      'Polyglot stacks: Go, Python, Java, .NET, Node, Next.js/React, Flutter',
    ],
    resultsTitle: 'Measurable results',
    results: [
      'Scaled a real-time sports data platform 10x — from 100K to 1M+ concurrent users at sub-300ms P99 — with ~57% lower operating cost.',
      'Defined reusable architecture templates that cut delivery time and infrastructure cost across financial-services teams.',
      '50% reduction in database query time at Dexco, lowering compute cost.',
      'Led squads of 80+ people and a R$26M+ technology project portfolio.',
      'Built and governed an enterprise design system at Dell Technologies, fully remote across US/Brazil.',
    ],
    leadershipTitle: 'Leadership experience',
    leadership:
      'Led up to 3 simultaneous departments (Product, Innovation, UX Labs) and 18 concurrent projects. Comfortable with Architecture Review Boards, executive stakeholders, distributed teams and delivery governance from discovery to production.',
    downloadCta: 'Download resume (PDF)',
    contactCta: 'Contact for remote opportunities',
    scheduleCta: 'Schedule a 20-min call',
  },
  experience: {
    title: 'Experience',
    intro: '20+ years in technology, 10+ leading teams — from code to boardroom.',
    items: [
      {
        company: 'Scheer Tecnologia (own consultancy)',
        role: 'Founder · Solutions Architect & Engineering Manager',
        period: 'Mar 2024 – Present',
        location: 'São Paulo, Brazil (Remote)',
        bullets: [
          'R10 — real-time sports data platform (via Grupo OTG, Aug 2025 – Present): lead engineering & architecture for web, mobile and live services. Architected the real-time backbone (Python/FastAPI hub, gRPC/Protobuf dataloader, Redis pub/sub, Go WebSocket fan-out), scaled 10x — 100K to 1M+ concurrent users at sub-300ms P99 — with ~57% lower operating cost.',
          'Crefisa — financial services (via Avanade · Accenture, Dec 2024 – Aug 2025): defined reusable solution-architecture templates (APIs, BFF, EDA, .NET, Python, data pipelines); designed core components (Kafka/IBM MQ, Redis caching, JWT auth); led Architecture Review Boards and DevOps/CI-CD governance.',
          'EMS — pharmaceutical (via Levva, Mar 2024 – Dec 2024): led end-to-end ERP integration and modular architecture; automated processes with generative AI; built an NLP chatbot (Python, FastAPI, TensorFlow) on Microsoft Teams; directed zero-downtime data migration.',
        ],
      },
      {
        company: 'Dexco (Duratex)',
        role: 'Senior Technology Manager',
        period: 'Jan 2022 – Jan 2024',
        location: 'São Paulo, Brazil',
        bullets: [
          'Led the digital technology strategy; achieved a 50% reduction in database query time, lowering compute cost.',
          'Owned end-to-end delivery of digital systems and IT infrastructure; built an AI Sales/HR chatbot (Python, NLP) integrated with Microsoft Teams.',
        ],
      },
      {
        company: 'Dell Technologies',
        role: 'Design System Manager (Remote)',
        period: 'Jun 2020 – Jan 2022',
        location: 'USA & Brazil',
        bullets: [
          'Built and governed an enterprise design system (standards, documentation, tooling) for consistent UX; shaped vision and roadmap from market trends.',
          'Established incremental, agile delivery of components — faster reuse, lower build cost — working fully remote across US/Brazil teams.',
        ],
      },
      {
        company: 'Restoque S/A',
        role: 'Technology & Innovation Manager',
        period: 'Apr 2019 – May 2020',
        location: 'São Paulo, Brazil',
        bullets: [
          'Led 3 teams (Product, Innovation, UX Labs; 27 people); defined product vision and roadmaps from market and customer research.',
          'Drove Design Sprints and a Flutter app redesign; implemented CI/CD (Rancher, Azure, GCP) and a SaaS for high-demand app delivery.',
        ],
      },
      {
        company: '99 (a DiDi company)',
        role: 'Principal Software Engineer, Payments & Systems Architecture',
        period: 'Aug 2017 – Apr 2019',
        location: 'Brazil, USA & China (Remote)',
        bullets: [
          'Authored the Global Application Architecture; built SAP B1 ERP integrations across global markets.',
          'Oversaw 18 concurrent projects with deep Brazilian fiscal/tax compliance. Tech: PL/SQL, Python, Java, SAP HANA.',
        ],
      },
    ],
    educationTitle: 'Education',
    education: 'B.Sc. in Computer Science — FAENAC University, São Paulo',
    certificationsTitle: 'Certifications',
    certifications:
      '18+ certifications, including: Introduction to Generative AI (Google, 2024) · Product Analytics & Product Strategy (Product School, 2024) · Databricks ETL/MLflow/Delta Lake (2020) · Scrum Fundamentals · Six Sigma Green Belt · Hello Design Thinking (IDEO)',
    languagesTitle: 'Languages',
    languages: 'English (full professional) · Portuguese (native) · German (intermediate)',
  },
  projects: {
    title: 'Projects & Case Studies',
    intro:
      'Selected projects that show how I connect architecture decisions to business outcomes.',
    labels: {
      context: 'Context',
      challenge: 'Challenge',
      role: 'My role',
      solution: 'Solution',
      stack: 'Stack & practices',
      impact: 'Impact',
      learnings: 'Key learnings',
    },
    cases: [
      {
        slug: 'real-time-platform',
        name: 'Real-Time Sports Data Platform',
        tagline: '10x scale, half the cost',
        context:
          'A real-time sports data platform (web, mobile and live services) needed to grow from 100K to over 1M concurrent users without exploding infrastructure spend.',
        challenge:
          'Sustain sub-300ms P99 latency under 10x traffic growth while keeping operating cost viable for the business.',
        role: 'Engineering & Architecture Lead — owning the technical roadmap, architecture and delivery across squads.',
        solution:
          'Architected a real-time backbone: Python/FastAPI hub, gRPC/Protobuf dataloader, Redis pub/sub and Go WebSocket fan-out & push services. Standardized a polyglot microservices stack with a Figma-aligned design system for web (Next.js/React) and mobile (Flutter).',
        stack: [
          'Python/FastAPI',
          'Go',
          'gRPC/Protobuf',
          'Redis pub/sub',
          'PostgreSQL',
          'BullMQ',
          'Docker',
          'Prometheus',
          'Next.js/React',
          'Flutter',
        ],
        impact: [
          'Scaled 10x: 100K → 1M+ concurrent users',
          'Sub-300ms P99 latency sustained',
          '~57% lower operating cost (≈2.3x cheaper)',
        ],
        learnings:
          'Architecture is the most powerful FinOps tool: the cheapest infrastructure is the one your design no longer needs.',
      },
      {
        slug: 'push-notifications-scale',
        name: 'Push Notification Platform for 500K+ Users',
        tagline: 'Resilience engineering at fan-out scale',
        context:
          'A sports platform needed to deliver push notifications for live match events to hundreds of thousands of devices within seconds — with traffic spiking at every goal.',
        challenge:
          'Handle burst loads of thousands of events per second, duplicated upstream signals and third-party throttling (SNS/FCM/APNs) without missed or duplicate notifications.',
        role: 'Architecture and engineering lead for the notifications backend.',
        solution:
          'Go/gRPC service with a 100-worker processing pool; distributed deduplication using Redis Lua scripts; circuit breaker on the SNS integration; adaptive rate limiting with automatic backoff; batch publishing (10 messages per API call); Prometheus metrics end to end and graceful shutdown for safe deploys.',
        stack: ['Go', 'gRPC/Protobuf', 'Redis cluster', 'PostgreSQL (pgx)', 'AWS SNS → FCM/APNs', 'Prometheus', 'Docker/ECS'],
        impact: [
          'Designed and validated for 500K+ concurrent users',
          '5,000+ events/second processed per instance',
          '10x fewer SNS API calls through batch publishing',
          'Duplicate-free delivery under burst load',
        ],
        learnings:
          'At fan-out scale, resilience patterns — deduplication, circuit breaking, adaptive backoff — are not extras. They are the product.',
      },
      {
        slug: 'dell-design-system',
        name: 'Dell Design System at Enterprise Scale',
        tagline: '800+ teams, 12 companies, 2,000+ products',
        context:
          'Dell Technologies needed UX consistency and development efficiency across one of the largest product portfolios in tech — spanning multiple business units, brands and e-commerce operations.',
        challenge:
          'Build and govern a single design system serving hundreds of teams without becoming a bottleneck: components, standards, documentation, tooling and — hardest of all — adoption at enterprise scale.',
        role: 'Design System Manager (2020–2022) — vision, roadmap, governance and delivery, working fully remote across US and Brazil teams.',
        solution:
          'Built and governed the Dell Design System (delldesignsystem.com): component standards, design tokens, documentation and tooling, with incremental agile delivery and a contribution model that let product teams extend the system instead of forking it.',
        stack: ['Design systems', 'Design tokens', 'Component libraries', 'Documentation tooling', 'Governance', 'Agile delivery'],
        impact: [
          '800+ teams across 12 companies using DDS as their primary framework',
          '2,000+ products built on the system',
          'Higher e-commerce reliability through consistent, tested components',
          'Lower development cost through reuse at scale',
        ],
        learnings:
          'A design system at enterprise scale is a product with customers — adoption is earned through reliability and developer experience, not mandates.',
      },
      {
        slug: 'cloud-cost-finops',
        name: 'Cloud Cost Optimization & FinOps Governance',
        tagline: 'Spend predictability as an engineering discipline',
        context:
          'A technology operation needed to reduce cloud spend, improve predictability and bring governance to a grown-organically AWS environment.',
        challenge:
          'Cut cost without harming reliability or delivery speed — and make spend visible and predictable for the business.',
        role: 'Technology leader driving FinOps practices, architecture review and cloud governance.',
        solution:
          'Workload-by-workload review, right-sizing and architecture adjustments; observability and cost monitoring; FinOps rituals connecting engineering decisions to financial outcomes.',
        stack: ['AWS', 'FinOps', 'Observability', 'Cloud architecture review', 'Monitoring'],
        impact: [
          '~30% reduction in AWS costs',
          'Additional 20% optimization plan mapped',
          'Improved governance, observability and spend predictability',
        ],
        learnings:
          'Cost optimization is continuous, not a one-off project. Visibility comes first; savings follow.',
      },
      {
        slug: 'mobile-product-engineering',
        name: 'Cross-Platform Mobile App at Production Maturity',
        tagline: 'One codebase, two platforms, 700+ builds shipped',
        context:
          'A sports product needed iOS and Android apps with live real-time data, payments and rich content — evolving weekly without doubling the team.',
        challenge:
          'Real-time updates over unreliable mobile networks, in-app purchases compliant with both stores, and a modular architecture that keeps a fast-growing codebase healthy.',
        role: 'Engineering leadership for the mobile platform and its architecture.',
        solution:
          'Flutter app structured as 10+ internal packages (authentication, push, deep links, core, preferences); BLoC pattern for state; Protobuf over WebSockets for live match data; Firebase for analytics, crash reporting and auth; multi-flavor builds per environment; conventional commits and git hooks enforcing release discipline.',
        stack: ['Flutter/Dart', 'BLoC', 'Protobuf/WebSockets', 'gRPC', 'Firebase', 'In-app purchases', 'CI/CD'],
        impact: [
          'Single codebase serving iOS and Android',
          '700+ builds shipped — weekly release cadence sustained',
          'Live match data streaming inside the app',
          'Modular packages enabling parallel team workstreams',
        ],
        learnings:
          'Mobile scale problems are organizational before they are technical: modular boundaries and release discipline are what keep weekly shipping sustainable.',
      },
      {
        slug: 'affiliate-financial-platform',
        name: 'Affiliate Platform with Financial Governance',
        tagline: 'Money flows demand auditable engineering',
        context:
          'An affiliate network needed a platform to manage partners, commissions, campaign analytics and payment cycles — where every cent must be traceable.',
        challenge:
          'Financial correctness under concurrency, abuse detection, LGPD compliance and full auditability — without slowing product delivery.',
        role: 'Architecture and delivery leadership for the platform.',
        solution:
          'NestJS + React monorepo over Prisma/PostgreSQL; payment cycles modeled as an explicit state machine; async processing with Redis/Bull queues; BigQuery sync for analytics; audit trail with request context; PII masking, role-based access control and a partner-facing API gateway; Stripe integration for payouts.',
        stack: ['NestJS', 'React', 'TypeScript', 'Prisma/PostgreSQL', 'BigQuery', 'Redis/Bull', 'Stripe', 'Jest/Vitest/Playwright'],
        impact: [
          'End-to-end auditable financial flows with explicit payment-cycle states',
          'CPA abuse detection with automated adjustments',
          'LGPD compliance by design (PII masking, consent, retention)',
          'Analytics decoupled to BigQuery without touching transactional load',
        ],
        learnings:
          'In financial systems, the state machine is the specification — if a money state is not explicit in code, it will eventually be implicit in a spreadsheet.',
      },
      {
        slug: 'digital-platform',
        name: 'High-Volume Digital Product Platform',
        tagline: '3M+ users, engagement-driven evolution',
        context:
          'A digital product with millions of users, subscriptions, payment integration and continuous demand for product evolution.',
        challenge:
          'Keep a large user base engaged while coordinating engineering, product, data and business priorities in a single technical roadmap.',
        role: 'Technology manager coordinating engineering, product, data and business teams.',
        solution:
          'Structured the technical roadmap around engagement metrics and product data; streamlined payment integrations; established a delivery cadence connecting product discovery to engineering execution.',
        stack: ['Product analytics', 'Payments integration', 'Engagement metrics', 'Technical roadmap'],
        impact: [
          '3M+ user base served',
          'Continuous product evolution with measurable engagement gains',
          'Tighter alignment between engineering, product, data and business',
        ],
        learnings:
          'At scale, product decisions are data decisions — the roadmap must be anchored on metrics everyone trusts.',
      },
      {
        slug: 'orders-chatbot',
        name: 'Order Chatbot & Commercial Automation',
        tagline: 'Conversational ordering connected to real inventory',
        context:
          'A commercial operation needed a chatbot able to take orders against live catalog, pricing and stock data.',
        challenge:
          'Match free-text customer requests to real SKUs reliably — with messy product names, validation needs and full operational traceability.',
        role: 'Architecture and delivery lead for the conversational ordering flow.',
        solution:
          'Integrated product, pricing and stock bases via APIs over PostgreSQL; combined fuzzy search algorithms with GPT-based interpretation; SKU/EAN validation, error handling and observability across the funnel.',
        stack: ['PostgreSQL', 'APIs', 'Fuzzy search', 'GPT/LLM integration', 'SKU/EAN validation', 'Observability'],
        impact: [
          'Faster, leaner commercial ordering flow',
          'Fewer order errors through SKU/EAN validation',
          'Operational visibility end to end',
        ],
        learnings:
          'LLMs shine when wrapped in deterministic guardrails: search, validation and observability turn a demo into a product.',
      },
      {
        slug: 'ai-document-automation',
        name: 'AI Document Analysis & Distribution at Scale',
        tagline: 'LLM vision with production guardrails',
        context:
          'A commercial operation processed thousands of user-submitted images per day that needed validation, classification and routing to messaging channels.',
        challenge:
          'Sustain throughput and control cost on LLM/OCR analysis while respecting messaging-platform rate limits — with zero tolerance for duplicate sends.',
        role: 'Architecture and delivery lead for the automation pipeline.',
        solution:
          'OpenAI Vision pipeline with a 48-worker analysis pool and large-batch processing; separate 24-worker media pipeline; global and per-chat rate limiting for Telegram distribution; deduplication window; cloud storage for media; admin panel for operations.',
        stack: ['Python/Flask', 'OpenAI Vision', 'Telegram API', 'Supabase', 'Worker pools', 'Rate limiting'],
        impact: [
          'Thousands of images triaged automatically per day',
          'API spend controlled through batching and caching',
          'Stable distribution under burst load, duplicate-free',
        ],
        learnings:
          'LLMs in production are a throughput-and-guardrails problem: the model is 20% of the system, the engineering around it is the other 80%.',
      },
      {
        slug: 'mcp-agentic-tooling',
        name: 'MCP & Agentic Tooling for Engineering Operations',
        tagline: 'Connecting LLMs to real systems, safely',
        context:
          'Daily engineering routines — standups, work-item planning, branching, changelogs, quality checks, PR creation, document and data analysis — consumed senior engineering time across Azure DevOps, GitHub and internal systems.',
        challenge:
          'Give LLM agents real access to production tooling without giving up governance, traceability or quality standards.',
        role: 'Designed and built the agentic tooling and its operating model.',
        solution:
          'MCP-based skills connecting Claude to Azure DevOps and GitHub: automated standup digests, work-item planning with approval gates, branch and changelog conventions, enforced quality gates (lint, type-check, tests, secret scanning, conventional commits) and PR creation with AI self-review. The same pattern extended to OCR and data-analysis pipelines with human approval before any write.',
        stack: ['MCP', 'Claude / LLMs', 'Azure DevOps API', 'GitHub CLI', 'Quality gates', 'Python/TypeScript'],
        impact: [
          'Daily engineering routine automated end to end',
          'Quality gates enforced on every AI-assisted change',
          'One agentic pattern reused across DevOps, OCR and data analysis',
        ],
        learnings:
          'Agents are only as safe as the tools you hand them — MCP turns governance from a policy document into executable code.',
      },
      {
        slug: 'technical-governance',
        name: 'Technical Governance & Roadmap Structuring',
        tagline: 'From ad-hoc delivery to predictable engineering',
        context:
          'A growing organization needed structure: squads, backlog discipline, architecture governance and a roadmap stakeholders could trust.',
        challenge:
          'Bring predictability and quality without burying teams in process.',
        role: 'Technology leader designing the operating model for engineering.',
        solution:
          'Organized squads with clear missions; biweekly cadence for review and prioritization; engineering indicators; Architecture Review Boards and standardized processes from refinement to release.',
        stack: ['Squad design', 'Technical roadmap', 'Engineering metrics', 'ADRs/RFCs', 'Stakeholder management'],
        impact: [
          'Predictable delivery cadence with measurable quality',
          'Stakeholders aligned around a single prioritized roadmap',
          'Architecture decisions documented and auditable',
        ],
        learnings:
          'Governance is what you remove as much as what you add — every ritual must pay for itself in clarity.',
      },
      {
        slug: 'data-bi-analytics',
        name: 'Data, BI & Analytics Integration',
        tagline: 'From transactional data to executive decisions',
        context:
          'Decision-makers needed trustworthy indicators, but data lived scattered across transactional systems.',
        challenge:
          'Integrate data continuously and reliably, with quality guarantees, into analytics that support real decisions.',
        role: 'Technology leader for the data integration and analytics initiative.',
        solution:
          '30 Airflow DAGs orchestrating ingestion from 8+ sources — partner platforms, ERP, marketing and project-management APIs — into PostgreSQL and BigQuery, with CDC where applicable; 8 dbt projects modeling business views; idempotent, conflict-safe loads and pipeline alerting via Telegram.',
        stack: ['Airflow', 'dbt', 'BigQuery', 'CDC', 'PostgreSQL', 'Data governance'],
        impact: [
          '30 production DAGs integrating 8+ data sources',
          '8 dbt projects powering modeled business views',
          'Decision-making anchored on a single source of truth',
          'Data quality monitored, not assumed',
        ],
        learnings:
          'BI fails on trust before it fails on tech — governance and data quality are what make dashboards matter.',
      },
    ],
  },
  resume: {
    title: 'Resume',
    intro:
      'Download the full resume as PDF, or browse the highlights below. English and Portuguese versions available.',
    downloadEn: 'Download PDF (English)',
    downloadPt: 'Download PDF (Português)',
    highlightsTitle: 'Highlights',
    highlights: [
      '20+ years in technology, 10+ leading cross-functional, remote-first teams',
      'Squads of 80+ people · R$26M+ project portfolio',
      'Real-time platform scaled to 1M+ concurrent users at ~57% lower cost',
      'Finance, sports-tech, retail and pharma industries',
      'Go · Python · Java · .NET · Node · Next.js/React · Flutter · AWS/Azure/GCP',
    ],
  },
  contact: {
    title: 'Contact',
    intro:
      "Open to remote technology leadership opportunities. The fastest ways to reach me:",
    emailLabel: 'Email',
    email: 'philip.scheer.ti@gmail.com',
    linkedinLabel: 'LinkedIn',
    locationLabel: 'Location',
    location: 'São Paulo, Brazil (GMT-3) — remote-first',
    availabilityLabel: 'Availability',
    availability: 'Open to remote roles (international preferred); available for conversations in English or Portuguese.',
    note: 'Recruiters: feel free to send the job description directly — I reply to every serious opportunity.',
    form: {
      title: 'Send a message',
      intro: 'Tell me about the role or the problem. I reply within two business days.',
      name: 'Name',
      email: 'Email',
      company: 'Company (optional)',
      topic: 'Topic',
      topics: {
        hiring: 'Remote leadership role',
        consulting: 'Consulting / Scheer Tecnologia',
        other: 'Something else',
      },
      message: 'Message',
      messageHintHiring: 'Role, team size, location/time zone and a link to the job description.',
      messageHintConsulting: 'Your context, the problem (cost, scale, delivery, AI adoption) and your timeline.',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thanks — your message is in. I will get back to you within two business days.',
      error: 'The message could not be sent. Please try again or email me directly:',
    },
    schedule: {
      title: 'Prefer to talk?',
      body: 'Book a 20-minute introductory call at a time that works for you.',
      button: 'Schedule a 20-min call',
    },
  },
  newsletter: {
    title: 'Get the Tech Radar in your inbox',
    body: 'Three times a week: the technology news that matters for engineering leaders, with business impact, risks and my take. No hype, no spam.',
    emailLabel: 'Email address',
    placeholder: 'you@company.com',
    button: 'Subscribe',
    privacy: 'Unsubscribe anytime.',
    rssLabel: 'Prefer RSS? Subscribe to the feed',
  },
  testimonials: {
    title: 'What people I worked with say',
    intro: 'Recommendations from managers, peers and clients, quoted as originally written.',
    sourceLabel: 'View original on LinkedIn',
  },
  footer: {
    tagline: 'I turn ideas into low-cost, high-performance products.',
    rights: 'Philip Scheer. All rights reserved.',
    source: 'Source code on GitHub',
  },
};
