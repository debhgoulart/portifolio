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
  role: 'Desenvolvedora Backend | Java, Spring Boot, SQL & Dados',
  credentialLine:
    'Recém-formada em Ciência da Computação, desenvolvo sistemas back-end, integrações com dados e soluções com IA. Busco um ambiente com projetos reais onde eu possa aprender novas tecnologias rápido e evoluir junto ao time.',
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
    id: 'finai',
    title: 'FinAI Dashboard',
    summary:
      'TCC aprovado em Ciência da Computação: plataforma de inteligência financeira pessoal com ingestão OFX/CSV, sanitização LGPD, criptografia BYOK e streaming via Gemini.',
    image: './images/finai-dashboard.png',
    imageAlt: 'Interface do FinAI Dashboard exibindo painel financeiro e parecer com IA',
    stageTone: 'emerald',
    tags: ['Node.js', 'Fastify', 'MongoDB', 'Next.js', 'Gemini'],
    githubUrl: 'https://github.com/Projeto-TCC-Dash',
    liveUrl: 'https://finai-project-dashboard.vercel.app/login',
  },
  {
    id: 'chesslan',
    title: 'ChessLAN',
    summary:
      'Aplicativo desktop multiplataforma de xadrez multiplayer direto por rede local ou VPN, sem servidor externo, com relógio autoritativo FIDE e replay offline em SQLite.',
    image: './images/chesslan.png',
    imageAlt: 'Interface desktop do ChessLAN com tabuleiro e histórico de lances',
    stageTone: 'sky',
    tags: ['Java 21', 'JavaFX', 'Maven', 'SQLite'],
    githubUrl: 'https://github.com/debhgoulart/xadrez-local',
    runtimeNote: 'Desktop Linux & Windows',
  },
  {
    id: 'atlas',
    title: 'Atlas AI',
    summary:
      'Motor Full Stack de RAG e bases de conhecimento com busca vetorial por cosseno, guardrails anti-alucinação, citação explícita de fontes e métricas de latência.',
    image: './images/atlas-ai.png',
    imageAlt: 'Interface do Atlas AI listando bases de conhecimento para consulta via RAG',
    stageTone: 'teal',
    tags: ['Python', 'FastAPI', 'pgvector', 'Vue.js 3', 'Gemini'],
    githubUrl: 'https://github.com/debhgoulart/atlas-ai-rag',
    liveUrl: 'https://atlas-ai-ragfrontend.vercel.app/',
  },
]

export const EXPERIENCE_SUMMARY = {
  heading: 'Experiência & Base Técnica',
  body: 'Durante 2 anos de estágio em desenvolvimento no CREA-RJ, entreguei mais de 50 relatórios analíticos em SQL (PostgreSQL e Oracle), automatizei rotinas no GLPI com Python e Selenium, participei de migrações de Java (8 para 21) e WildFly (9 para 34), mantive sistemas corporativos em Spring Boot e Vue.js, liderei 5 estagiários em um MVP full stack e configurei ambientes Docker Compose com Graylog em produção.',
} as const

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Back-end & APIs',
    tone: 'emerald',
    items: ['Java (8–21)', 'Spring Boot', 'Node.js', 'Fastify', 'Python', 'FastAPI', 'REST', 'SSE'],
  },
  {
    id: 'data',
    label: 'Dados & Bancos',
    tone: 'sky',
    items: ['PostgreSQL', 'pgvector', 'Oracle', 'MongoDB', 'SQLite', 'SQL Analítico', 'Power BI'],
  },
  {
    id: 'frontend',
    label: 'Front-end & Desktop',
    tone: 'teal',
    items: ['Vue.js 3', 'Quasar', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'JavaFX'],
  },
  {
    id: 'devops-ai',
    label: 'IA, DevOps & Qualidade',
    tone: 'slate',
    items: ['Google Gemini', 'RAG & LLMs', 'Docker Compose', 'Graylog', 'Grafana', 'Jenkins', 'Mockito & Vitest', 'JWT & LGPD'],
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
