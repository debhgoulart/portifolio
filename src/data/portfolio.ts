export type Locale = 'pt' | 'en'

export interface ProjectItem {
  id: string
  title: string
  summary: string
  image: string
  imageAlt: string
  stageTone: 'emerald' | 'sky' | 'teal'
  tags: string[]
  githubUrl: string
  liveUrl?: string
  runtimeNote?: string
}

export interface SkillGroup {
  id: string
  label: string
  tone: 'emerald' | 'sky' | 'teal' | 'slate'
  items: string[]
}

export interface ContactChannel {
  id: 'linkedin' | 'github' | 'whatsapp'
  label: string
  value: string
  href: string
}

export interface PortfolioContent {
  meta: {
    htmlLang: string
    title: string
    description: string
  }
  ui: {
    skipToContent: string
    openMenu: string
    closeMenu: string
    navAriaLabel: string
    nav: {
      projects: string
      stack: string
      contact: string
    }
    switchLanguageLabel: string
    downloadCv: string
    githubLabel: string
    projectsHeading: string
    projectCard: {
      technologiesAriaLabel: string
      openProject: string
      repository: string
    }
    stackHeading: string
    contactHeading: string
    contactLead: string
    copyEmail: string
    emailCopied: string
    emailCopiedAnnouncement: string
    channelsAriaLabel: string
  }
  profile: {
    name: string
    fullName: string
    role: string
    credentialLine: string
    location: string
    email: string
    portraitPath: string
    portraitAlt: string
    githubUrl: string
    cvPath: string
    cvDownloadName: string
  }
  projects: ProjectItem[]
  experienceSummary: {
    heading: string
    body: string
  }
  skillGroups: SkillGroup[]
  contactChannels: ContactChannel[]
}

const SHARED = {
  name: 'Deborah Goulart',
  fullName: 'Deborah de Oliveira Goulart',
  email: 'debh.goulart@gmail.com',
  phoneDisplay: '(21) 96599-1791',
  whatsappUrl: 'https://wa.me/5521965991791',
  githubUrl: 'https://github.com/debhgoulart',
  linkedinUrl: 'https://linkedin.com/in/deborahgoulart',
  portraitPath: './images/deborah-goulart.png',
  portugueseCvPath: './cv/Deborah-Goulart-Curriculo-PT.pdf',
  portugueseCvFileName: 'Deborah-Goulart-Curriculo-PT.pdf',
  englishCvPath: './cv/Deborah-Goulart-CV-EN.pdf',
  englishCvFileName: 'Deborah-Goulart-CV-EN.pdf',
} as const

