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

export const PROFILE = {
  name: 'Deborah Goulart',
  fullName: 'Deborah de Oliveira Goulart',
  role: 'Analista de IA Júnior | IA Generativa, Python, FastAPI, RAG & LLMs',
  credentialLine:
    'Bacharel em Ciência da Computação (UVA, CR 8,9) com 2 anos de estágio em software e dados. Desenvolvo aplicações e automações com IA generativa (Google Gemini, ChatGPT), APIs em Python/Node.js, RAG, embeddings (pgvector) e engenharia de prompt.',
  location: 'Rio de Janeiro, RJ',
  email: 'debh.goulart@gmail.com',
  phoneDisplay: '(21) 96599-1791',
  whatsappUrl: 'https://wa.me/5521965991791',
  githubUrl: 'https://github.com/debhgoulart',
  linkedinUrl: 'https://linkedin.com/in/deborahgoulart',
  portraitPath: './images/deborah-goulart.png',
  portraitAlt: 'Foto de Deborah Goulart sorrindo ao ar livre',
  portugueseCvPath: './cv/Deborah-Goulart-Curriculo-PT.pdf',
  englishCvPath: './cv/Deborah-Goulart-CV-EN.pdf',
} as const

export const PROJECTS: ProjectItem[] = [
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
]

export const EXPERIENCE_SUMMARY = {
  heading: 'Experiência & Base Técnica',
  body: 'Durante 2 anos de estágio em desenvolvimento de software no CREA-RJ (07/2024 – 07/2026), automatizei o fluxo em lote de mais de 100 chamados semanais no GLPI com Python e Selenium, entreguei mais de 50 relatórios analíticos em SQL (PostgreSQL e Oracle), liderei 5 estagiários em um MVP full stack com JWT e RBAC, mantive mais de 6 sistemas e ~4 APIs REST em Java/Spring Boot e Vue.js com Mockito, além de executar 2 migrações de WildFly (9 para 24), 3 de Java (8 para 21) e configurar stacks Docker Compose do zero (Jenkins, Grafana, Graylog, GLPI, Portainer e WordPress).',
} as const

export const SKILL_GROUPS: SkillGroup[] = [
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
]

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/deborahgoulart',
    href: PROFILE.linkedinUrl,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/debhgoulart',
    href: PROFILE.githubUrl,
  },
  {
    id: 'whatsapp',
    label: 'Telefone / WhatsApp',
    value: PROFILE.phoneDisplay,
    href: PROFILE.whatsappUrl,
  },
]
