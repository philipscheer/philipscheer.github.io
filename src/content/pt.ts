import type { Dictionary } from './types';

export const pt: Dictionary = {
  locale: 'pt',
  meta: {
    home: {
      title: 'Philip Scheer — Gerente de Engenharia e Tecnologia | Liderança Técnica Remota',
      description:
        'Líder de tecnologia com 20+ anos em arquitetura de software, plataformas em tempo real, otimização de custos cloud e gestão de times de engenharia. Aberto a oportunidades remotas.',
    },
    recruiters: {
      title: 'Para Recrutadores — Philip Scheer | Engineering Manager Remoto',
      description:
        'Resumo executivo, cargos-alvo, resultados mensuráveis e currículo para download. Gerente de Engenharia e Tecnologia aberto a oportunidades remotas (GMT-3).',
    },
    experience: {
      title: 'Experiência — Philip Scheer | Trajetória de Liderança em Engenharia',
      description:
        'Linha do tempo profissional: Scheer Tecnologia, Dexco, Dell Technologies, Restoque e 99 (DiDi). 20+ anos em tecnologia, 10+ liderando times.',
    },
    projects: {
      title: 'Projetos e Cases — Philip Scheer',
      description:
        'Plataformas em tempo real para 1M+ usuários simultâneos, ~57% de redução de custo cloud, FinOps, plataformas de dados e engenharia assistida por IA.',
    },
    resume: {
      title: 'Currículo — Philip Scheer | Gerente de Engenharia e Tecnologia',
      description:
        'Currículo online com download em PDF em português e inglês. Gestão de engenharia, arquitetura de soluções, cloud, dados e IA/ML.',
    },
    contact: {
      title: 'Contato — Philip Scheer | Aberto a Oportunidades Remotas',
      description:
        'Entre em contato com Philip Scheer para oportunidades remotas de liderança em tecnologia: Engineering Manager, Head of Technology, Arquiteto de Soluções.',
    },
    about: {
      title: 'Sobre — Philip Scheer | Trajetória de Liderança em Tecnologia',
      description:
        'História profissional, estilo de liderança e valores. 20+ anos conectando estratégia de tecnologia, arquitetura e engenharia hands-on a resultados de negócio.',
    },
    leadership: {
      title: 'Liderança Técnica — Philip Scheer | Times, Governança e Roadmaps',
      description:
        'Como lidero organizações de engenharia: desenho de squads, roadmaps técnicos, governança, métricas, cultura de engenharia e gestão de stakeholders.',
    },
    articles: {
      title: 'Artigos e Insights — Philip Scheer',
      description:
        'Artigos técnicos e executivos sobre arquitetura de software, engenharia assistida por IA, FinOps, liderança de engenharia e governança de tecnologia.',
    },
    playbook: {
      title: 'Engineering Playbook — Philip Scheer | Templates e Checklists',
      description:
        'Templates práticos de engenharia: design.md, ADR, RFC técnico, checklist de custos cloud e checklist de rollout/rollback. Baixe e adapte livremente.',
    },
    play: {
      title: 'Career Quest — Jogue os 20 anos de jornada do Philip Scheer em tecnologia',
      description:
        'Um currículo jogável: percorra 20+ anos de liderança em tecnologia, desbloqueie habilidades de desenvolvimento, gestão e negócio e vença chefes reais — do primeiro Hello World a 1M+ de usuários simultâneos.',
    },
    speaking: {
      title: 'Palestras e Press Kit — Philip Scheer',
      description:
        'Bios, temas de palestra e informações para organizadores de eventos, podcasts e imprensa: custo de cloud via arquitetura, agentic coding com governança e plataformas em tempo real com 1M+ usuários.',
    },
  },
  nav: {
    home: 'Início',
    recruiters: 'Para Recrutadores',
    experience: 'Experiência',
    projects: 'Cases',
    resume: 'Currículo',
    contact: 'Contato',
    about: 'Sobre',
    leadership: 'Liderança',
    articles: 'Artigos',
    playbook: 'Playbook',
    play: 'Career Quest',
    speaking: 'Palestras',
  },
  speaking: {
    title: 'Palestras e Press Kit',
    intro:
      'Para organizadores de eventos, podcasts e imprensa: bios prontas, os temas sobre os quais falo e as informações que você pode precisar. Fique à vontade para copiar.',
    biosTitle: 'Bios',
    bios: [
      {
        label: 'Uma linha',
        text: 'Philip Scheer é Gerente de Engenharia e Tecnologia e Arquiteto de Soluções, e transforma ideias em produtos de baixo custo e alta performance.',
      },
      {
        label: 'Curta (≈50 palavras)',
        text: 'Philip Scheer é Gerente de Engenharia e Tecnologia e Arquiteto de Soluções, com mais de 20 anos em tecnologia e mais de 10 liderando times remote-first. Arquitetou uma plataforma esportiva em tempo real que escalou para mais de 1 milhão de usuários simultâneos com custo operacional ~57% menor, e ajuda empresas a levar FinOps e engenharia assistida por IA para o dia a dia.',
      },
      {
        label: 'Longa (≈110 palavras)',
        text: 'Philip Scheer é Gerente de Engenharia e Tecnologia e Arquiteto de Soluções, baseado em São Paulo. Em mais de 20 anos de tecnologia, liderou squads de mais de 80 pessoas e um portfólio de R$26M+ em projetos nos setores financeiro, sports-tech, varejo e farmacêutico. Sua trajetória inclui arquitetura de pagamentos na 99 (empresa DiDi) entre Brasil, EUA e China, o design system corporativo da Dell Technologies, a gestão sênior de tecnologia na Dexco e a fundação da Scheer Tecnologia. Hoje lidera engenharia e arquitetura de uma plataforma em tempo real com mais de um milhão de usuários simultâneos, escalada 10x com custo ~57% menor. Escreve sobre arquitetura, FinOps e agentic coding com governança.',
      },
    ],
    topicsTitle: 'Temas de palestra',
    topics: [
      {
        title: 'Arquitetura é sua melhor ferramenta de FinOps',
        body: 'Por que o right-sizing tem teto e como decisões de arquitetura escalaram uma plataforma em tempo real 10x cortando ~57% do custo operacional.',
        link: 'finops-architecture',
      },
      {
        title: 'Agentic coding com governança',
        body: 'Como levar Claude Code e agentes baseados em MCP para fluxos de produção com arquivos de contexto, aprovações e quality gates — produtividade sem perder o controle.',
        link: 'claude-code-agentic-coding',
      },
      {
        title: 'Tempo real com 1M+ usuários simultâneos',
        body: 'A arquitetura de uma plataforma de dados esportivos ao vivo: ingestão gRPC/Protobuf, Redis pub/sub e fan-out WebSocket em Go com P99 abaixo de 300 ms.',
      },
    ],
    formatsTitle: 'Formatos',
    formats: [
      'Palestras e keynotes em conferências (30–45 min)',
      'Painéis e podcasts',
      'Workshops internos para lideranças de engenharia',
      'Em português ou inglês, remoto ou presencial',
    ],
    factsTitle: 'Dados rápidos',
    facts: [
      { label: 'Nome', value: 'Philip Scheer' },
      { label: 'Cargo', value: 'Gerente de Engenharia e Tecnologia · Arquiteto de Soluções' },
      { label: 'Base', value: 'São Paulo, Brasil (GMT-3)' },
      { label: 'Idiomas', value: 'Português, inglês, alemão (intermediário)' },
      { label: 'Site', value: 'philipscheer.github.io' },
    ],
    cta: 'Convidar para palestrar',
    readRelated: 'Ler o artigo relacionado',
  },
  about: {
    title: 'Sobre',
    intro: 'Liderança em tecnologia construída da base — do código ao board.',
    story: [
      'Comecei em tecnologia há mais de 20 anos, escrevendo código e integrando sistemas — e nunca perdi essa base hands-on. Ao longo dos anos passei por engenharia de software, arquitetura de pagamentos na 99 (uma empresa DiDi) entre Brasil, EUA e China, design systems na Dell Technologies, gestão de inovação no varejo, gerência sênior de tecnologia na Dexco e a fundação da minha própria consultoria, entregando times dedicados e arquitetura de soluções para clientes corporativos.',
      'Esse caminho consolidou uma convicção: tecnologia só importa quando move uma métrica de negócio. As arquiteturas das quais mais me orgulho não são os diagramas mais elegantes — são as que cortaram o custo de operação pela metade enquanto escalavam dez vezes, ou que transformaram uma entrega caótica em um roadmap confiável para os stakeholders.',
      'Hoje lidero engenharia e arquitetura de plataformas em tempo real que atendem mais de um milhão de usuários simultâneos, enquanto ajudo empresas a levar governança, disciplina FinOps e engenharia assistida por IA para a prática diária.',
    ],
    positioningTitle: 'Posicionamento executivo',
    positioning:
      'Transformo ideias em produtos de baixo custo e alta performance. Atuo na interseção entre estratégia e execução: fluente em negócio o suficiente para sentar com o board, e hands-on o suficiente para revisar um ADR ou um pull request.',
    leadershipStyleTitle: 'Estilo de liderança',
    leadershipStyle:
      'Contexto acima de controle. Monto squads com missões claras, dou aos engenheiros ownership dos resultados e mantenho as decisões transparentes via ADRs, RFCs e roadmaps abertos. Sou exigente com clareza e medição, e generoso com autonomia. Remote-first por convicção, não por conveniência — lidero times distribuídos entre EUA, China, Europa e Brasil desde 2017.',
    valuesTitle: 'Valores profissionais',
    values: [
      {
        title: 'Resultados acima de rituais',
        body: 'Processo existe para servir a entrega. Toda cerimônia, documento ou gate precisa se pagar em clareza ou qualidade — senão, sai.',
      },
      {
        title: 'Verdade pelos dados',
        body: 'Decisões ancoradas em métricas em que todos confiam. Indicadores de engenharia, analytics de produto e visibilidade de custos são inegociáveis.',
      },
      {
        title: 'Enxuto por design',
        body: 'A infraestrutura mais barata é a que a sua arquitetura deixou de precisar. Eficiência é valor de engenharia, não um detalhe do financeiro.',
      },
      {
        title: 'Pessoas fazem produtos crescer',
        body: 'Entrega sustentável vem de engenheiros que entendem o porquê, são donos do como e veem o próprio crescimento conectado ao sucesso do produto.',
      },
    ],
    visionTitle: 'Visão de tecnologia e negócio',
    vision:
      'A próxima década pertence às organizações que tratam IA como disciplina de engenharia — com governança, validação e produtividade mensurável — e não como novidade. Meu foco é ajudar empresas a adotar desenvolvimento assistido por IA, arquitetura moderna e FinOps como um único modelo operacional, em que toda decisão técnica tem consequência visível para o negócio.',
    languagesTitle: 'Idiomas',
    languages: 'Inglês (profissional completo) · Português (nativo) · Alemão (intermediário)',
  },
  leadership: {
    title: 'Liderança Técnica',
    intro:
      'Como estruturo e lidero organizações de engenharia — o modelo operacional por trás dos resultados.',
    sections: [
      {
        title: 'Desenho de times e squads',
        body: 'Squads organizados por missão, não por tecnologia: cada time é dono de uma fatia de resultado do produto, com interfaces claras com o restante. Já liderei de 3 times (27 pessoas) a squads multidisciplinares de 80+, sempre equilibrando autonomia com alinhamento. O staffing segue a arquitetura — a lei de Conway é ferramenta, não armadilha.',
      },
      {
        title: 'Roadmap técnico',
        body: 'Um único roadmap priorizado conectando objetivos de negócio à capacidade de engenharia, revisado quinzenalmente com os stakeholders. Dívida técnica, trabalho de plataforma e features competem de forma transparente no mesmo backlog — o que força conversas honestas sobre trade-offs em vez de erosão invisível.',
      },
      {
        title: 'Governança de arquitetura',
        body: 'Architecture Review Boards com efeito prático e sem burocracia: decisões documentadas em ADRs, mudanças relevantes propostas via RFC, templates de solução reutilizáveis que reduzem tempo de entrega entre times. Na Crefisa, esse modelo reduziu tempo de entrega e custo de infraestrutura nos squads de serviços financeiros.',
      },
      {
        title: 'Métricas de engenharia',
        body: 'Cadência de entrega, lead time, tendência de incidentes, custo por workload e indicadores de qualidade — visíveis para o time e para o negócio. Métricas existem para gerar conversas, não rankings. O que é medido com honestidade melhora de forma sustentável.',
      },
      {
        title: 'Cultura de engenharia',
        body: 'Ownership, comunicação escrita e aprendizado sem culpados. Documentação como entregável de primeira classe: design.md antes de construir, ADR ao decidir, postmortem ao falhar. Desenvolvimento assistido por IA com revisão humana e quality gates — produtividade com governança.',
      },
      {
        title: 'Gestão de stakeholders',
        body: 'Traduzir entre engenharia e negócio é o núcleo do trabalho. Executivos recebem risco, custo e prazo na língua deles; engenheiros recebem contexto e prioridades estáveis na deles. Notícia ruim viaja rápido — e acompanhada de opções.',
      },
    ],
    closing:
      'O resultado desse modelo operacional: entrega previsível, decisões auditáveis, custos sob controle e times que crescem com o produto. Os cases mostram isso aplicado a plataformas reais.',
  },
  articles: {
    title: 'Artigos e Insights',
    intro:
      'Escrita técnica e executiva sobre arquitetura, engenharia assistida por IA, FinOps e liderança de engenharia.',
    readArticle: 'Ler artigo',
    backToArticles: '← Todos os artigos',
    radarRepoNote: 'O Tech Radar e todo este site são open source: Next.js com export estático, artigos em Markdown, hospedado de graça no GitHub Pages.',
    radarRepoLink: 'Veja o código no GitHub ★',
    publishedLabel: 'Publicado em',
    minuteRead: 'min de leitura',
    empty: 'Novos artigos em breve.',
    essaysTitle: 'Ensaios e aprofundamentos',
    essaysIntro: 'Textos longos sobre arquitetura, FinOps e engenharia assistida por IA, a partir de plataformas reais.',
    essentialLabel: 'Essencial',
    radarTitle: 'Tech Radar',
    radarIntro: 'Curadoria de notícias de tecnologia para líderes de engenharia, três vezes por semana: o que aconteceu, o impacto no negócio e minha leitura.',
    showAllEditions: 'Ver todas as {count} edições',
  },
  playbook: {
    title: 'Engineering Playbook',
    intro:
      'Templates e checklists práticos que uso para trazer governança e clareza ao trabalho de engenharia. Baixe, adapte e use no seu time — sem necessidade de atribuição.',
    templatesTitle: 'Templates',
    downloadLabel: 'Baixar template',
    templates: [
      {
        name: 'design.md',
        description:
          'Template de documento de design: contexto, escopo, requisitos, arquitetura proposta, decisões, riscos, estratégia de testes, planos de rollout e rollback. A ferramenta mais eficaz para alinhar humanos — e assistentes de IA — antes de escrever código.',
        file: '/playbook/design-md-template.md',
      },
      {
        name: 'ADR — Architecture Decision Record',
        description:
          'Registro leve de uma decisão de arquitetura: contexto, opções consideradas, decisão e consequências. Torna o "porquê" auditável muito depois de todos esquecerem a reunião.',
        file: '/playbook/adr-template.md',
      },
      {
        name: 'RFC técnico',
        description:
          'Template de proposta para mudanças relevantes: problema, proposta, alternativas, análise de impacto, considerações de segurança e operação, questões em aberto. Feito para decisão assíncrona e por escrito.',
        file: '/playbook/rfc-template.md',
      },
      {
        name: 'PRD — Product Requirements',
        description:
          'Template de gestão de produto: evidência do problema, métricas de sucesso, jobs to be done, requisitos com critérios de aceite, planos de lançamento e medição. Alinha produto, engenharia e design antes de qualquer construção.',
        file: '/playbook/prd-template.md',
      },
      {
        name: 'Fluxo de Criação de Produtos Digitais',
        description:
          'Fluxo com gates da ideia à operação: enquadramento da oportunidade, discovery, definição, build, lançamento e operação — cada estágio com uma decisão clara de gate (perseverar, pivotar ou parar). O rigor escala com o tamanho da aposta.',
        file: '/playbook/product-creation-flow.md',
      },
      {
        name: 'ARB — Playbook de Architecture Review Board',
        description:
          'Modelo operacional de um ARB que serve aos times em vez de bloqueá-los: escopo, composição, pré-leitura de 48h, formato de revisão de 45 minutos, regras de decisão com SLA, ADRs como artefato e os anti-padrões a recusar.',
        file: '/playbook/arb-playbook.md',
      },
    ],
    checklistsTitle: 'Checklists',
    checklists: [
      {
        title: 'Custos cloud (FinOps)',
        items: [
          'Visibilidade de custo por workload/serviço — não só por conta',
          'Revisão de right-sizing: utilização de CPU/memória vs. alocação',
          'Políticas de ciclo de vida de storage e varredura de recursos órfãos',
          'Cobertura de capacidade reservada / savings plans para workloads estáveis',
          'Revisão de arquitetura: um redesenho pode eliminar o custo por completo?',
          'Alertas de regressão de custo integrados à rotina do time',
        ],
      },
      {
        title: 'Rollout e rollback',
        items: [
          'Feature flag ou caminho de rollout em estágios definido',
          'Migrações de banco compatíveis com a versão anterior',
          'Procedimento de rollback testado — não apenas documentado',
          'Observabilidade: dashboards e alertas do novo caminho antes do tráfego',
          'Métricas de sucesso e limiares de abortar acordados antes do deploy',
          'Plano de comunicação: quem é avisado, quando e por qual canal',
        ],
      },
      {
        title: 'Mínimo de observabilidade',
        items: [
          'Golden signals (latência, tráfego, erros, saturação) por serviço',
          'Logs estruturados com correlation IDs de ponta a ponta',
          'Alertas ligados a impacto no usuário, não a thresholds crus',
          'Dashboards revisados em simulados de incidente, não criados durante incidentes',
          'P99 — não médias — como a conversa de latência',
        ],
      },
      {
        title: 'Segurança em ambiente financeiro',
        items: [
          'Segregação de funções: ninguém sozinho faz deploy e aprova mudanças que movem dinheiro',
          'Toda mutação financeira atrás de state machine explícita com trilha de auditoria',
          'PII mascarado em repouso e em logs; acesso por privilégio mínimo com revisão periódica',
          'Segredos em vault, com rotação; nenhuma credencial em código, config ou logs de CI',
          'Chaves de idempotência em toda operação de pagamento — retries precisam ser seguros',
          'Jobs de reconciliação comparando ledger interno vs. extratos dos provedores',
          'Pen test e scanning de dependências/segredos no CI, não como ritual anual',
          'Playbook de incidente com impacto financeiro: congelar, avaliar, comunicar, reconciliar',
        ],
      },
    ],
  },
  home: {
    availability: 'Aberto a oportunidades remotas · São Paulo, Brasil (GMT-3)',
    headline: 'Transformo ideias em produtos de baixo custo e alta performance.',
    subheadline:
      'Gerente de Engenharia e Tecnologia e Arquiteto de Soluções. Ajudo empresas a escalar plataformas em tempo real, reduzir custos de cloud e conectar a estratégia de engenharia a resultados de negócio.',
    pitch:
      'Em 20+ anos de tecnologia — 10+ liderando times multidisciplinares e remotos — conecto estratégia, arquitetura e engenharia hands-on para entregar software que escala sem escalar o custo. Liderei squads de 80+ pessoas e um portfólio de R$26M+ em projetos de tecnologia em finanças, sports-tech, varejo e farmacêutico.',
    targetRolesLabel: 'Cargos-alvo',
    targetRoles: [
      'Engineering Manager',
      'Head of Engineering',
      'Head of Technology',
      'Gerente de Tecnologia',
      'Arquiteto de Soluções',
      'Technical Product Manager',
    ],
    credentialsLabel: 'Experiência em',
    credentials: ['99 (empresa DiDi)', 'Dell Technologies', 'Dexco', 'Accenture / Avanade', 'Restoque'],
    metrics: [
      { value: '1M+', label: 'usuários simultâneos em plataforma real-time, escalada 10x' },
      { value: '-57%', label: 'custo de operação após redesenho de arquitetura' },
      { value: '80+', label: 'pessoas lideradas em squads multidisciplinares' },
      { value: 'R$26M+', label: 'em portfólio de projetos de tecnologia entregues' },
    ],
    ctas: {
      resume: 'Ver Currículo',
      contact: 'Fale Comigo',
      schedule: 'Agendar conversa de 20 min',
      linkedin: 'Conectar no LinkedIn',
      cases: 'Explorar Cases',
    },
    technical: {
      title: 'Liderança Técnica na Prática',
      intro:
        'Profundidade onde importa, clareza onde conta. Estas são as áreas em que entrego como líder de tecnologia — sempre conectando decisões técnicas a resultados de negócio.',
      areas: [
        {
          title: 'Arquitetura de Software',
          body: 'Sistemas em tempo real (WebSockets, gRPC/Protobuf, pub/sub), arquitetura orientada a eventos (Kafka, IBM MQ), microsserviços e padrões API/BFF. Architecture Review Boards, ADRs e templates de solução reutilizáveis que reduzem tempo de entrega entre times.',
        },
        {
          title: 'Otimização de Custos Cloud & FinOps',
          body: 'Redesenhos de arquitetura que escalam o tráfego 10x cortando o custo de operação pela metade. Práticas de FinOps, revisão de workloads, observabilidade e previsibilidade de gastos em AWS, Azure e GCP.',
        },
        {
          title: 'Gestão de Times de Engenharia',
          body: 'Squads de 80+ pessoas entre produto, engenharia, dados e design. Roadmaps, cadência de entrega, gestão de stakeholders e cultura de engenharia baseada em ownership e resultados mensuráveis.',
        },
        {
          title: 'Plataformas de Dados & Analytics',
          body: 'Pipelines com Airflow e dbt, BigQuery, Redshift, integração via CDC e analytics de apoio à decisão. Governança de dados e métricas de produto que transformam dados brutos em decisões executivas.',
        },
        {
          title: 'IA Aplicada à Engenharia',
          body: 'IA generativa para automação de processos, chatbots com NLP em produção e fluxos de desenvolvimento assistido por IA — com validação, governança e revisão humana desde o início.',
        },
        {
          title: 'DevOps, SRE & Observabilidade',
          body: 'Governança de CI/CD, Docker, Prometheus, clients HTTP resilientes, estratégias de cache e migrações sem downtime. Confiabilidade como feature, não como detalhe.',
        },
      ],
    },
    recruiterCta: {
      title: 'Procurando um líder de tecnologia remoto?',
      body: 'Vamos conversar sobre como posso ajudar sua organização de engenharia a escalar — com arquitetura mais enxuta, entrega previsível e menor custo de operação.',
      button: 'Entrar em contato',
    },
    paths: {
      title: 'Duas formas de trabalharmos juntos',
      intro: 'Contratando um líder de tecnologia ou precisando de apoio sênior em um problema específico? Escolha o caminho que faz sentido.',
      hiring: {
        eyebrow: 'Para recrutadores e gestores',
        title: 'Posição de liderança remota em tempo integral',
        body: 'Engineering Manager, Head of Engineering ou Head of Technology para um time remote-first — preferência por empresas internacionais.',
        bullets: [
          'GMT-3, com sobreposição diária com EUA e Europa',
          'Inglês fluente, português nativo, alemão intermediário',
          'Liderando times distribuídos desde 2017 entre EUA, China e Brasil',
        ],
        primary: 'Agendar conversa de 20 min',
        secondary: 'Baixar currículo',
      },
      consulting: {
        eyebrow: 'Para empresas · Scheer Tecnologia',
        title: 'Consultoria e times dedicados',
        body: 'Projetos pontuais pela minha consultoria quando você precisa de arquitetura e liderança de engenharia sênior sem uma contratação em tempo integral.',
        bullets: [
          'Diagnóstico de arquitetura e custos de cloud (FinOps)',
          'Arquitetura de soluções e times de engenharia dedicados',
          'Adoção de engenharia assistida por IA com governança e quality gates',
        ],
        primary: 'Solicitar diagnóstico',
        secondary: 'Ver cases',
      },
    },
  },
  recruiters: {
    title: 'Para Recrutadores',
    intro: 'Tudo o que você precisa para avaliar o fit, em uma página.',
    summary:
      'Gerente de Engenharia e Tecnologia e Arquiteto de Soluções com 20+ anos em tecnologia, 10+ liderando times multidisciplinares e remotos em finanças, sports-tech, varejo e farmacêutico. Atuação hands-on da estratégia e arquitetura à entrega: sistemas em tempo real, microsserviços, design systems e IA/ML. Inglês fluente, português nativo e alemão intermediário.',
    rolesTitle: 'Cargos-alvo',
    roles: [
      'Engineering Manager / Software Engineering Manager',
      'Head of Engineering / Head of Technology / Gerente de Tecnologia',
      'Arquiteto de Soluções / Software Architecture Manager',
      'Technical Product Manager',
    ],
    workModelTitle: 'Modelo de trabalho',
    workModel:
      'Remote-first (preferência por 100% remoto). Base em São Paulo, Brasil (GMT-3) — sobreposição conveniente com fusos dos EUA e Europa. Experiência de trabalho remoto com times nos EUA, China e Brasil.',
    competenciesTitle: 'Principais competências',
    competencies: [
      'Gestão de engenharia e roadmaps técnicos',
      'Arquitetura de soluções: real-time, event-driven, microsserviços, API/BFF',
      'Cloud (AWS, Azure, GCP), FinOps e otimização de custos',
      'Plataformas de dados: Airflow, dbt, BigQuery, Redshift, CDC',
      'IA/ML: IA generativa, NLP, engenharia assistida por IA',
      'Stacks poliglotas: Go, Python, Java, .NET, Node, Next.js/React, Flutter',
    ],
    resultsTitle: 'Resultados mensuráveis',
    results: [
      'Escalei uma plataforma de dados esportivos em tempo real 10x — de 100K para 1M+ usuários simultâneos com P99 < 300ms — com ~57% menos custo de operação.',
      'Defini templates de arquitetura reutilizáveis que reduziram tempo de entrega e custo de infraestrutura em times de serviços financeiros.',
      '50% de redução no tempo de query de banco na Dexco, reduzindo custo de processamento.',
      'Liderei squads de 80+ pessoas e um portfólio de R$26M+ em projetos de tecnologia.',
      'Construí e governei um design system corporativo na Dell Technologies, 100% remoto entre EUA e Brasil.',
    ],
    leadershipTitle: 'Experiência de liderança',
    leadership:
      'Liderei até 3 departamentos simultâneos (Produto, Inovação, UX Labs) e 18 projetos em paralelo. Experiência com Architecture Review Boards, stakeholders executivos, times distribuídos e governança de entrega do discovery à produção.',
    downloadCta: 'Baixar currículo (PDF)',
    contactCta: 'Contato para oportunidades remotas',
    scheduleCta: 'Agendar conversa de 20 min',
  },
  experience: {
    title: 'Experiência',
    intro: '20+ anos em tecnologia, 10+ liderando times — do código ao board.',
    items: [
      {
        company: 'Scheer Tecnologia (consultoria própria)',
        role: 'Fundador · Arquiteto de Soluções e Gerente de Engenharia',
        period: 'mar 2024 – atual',
        location: 'São Paulo, Brasil (Remoto)',
        bullets: [
          'R10 — plataforma de dados esportivos em tempo real (via Grupo OTG, ago 2025 – atual): lidero engenharia e arquitetura de web, mobile e serviços ao vivo. Arquitetei o backbone real-time (hub Python/FastAPI, dataloader gRPC/Protobuf, Redis pub/sub, fan-out WebSocket em Go), escalado 10x — de 100K para 1M+ usuários simultâneos com P99 < 300ms — e ~57% menos custo de operação.',
          'Crefisa — serviços financeiros (via Avanade · Accenture, dez 2024 – ago 2025): defini templates reutilizáveis de arquitetura (APIs, BFF, EDA, .NET, Python, pipelines de dados); desenhei componentes core (Kafka/IBM MQ, cache Redis, autenticação JWT); conduzi Architecture Review Boards e governança de DevOps/CI-CD.',
          'EMS — farmacêutico (via Levva, mar 2024 – dez 2024): liderei integração de ERP ponta a ponta e arquitetura modular; automatizei processos com IA generativa; construí chatbot com NLP (Python, FastAPI, TensorFlow) no Microsoft Teams; dirigi migração de dados sem downtime.',
        ],
      },
      {
        company: 'Dexco (Duratex)',
        role: 'Gerente Sênior de Tecnologia',
        period: 'jan 2022 – jan 2024',
        location: 'São Paulo, Brasil',
        bullets: [
          'Liderei a estratégia de tecnologia digital; 50% de redução no tempo de query de banco, reduzindo custo de processamento.',
          'Responsável pela entrega ponta a ponta de sistemas digitais e infraestrutura de TI; construí chatbot de IA para Vendas/RH (Python, NLP) no Microsoft Teams.',
        ],
      },
      {
        company: 'Dell Technologies',
        role: 'Design System Manager (Remoto)',
        period: 'jun 2020 – jan 2022',
        location: 'EUA e Brasil',
        bullets: [
          'Construí e governei um design system corporativo (padrões, documentação, ferramentas) para UX consistente; defini visão e roadmap a partir de tendências de mercado.',
          'Estabeleci entrega incremental e ágil de componentes — mais reuso, menor custo de construção — trabalhando 100% remoto entre times dos EUA e Brasil.',
        ],
      },
      {
        company: 'Restoque S/A',
        role: 'Gerente de Tecnologia e Inovação',
        period: 'abr 2019 – mai 2020',
        location: 'São Paulo, Brasil',
        bullets: [
          'Liderei 3 times (Produto, Inovação, UX Labs; 27 pessoas); defini visão de produto e roadmaps a partir de pesquisa de mercado e de clientes.',
          'Conduzi Design Sprints e o redesign de app em Flutter; implementei CI/CD (Rancher, Azure, GCP) e um SaaS para entrega de apps de alta demanda.',
        ],
      },
      {
        company: '99 (uma empresa DiDi)',
        role: 'Principal Software Engineer, Payments & Systems Architecture',
        period: 'ago 2017 – abr 2019',
        location: 'Brasil, EUA e China (Remoto)',
        bullets: [
          'Autor da Global Application Architecture; construí integrações de ERP SAP B1 em mercados globais.',
          'Supervisionei 18 projetos simultâneos com profundo compliance fiscal brasileiro. Tech: PL/SQL, Python, Java, SAP HANA.',
        ],
      },
    ],
    educationTitle: 'Formação',
    education: 'Bacharelado em Ciência da Computação — FAENAC, São Paulo',
    certificationsTitle: 'Certificações',
    certifications:
      '18+ certificações, incluindo: Introduction to Generative AI (Google, 2024) · Product Analytics & Product Strategy (Product School, 2024) · Databricks ETL/MLflow/Delta Lake (2020) · Scrum Fundamentals · Six Sigma Green Belt · Hello Design Thinking (IDEO)',
    languagesTitle: 'Idiomas',
    languages: 'Inglês (profissional completo) · Português (nativo) · Alemão (intermediário)',
  },
  projects: {
    title: 'Projetos e Cases',
    intro:
      'Projetos selecionados que mostram como conecto decisões de arquitetura a resultados de negócio.',
    labels: {
      context: 'Contexto',
      challenge: 'Desafio',
      role: 'Meu papel',
      solution: 'Solução',
      stack: 'Stack e práticas',
      impact: 'Impacto',
      learnings: 'Aprendizados',
    },
    cases: [
      {
        slug: 'real-time-platform',
        name: 'Plataforma de Dados Esportivos em Tempo Real',
        tagline: '10x de escala, metade do custo',
        context:
          'Uma plataforma de dados esportivos em tempo real (web, mobile e serviços ao vivo) precisava crescer de 100K para mais de 1M de usuários simultâneos sem explodir o gasto de infraestrutura.',
        challenge:
          'Sustentar latência P99 abaixo de 300ms com crescimento de 10x no tráfego, mantendo o custo de operação viável para o negócio.',
        role: 'Líder de Engenharia e Arquitetura — responsável pelo roadmap técnico, arquitetura e entrega entre squads.',
        solution:
          'Arquitetei o backbone em tempo real: hub Python/FastAPI, dataloader gRPC/Protobuf, Redis pub/sub e serviços de fan-out WebSocket e push em Go. Padronizei um stack poliglota de microsserviços com design system alinhado ao Figma para web (Next.js/React) e mobile (Flutter).',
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
          'Escala 10x: 100K → 1M+ usuários simultâneos',
          'Latência P99 < 300ms sustentada',
          '~57% menos custo de operação (≈2,3x mais barato)',
        ],
        learnings:
          'Arquitetura é a ferramenta de FinOps mais poderosa: a infraestrutura mais barata é a que o seu design deixou de precisar.',
      },
      {
        slug: 'push-notifications-scale',
        name: 'Plataforma de Push Notifications para 500K+ Usuários',
        tagline: 'Engenharia de resiliência em escala de fan-out',
        context:
          'Uma plataforma esportiva precisava entregar push notifications de eventos ao vivo para centenas de milhares de dispositivos em segundos — com picos a cada gol.',
        challenge:
          'Suportar rajadas de milhares de eventos por segundo, sinais duplicados na origem e throttling de terceiros (SNS/FCM/APNs) sem notificações perdidas ou duplicadas.',
        role: 'Líder de arquitetura e engenharia do backend de notificações.',
        solution:
          'Serviço Go/gRPC com pool de 100 workers; deduplicação distribuída com scripts Lua no Redis; circuit breaker na integração SNS; rate limiting adaptativo com backoff automático; publicação em lote (10 mensagens por chamada de API); métricas Prometheus de ponta a ponta e graceful shutdown para deploys seguros.',
        stack: ['Go', 'gRPC/Protobuf', 'Redis cluster', 'PostgreSQL (pgx)', 'AWS SNS → FCM/APNs', 'Prometheus', 'Docker/ECS'],
        impact: [
          'Projetado e validado para 500K+ usuários simultâneos',
          '5.000+ eventos/segundo processados por instância',
          '10x menos chamadas à API SNS com publicação em lote',
          'Entrega sem duplicatas sob carga de rajada',
        ],
        learnings:
          'Em escala de fan-out, padrões de resiliência — deduplicação, circuit breaking, backoff adaptativo — não são extras. São o produto.',
      },
      {
        slug: 'dell-design-system',
        name: 'Dell Design System em Escala Enterprise',
        tagline: '800+ times, 12 empresas, 2.000+ produtos',
        context:
          'A Dell Technologies precisava de consistência de UX e eficiência de desenvolvimento em um dos maiores portfólios de produto da tecnologia — abrangendo múltiplas unidades de negócio, marcas e operações de e-commerce.',
        challenge:
          'Construir e governar um único design system servindo centenas de times sem virar gargalo: componentes, padrões, documentação, ferramentas e — o mais difícil — adoção em escala enterprise.',
        role: 'Design System Manager (2020–2022) — visão, roadmap, governança e entrega, 100% remoto entre times dos EUA e do Brasil.',
        solution:
          'Construí e governei o Dell Design System (delldesignsystem.com): padrões de componentes, design tokens, documentação e ferramentas, com entrega ágil incremental e um modelo de contribuição que permitia aos times de produto estender o sistema em vez de bifurcá-lo.',
        stack: ['Design systems', 'Design tokens', 'Bibliotecas de componentes', 'Ferramentas de documentação', 'Governança', 'Entrega ágil'],
        impact: [
          '800+ times em 12 empresas usando o DDS como framework principal',
          '2.000+ produtos construídos sobre o sistema',
          'Maior confiabilidade do e-commerce com componentes consistentes e testados',
          'Menor custo de desenvolvimento com reuso em escala',
        ],
        learnings:
          'Um design system em escala enterprise é um produto com clientes — adoção se conquista com confiabilidade e experiência do desenvolvedor, não por decreto.',
      },
      {
        slug: 'cloud-cost-finops',
        name: 'Otimização de Custos Cloud & Governança FinOps',
        tagline: 'Previsibilidade de gastos como disciplina de engenharia',
        context:
          'Uma operação de tecnologia precisava reduzir gastos de cloud, melhorar a previsibilidade e trazer governança a um ambiente AWS que cresceu organicamente.',
        challenge:
          'Cortar custo sem prejudicar confiabilidade nem velocidade de entrega — e tornar o gasto visível e previsível para o negócio.',
        role: 'Líder de tecnologia conduzindo práticas de FinOps, revisão de arquitetura e governança cloud.',
        solution:
          'Revisão workload a workload, right-sizing e ajustes de arquitetura; observabilidade e monitoramento de custos; rituais de FinOps conectando decisões de engenharia a resultados financeiros.',
        stack: ['AWS', 'FinOps', 'Observabilidade', 'Revisão de arquitetura cloud', 'Monitoramento'],
        impact: [
          '~30% de redução nos custos AWS',
          'Plano adicional de 20% de otimização mapeado',
          'Melhor governança, observabilidade e previsibilidade de gastos',
        ],
        learnings:
          'Otimização de custos é contínua, não um projeto pontual. Visibilidade vem primeiro; a economia vem em seguida.',
      },
      {
        slug: 'mobile-product-engineering',
        name: 'App Mobile Multiplataforma em Maturidade de Produção',
        tagline: 'Um codebase, duas plataformas, 700+ builds publicados',
        context:
          'Um produto esportivo precisava de apps iOS e Android com dados ao vivo em tempo real, pagamentos e conteúdo rico — evoluindo semanalmente sem dobrar o time.',
        challenge:
          'Atualizações em tempo real sobre redes móveis instáveis, compras in-app em conformidade com as duas lojas e arquitetura modular para manter saudável um codebase em crescimento acelerado.',
        role: 'Liderança de engenharia da plataforma mobile e sua arquitetura.',
        solution:
          'App Flutter estruturado em 10+ packages internos (autenticação, push, deep links, core, preferências); padrão BLoC para estado; Protobuf sobre WebSockets para dados ao vivo; Firebase para analytics, crash reporting e auth; builds multi-flavor por ambiente; conventional commits e git hooks garantindo disciplina de release.',
        stack: ['Flutter/Dart', 'BLoC', 'Protobuf/WebSockets', 'gRPC', 'Firebase', 'Compras in-app', 'CI/CD'],
        impact: [
          'Um único codebase servindo iOS e Android',
          '700+ builds publicados — cadência semanal de release sustentada',
          'Dados de partidas ao vivo dentro do app',
          'Packages modulares permitindo frentes paralelas de trabalho',
        ],
        learnings:
          'Problemas de escala em mobile são organizacionais antes de técnicos: fronteiras modulares e disciplina de release são o que torna o ship semanal sustentável.',
      },
      {
        slug: 'affiliate-financial-platform',
        name: 'Plataforma de Afiliados com Governança Financeira',
        tagline: 'Fluxos de dinheiro exigem engenharia auditável',
        context:
          'Uma rede de afiliados precisava de uma plataforma para gerenciar parceiros, comissões, analytics de campanhas e ciclos de pagamento — onde cada centavo precisa ser rastreável.',
        challenge:
          'Correção financeira sob concorrência, detecção de abuso, conformidade com a LGPD e auditabilidade completa — sem desacelerar a entrega de produto.',
        role: 'Liderança de arquitetura e entrega da plataforma.',
        solution:
          'Monorepo NestJS + React sobre Prisma/PostgreSQL; ciclos de pagamento modelados como state machine explícita; processamento assíncrono com filas Redis/Bull; sync para BigQuery para analytics; trilha de auditoria com contexto de requisição; mascaramento de PII, RBAC e API gateway para parceiros; integração Stripe para pagamentos.',
        stack: ['NestJS', 'React', 'TypeScript', 'Prisma/PostgreSQL', 'BigQuery', 'Redis/Bull', 'Stripe', 'Jest/Vitest/Playwright'],
        impact: [
          'Fluxos financeiros auditáveis de ponta a ponta com estados explícitos de ciclo de pagamento',
          'Detecção de abuso de CPA com ajustes automatizados',
          'LGPD by design (mascaramento de PII, consentimento, retenção)',
          'Analytics desacoplado no BigQuery sem tocar a carga transacional',
        ],
        learnings:
          'Em sistemas financeiros, a state machine é a especificação — se um estado de dinheiro não está explícito no código, acabará implícito numa planilha.',
      },
      {
        slug: 'digital-platform',
        name: 'Plataforma Digital de Alto Volume',
        tagline: '3M+ usuários, evolução guiada por engajamento',
        context:
          'Um produto digital com milhões de usuários, assinaturas, integração com pagamentos e demanda contínua de evolução de produto.',
        challenge:
          'Manter uma grande base engajada coordenando prioridades de engenharia, produto, dados e negócio em um único roadmap técnico.',
        role: 'Gestor de tecnologia coordenando times de engenharia, produto, dados e negócio.',
        solution:
          'Estruturei o roadmap técnico em torno de métricas de engajamento e dados de produto; otimizei integrações de pagamento; estabeleci cadência de entrega conectando discovery de produto à execução de engenharia.',
        stack: ['Product analytics', 'Integração de pagamentos', 'Métricas de engajamento', 'Roadmap técnico'],
        impact: [
          'Base de 3M+ usuários atendida',
          'Evolução contínua de produto com ganhos mensuráveis de engajamento',
          'Maior alinhamento entre engenharia, produto, dados e negócio',
        ],
        learnings:
          'Em escala, decisões de produto são decisões de dados — o roadmap precisa estar ancorado em métricas em que todos confiam.',
      },
      {
        slug: 'orders-chatbot',
        name: 'Chatbot de Pedidos & Automação Comercial',
        tagline: 'Pedidos conversacionais conectados ao estoque real',
        context:
          'Uma operação comercial precisava de um chatbot capaz de receber pedidos consultando catálogo, preço e estoque em tempo real.',
        challenge:
          'Casar pedidos em texto livre com SKUs reais de forma confiável — com nomes de produto inconsistentes, necessidade de validação e rastreabilidade operacional completa.',
        role: 'Líder de arquitetura e entrega do fluxo de pedidos conversacional.',
        solution:
          'Integrei bases de produtos, preços e estoque via APIs sobre PostgreSQL; combinei algoritmos de fuzzy search com interpretação via GPT; validação de SKU/EAN, tratamento de erros e observabilidade em todo o funil.',
        stack: ['PostgreSQL', 'APIs', 'Fuzzy search', 'Integração GPT/LLM', 'Validação SKU/EAN', 'Observabilidade'],
        impact: [
          'Fluxo comercial de pedidos mais rápido e enxuto',
          'Menos erros de pedido com validação de SKU/EAN',
          'Visibilidade operacional de ponta a ponta',
        ],
        learnings:
          'LLMs brilham quando cercados de guardrails determinísticos: busca, validação e observabilidade transformam demo em produto.',
      },
      {
        slug: 'ai-document-automation',
        name: 'Análise e Distribuição de Documentos com IA em Escala',
        tagline: 'Visão LLM com guardrails de produção',
        context:
          'Uma operação comercial processava milhares de imagens enviadas por usuários por dia, que precisavam de validação, classificação e roteamento para canais de mensagens.',
        challenge:
          'Sustentar throughput e controlar custo na análise LLM/OCR respeitando rate limits das plataformas de mensagens — com tolerância zero a envios duplicados.',
        role: 'Líder de arquitetura e entrega do pipeline de automação.',
        solution:
          'Pipeline OpenAI Vision com pool de 48 workers e processamento em grandes lotes; pipeline de mídia separado com 24 workers; rate limiting global e por chat na distribuição via Telegram; janela de deduplicação; armazenamento de mídia em nuvem; painel administrativo para operação.',
        stack: ['Python/Flask', 'OpenAI Vision', 'Telegram API', 'Supabase', 'Worker pools', 'Rate limiting'],
        impact: [
          'Milhares de imagens triadas automaticamente por dia',
          'Gasto com API controlado via lotes e cache',
          'Distribuição estável sob rajadas, sem duplicatas',
        ],
        learnings:
          'LLM em produção é um problema de throughput e guardrails: o modelo é 20% do sistema, a engenharia ao redor é os outros 80%.',
      },
      {
        slug: 'mcp-agentic-tooling',
        name: 'MCP & Agentic Tooling para Operações de Engenharia',
        tagline: 'Conectando LLMs a sistemas reais, com segurança',
        context:
          'Rotinas diárias de engenharia — standups, planejamento de work items, branches, changelogs, checagens de qualidade, criação de PRs, análise de documentos e dados — consumiam tempo sênior em Azure DevOps, GitHub e sistemas internos.',
        challenge:
          'Dar a agentes LLM acesso real ao ferramental de produção sem abrir mão de governança, rastreabilidade e padrões de qualidade.',
        role: 'Desenhei e construí o ferramental agentic e seu modelo operacional.',
        solution:
          'Skills baseadas em MCP conectando o Claude ao Azure DevOps e GitHub: digests automáticos de standup, planejamento de work items com gates de aprovação, convenções de branch e changelog, quality gates obrigatórios (lint, type-check, testes, secret scanning, conventional commits) e criação de PR com self-review por IA. O mesmo padrão estendido a pipelines de OCR e análise de dados com aprovação humana antes de qualquer escrita.',
        stack: ['MCP', 'Claude / LLMs', 'Azure DevOps API', 'GitHub CLI', 'Quality gates', 'Python/TypeScript'],
        impact: [
          'Rotina diária de engenharia automatizada de ponta a ponta',
          'Quality gates aplicados em toda mudança assistida por IA',
          'Um único padrão agentic reusado em DevOps, OCR e análise de dados',
        ],
        learnings:
          'Agentes são tão seguros quanto as ferramentas que você entrega a eles — MCP transforma governança de documento de política em código executável.',
      },
      {
        slug: 'technical-governance',
        name: 'Governança Técnica & Estruturação de Roadmap',
        tagline: 'Da entrega ad-hoc à engenharia previsível',
        context:
          'Uma organização em crescimento precisava de estrutura: squads, disciplina de backlog, governança de arquitetura e um roadmap confiável para os stakeholders.',
        challenge:
          'Trazer previsibilidade e qualidade sem afogar os times em processo.',
        role: 'Líder de tecnologia desenhando o modelo operacional de engenharia.',
        solution:
          'Organizei squads com missões claras; cadência quinzenal de revisão e priorização; indicadores de engenharia; Architecture Review Boards e processos padronizados do refinamento ao release.',
        stack: ['Desenho de squads', 'Roadmap técnico', 'Métricas de engenharia', 'ADRs/RFCs', 'Gestão de stakeholders'],
        impact: [
          'Cadência de entrega previsível com qualidade mensurável',
          'Stakeholders alinhados em um único roadmap priorizado',
          'Decisões de arquitetura documentadas e auditáveis',
        ],
        learnings:
          'Governança é tanto o que você remove quanto o que adiciona — cada ritual precisa se pagar em clareza.',
      },
      {
        slug: 'data-bi-analytics',
        name: 'Dados, BI & Integração Analítica',
        tagline: 'Do dado transacional à decisão executiva',
        context:
          'Os tomadores de decisão precisavam de indicadores confiáveis, mas os dados viviam espalhados em sistemas transacionais.',
        challenge:
          'Integrar dados de forma contínua e confiável, com garantias de qualidade, em analytics que sustentem decisões reais.',
        role: 'Líder de tecnologia da iniciativa de integração de dados e analytics.',
        solution:
          '30 DAGs no Airflow orquestrando ingestão de 8+ fontes — plataformas parceiras, ERP, marketing e APIs de gestão de projetos — para PostgreSQL e BigQuery, com CDC onde aplicável; 8 projetos dbt modelando visões de negócio; cargas idempotentes e seguras contra conflito e alertas de pipeline via Telegram.',
        stack: ['Airflow', 'dbt', 'BigQuery', 'CDC', 'PostgreSQL', 'Governança de dados'],
        impact: [
          '30 DAGs em produção integrando 8+ fontes de dados',
          '8 projetos dbt sustentando visões modeladas de negócio',
          'Tomada de decisão ancorada em fonte única da verdade',
          'Qualidade de dados monitorada, não presumida',
        ],
        learnings:
          'BI falha em confiança antes de falhar em tecnologia — governança e qualidade de dados são o que faz dashboards importarem.',
      },
    ],
  },
  resume: {
    title: 'Currículo',
    intro:
      'Baixe o currículo completo em PDF ou navegue pelos destaques abaixo. Versões em português e inglês disponíveis.',
    downloadEn: 'Baixar PDF (English)',
    downloadPt: 'Baixar PDF (Português)',
    highlightsTitle: 'Destaques',
    highlights: [
      '20+ anos em tecnologia, 10+ liderando times multidisciplinares e remotos',
      'Squads de 80+ pessoas · Portfólio de R$26M+ em projetos',
      'Plataforma real-time escalada para 1M+ usuários simultâneos com ~57% menos custo',
      'Setores: finanças, sports-tech, varejo e farmacêutico',
      'Go · Python · Java · .NET · Node · Next.js/React · Flutter · AWS/Azure/GCP',
    ],
  },
  contact: {
    title: 'Contato',
    intro:
      'Aberto a oportunidades remotas de liderança em tecnologia. As formas mais rápidas de falar comigo:',
    emailLabel: 'E-mail',
    email: 'philip.scheer.ti@gmail.com',
    linkedinLabel: 'LinkedIn',
    locationLabel: 'Localização',
    location: 'São Paulo, Brasil (GMT-3) — remote-first',
    availabilityLabel: 'Disponibilidade',
    availability: 'Aberto a posições remotas (preferência internacional); disponível para conversas em inglês ou português.',
    note: 'Recrutadores: fiquem à vontade para enviar a descrição da vaga diretamente — respondo a toda oportunidade séria.',
    form: {
      title: 'Envie uma mensagem',
      intro: 'Conte sobre a vaga ou o problema. Respondo em até dois dias úteis.',
      name: 'Nome',
      email: 'E-mail',
      company: 'Empresa (opcional)',
      topic: 'Assunto',
      topics: {
        hiring: 'Posição de liderança remota',
        consulting: 'Consultoria / Scheer Tecnologia',
        other: 'Outro assunto',
      },
      message: 'Mensagem',
      messageHintHiring: 'Cargo, tamanho do time, localização/fuso e o link da descrição da vaga.',
      messageHintConsulting: 'Seu contexto, o problema (custo, escala, entrega, adoção de IA) e o prazo.',
      submit: 'Enviar mensagem',
      sending: 'Enviando…',
      success: 'Obrigado — sua mensagem chegou. Retorno em até dois dias úteis.',
      error: 'Não foi possível enviar a mensagem. Tente novamente ou escreva direto para:',
    },
    schedule: {
      title: 'Prefere conversar?',
      body: 'Agende uma conversa inicial de 20 minutos no horário que for melhor para você.',
      button: 'Agendar conversa de 20 min',
    },
  },
  newsletter: {
    title: 'Receba o Tech Radar por e-mail',
    body: 'Três vezes por semana: as notícias de tecnologia que importam para líderes de engenharia, com impacto no negócio, riscos e minha leitura. Sem hype, sem spam.',
    emailLabel: 'Endereço de e-mail',
    placeholder: 'voce@empresa.com',
    button: 'Assinar',
    privacy: 'Cancele quando quiser.',
    rssLabel: 'Prefere RSS? Assine o feed',
  },
  testimonials: {
    title: 'O que dizem as pessoas com quem trabalhei',
    intro: 'Recomendações de gestores, pares e clientes, citadas como foram escritas originalmente.',
    sourceLabel: 'Ver original no LinkedIn',
  },
  footer: {
    tagline: 'Transformo ideias em produtos de baixo custo e alta performance.',
    rights: 'Philip Scheer. Todos os direitos reservados.',
    source: 'Código-fonte no GitHub',
  },
};