export const PORTFOLIO_BY_LOCALE: Record<Locale, PortfolioContent> = {
  pt: {
    meta: {
      htmlLang: 'pt-BR',
      title: 'Deborah Goulart — Analista de IA Júnior | IA Generativa, Python, FastAPI, RAG & LLMs',
      description:
        'Portfólio de Deborah Goulart — Analista de IA Júnior formada em Ciência da Computação (UVA) com experiência no CREA-RJ em Python, FastAPI, Java, SQL, RAG e Google Gemini.',
    },
    ui: {
      skipToContent: 'Pular para o conteúdo',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      navAriaLabel: 'Navegação principal',
      nav: {
        projects: 'Projetos',
        stack: 'Stack',
        contact: 'Contato',
      },
      switchLanguageLabel: 'Switch language to English',
      downloadCv: 'Baixar Currículo',
      githubLabel: 'GitHub',
      projectsHeading: 'Projetos',
      projectCard: {
        technologiesAriaLabel: 'Tecnologias utilizadas',
        openProject: 'Abrir projeto',
        repository: 'Repositório',
      },
      stackHeading: 'Stack & Habilidades',
      contactHeading: 'Contato',
      contactLead:
        'Aberta a oportunidades em IA generativa, desenvolvimento back-end, APIs e soluções com LLMs e RAG.',
      copyEmail: 'Copiar e-mail',
      emailCopied: 'E-mail copiado',
      emailCopiedAnnouncement: 'Endereço de e-mail copiado para a área de transferência.',
      channelsAriaLabel: 'Canais de contato',
    },
    profile: {
      name: SHARED.name,
      fullName: SHARED.fullName,
      role: 'Analista de IA Júnior | IA Generativa, Python, FastAPI, RAG & LLMs',
      credentialLine:
        'Bacharel em Ciência da Computação (UVA, CR 8,9) com 2 anos de estágio em software e dados. Desenvolvo aplicações e automações com IA generativa (Google Gemini, ChatGPT), APIs em Python/Node.js, RAG, embeddings (pgvector) e engenharia de prompt.',
      location: 'Rio de Janeiro, RJ',
      email: SHARED.email,
      portraitPath: SHARED.portraitPath,
      portraitAlt: 'Foto de Deborah Goulart sorrindo ao ar livre',
      githubUrl: SHARED.githubUrl,
      cvPath: SHARED.portugueseCvPath,
      cvDownloadName: SHARED.portugueseCvFileName,
    },
    projects: [
      {
        id: 'atlas',
        title: 'Atlas AI RAG',
        summary:
          'Motor Full Stack de RAG em Python 3.11+ e FastAPI integrado ao Google Gemini (2.5-flash e text-embedding-004) e PostgreSQL 16 + pgvector, com chunking semântico, guardrails anti-alucinação, métricas em tempo real e 36 testes em pytest.',
        image: './images/atlas-ai.png',
        imageAlt: 'Interface do Atlas AI RAG listando bases de conhecimento para consulta via RAG',
        stageTone: 'teal',
        tags: ['Python', 'FastAPI', 'pgvector', 'Gemini', 'Vue.js 3'],
        githubUrl: 'https://github.com/debhgoulart/atlas-ai-rag',
        liveUrl: 'https://atlas-ai-ragfrontend.vercel.app/',
      },
      {
        id: 'finai',
        title: 'FinAI Dashboard',
        summary:
          'TCC aprovado em Ciência da Computação: plataforma em Node.js 20, Fastify, MongoDB e Next.js 16 com Google Gemini para categorização em lote, OCR fiscal, streaming SSE, sanitização LGPD, criptografia BYOK e 713 testes em Vitest.',
        image: './images/finai-dashboard.png',
        imageAlt: 'Interface do FinAI Dashboard exibindo painel financeiro e parecer com IA',
        stageTone: 'emerald',
        tags: ['Node.js', 'Fastify', 'MongoDB', 'Next.js 16', 'Gemini'],
        githubUrl: 'https://github.com/Projeto-TCC-Dash',
        liveUrl: 'https://finai-project-dashboard.vercel.app/login',
      },
      {
        id: 'chesslan',
        title: 'ChessLAN',
        summary:
          'Aplicativo desktop multiplataforma em Java 21, JavaFX e SQLite com Clean Architecture, protocolo TCP JSON autoritativo para partidas via rede local ou VPN e testes em JUnit 5 e Mockito.',
        image: './images/chesslan.png',
        imageAlt: 'Interface desktop do ChessLAN com tabuleiro e histórico de lances',
        stageTone: 'sky',
        tags: ['Java 21', 'JavaFX', 'SQLite', 'JUnit 5'],
        githubUrl: 'https://github.com/debhgoulart/xadrez-local',
        runtimeNote: 'Desktop Linux & Windows',
      },
    ],
    experienceSummary: {
      heading: 'Experiência & Base Técnica',
      body: 'Durante 2 anos de estágio em desenvolvimento de software no CREA-RJ (07/2024 – 07/2026), automatizei o fluxo em lote de mais de 100 chamados semanais no GLPI com Python e Selenium, entreguei mais de 50 relatórios analíticos em SQL (PostgreSQL e Oracle), liderei 5 estagiários em um MVP full stack com JWT e RBAC, mantive mais de 6 sistemas e ~4 APIs REST em Java/Spring Boot e Vue.js com Mockito, além de executar 2 migrações de WildFly (9 para 24), 3 de Java (8 para 21) e configurar stacks Docker Compose do zero (Jenkins, Grafana, Graylog, GLPI, Portainer e WordPress).',
    },
    skillGroups: [
      {
        id: 'ai-automation',
        label: 'IA Generativa & Automação',
        tone: 'emerald',
        items: [
          'Google Gemini',
          'ChatGPT',
          'Codex & Cursor',
          'LLMs & RAG',
          'Embeddings',
          'Engenharia de Prompt',
          'Agentes de IA',
          'MCP & SSE',
          'Selenium',
        ],
      },
      {
        id: 'languages-frameworks',
        label: 'Linguagens, APIs & Frameworks',
        tone: 'sky',
        items: [
          'Python',
          'FastAPI',
          'JavaScript',
          'TypeScript',
          'Node.js',
          'Fastify',
          'Vue.js 3',
          'React & Next.js',
          'Java',
          'Spring Boot',
          'APIs REST',
        ],
      },
      {
        id: 'data-devops',
        label: 'Dados, Testes & DevOps',
        tone: 'teal',
        items: [
          'PostgreSQL',
          'pgvector',
          'Oracle',
          'MongoDB',
          'SQLite',
          'Docker Compose',
          'Git & GitHub',
          'pytest & Vitest',
          'Mockito & JUnit 5',
          'LGPD & JWT',
        ],
      },
      {
        id: 'education-languages',
        label: 'Formação, Certificações & Idiomas',
        tone: 'slate',
        items: [
          'Ciência da Computação (UVA · CR 8,9)',
          'Português (nativo)',
          'Inglês (B2)',
          'AWS Cloud Practitioner (em estudo)',
          'Cursos Cisco (em estudo)',
          'Transformação Digital & Processos',
        ],
      },
    ],
    contactChannels: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/deborahgoulart',
        href: SHARED.linkedinUrl,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/debhgoulart',
        href: SHARED.githubUrl,
      },
      {
        id: 'whatsapp',
        label: 'Telefone / WhatsApp',
        value: SHARED.phoneDisplay,
        href: SHARED.whatsappUrl,
      },
    ],
  },
  en: {
    meta: {
      htmlLang: 'en',
      title: 'Deborah Goulart — Junior AI Analyst | Generative AI, Python, FastAPI, RAG & LLMs',
      description:
        'Portfolio of Deborah Goulart — Junior AI Analyst, Computer Science graduate (UVA) with internship experience at CREA-RJ in Python, FastAPI, Java, SQL, RAG, and Google Gemini.',
    },
    ui: {
      skipToContent: 'Skip to main content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      navAriaLabel: 'Main navigation',
      nav: {
        projects: 'Projects',
        stack: 'Stack',
        contact: 'Contact',
      },
      switchLanguageLabel: 'Mudar idioma para português',
      downloadCv: 'Download CV',
      githubLabel: 'GitHub',
      projectsHeading: 'Projects',
      projectCard: {
        technologiesAriaLabel: 'Technologies used',
        openProject: 'Open project',
        repository: 'Repository',
      },
      stackHeading: 'Stack & Skills',
      contactHeading: 'Contact',
      contactLead:
        'Open to opportunities in generative AI, back-end development, APIs, and solutions built with LLMs and RAG.',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied',
      emailCopiedAnnouncement: 'Email address copied to clipboard.',
      channelsAriaLabel: 'Contact channels',
    },
    profile: {
      name: SHARED.name,
      fullName: SHARED.fullName,
      role: 'Junior AI Analyst | Generative AI, Python, FastAPI, RAG & LLMs',
      credentialLine:
        'Computer Science graduate (UVA, GPA 8.9/10) with 2 years of software and data internship experience. I build generative AI applications and automations (Google Gemini, ChatGPT), Python/Node.js APIs, RAG, embeddings (pgvector), and prompt engineering.',
      location: 'Rio de Janeiro, RJ, Brazil',
      email: SHARED.email,
      portraitPath: SHARED.portraitPath,
      portraitAlt: 'Photo of Deborah Goulart smiling outdoors',
      githubUrl: SHARED.githubUrl,
      cvPath: SHARED.englishCvPath,
      cvDownloadName: SHARED.englishCvFileName,
    },
    projects: [
      {
        id: 'atlas',
        title: 'Atlas AI RAG',
        summary:
          'Full-stack RAG engine in Python 3.11+ and FastAPI integrated with Google Gemini (2.5-flash and text-embedding-004) and PostgreSQL 16 + pgvector, featuring semantic chunking, anti-hallucination guardrails, real-time metrics, and 36 pytest tests.',
        image: './images/atlas-ai.png',
        imageAlt: 'Atlas AI RAG interface listing knowledge bases for RAG queries',
        stageTone: 'teal',
        tags: ['Python', 'FastAPI', 'pgvector', 'Gemini', 'Vue.js 3'],
        githubUrl: 'https://github.com/debhgoulart/atlas-ai-rag',
        liveUrl: 'https://atlas-ai-ragfrontend.vercel.app/',
      },
      {
        id: 'finai',
        title: 'FinAI Dashboard',
        summary:
          'Approved Computer Science senior thesis: platform in Node.js 20, Fastify, MongoDB, and Next.js 16 with Google Gemini for batch categorization, receipt OCR, SSE streaming, LGPD PII sanitization, BYOK encryption, and 713 Vitest tests.',
        image: './images/finai-dashboard.png',
        imageAlt: 'FinAI Dashboard interface displaying financial overview and AI advisory',
        stageTone: 'emerald',
        tags: ['Node.js', 'Fastify', 'MongoDB', 'Next.js 16', 'Gemini'],
        githubUrl: 'https://github.com/Projeto-TCC-Dash',
        liveUrl: 'https://finai-project-dashboard.vercel.app/login',
      },
      {
        id: 'chesslan',
        title: 'ChessLAN',
        summary:
          'Cross-platform desktop app in Java 21, JavaFX, and SQLite with Clean Architecture, an authoritative TCP JSON protocol for local network or VPN matches, and JUnit 5 and Mockito tests.',
        image: './images/chesslan.png',
        imageAlt: 'ChessLAN desktop interface showing the chessboard and move history',
        stageTone: 'sky',
        tags: ['Java 21', 'JavaFX', 'SQLite', 'JUnit 5'],
        githubUrl: 'https://github.com/debhgoulart/xadrez-local',
        runtimeNote: 'Linux & Windows Desktop',
      },
    ],
    experienceSummary: {
      heading: 'Experience & Technical Background',
      body: 'During a 2-year software development internship at CREA-RJ (07/2024 – 07/2026), I automated batch processing of 100+ weekly GLPI tickets with Python and Selenium, delivered 50+ analytical SQL reports (PostgreSQL and Oracle), led 5 interns on a full-stack MVP with JWT and RBAC, maintained 6+ corporate systems and ~4 REST APIs in Java/Spring Boot and Vue.js with Mockito, executed 2 WildFly migrations (9 to 24) and 3 Java migrations (8 to 21), and configured Docker Compose stacks from scratch (Jenkins, Grafana, Graylog, GLPI, Portainer, and WordPress).',
    },
    skillGroups: [
      {
        id: 'ai-automation',
        label: 'Generative AI & Automation',
        tone: 'emerald',
        items: [
          'Google Gemini',
          'ChatGPT',
          'Codex & Cursor',
          'LLMs & RAG',
          'Embeddings',
          'Prompt Engineering',
          'AI Agents',
          'MCP & SSE',
          'Selenium',
        ],
      },
      {
        id: 'languages-frameworks',
        label: 'Languages, APIs & Frameworks',
        tone: 'sky',
        items: [
          'Python',
          'FastAPI',
          'JavaScript',
          'TypeScript',
          'Node.js',
          'Fastify',
          'Vue.js 3',
          'React & Next.js',
          'Java',
          'Spring Boot',
          'REST APIs',
        ],
      },
      {
        id: 'data-devops',
        label: 'Data, Testing & DevOps',
        tone: 'teal',
        items: [
          'PostgreSQL',
          'pgvector',
          'Oracle',
          'MongoDB',
          'SQLite',
          'Docker Compose',
          'Git & GitHub',
          'pytest & Vitest',
          'Mockito & JUnit 5',
          'LGPD & JWT',
        ],
      },
      {
        id: 'education-languages',
        label: 'Education, Certifications & Languages',
        tone: 'slate',
        items: [
          'Computer Science (UVA · GPA 8.9/10)',
          'Portuguese (native)',
          'English (B2)',
          'AWS Cloud Practitioner (in progress)',
          'Cisco courses (in progress)',
          'Digital Transformation & Processes',
        ],
      },
    ],
    contactChannels: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/deborahgoulart',
        href: SHARED.linkedinUrl,
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/debhgoulart',
        href: SHARED.githubUrl,
      },
      {
        id: 'whatsapp',
        label: 'Phone / WhatsApp',
        value: SHARED.phoneDisplay,
        href: SHARED.whatsappUrl,
      },
    ],
  },
}
