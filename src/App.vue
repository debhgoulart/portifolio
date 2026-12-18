<script setup lang="ts">
import { ref } from 'vue'
import {
  CONTACT_CHANNELS,
  EXPERIENCE_SUMMARY,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolio'
import AppIcon from './components/AppIcon.vue'
import ProjectCard from './components/ProjectCard.vue'

const menuOpen = ref(false)
const copiedEmail = ref(false)

let copyTimer: number | undefined

function closeMenu() {
  menuOpen.value = false
}

async function handleCopyEmail() {
  try {
    await navigator.clipboard.writeText(PROFILE.email)
    copiedEmail.value = true
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copiedEmail.value = false
    }, 2400)
  } catch {
    copiedEmail.value = false
  }
}
</script>

<template>
  <a class="skip-link" href="#conteudo-principal">Pular para o conteúdo</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="#topo" @click="closeMenu">
        {{ PROFILE.name }}
      </a>

      <button
        type="button"
        class="nav-toggle"
        :aria-expanded="menuOpen"
        aria-controls="menu-navegacao"
        :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="menuOpen = !menuOpen"
      >
        <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
      </button>

      <nav
        id="menu-navegacao"
        class="nav-menu"
        :class="{ 'is-open': menuOpen }"
        aria-label="Navegação principal"
      >
        <ul class="nav-list">
          <li>
            <a class="nav-link" href="#projetos" @click="closeMenu">Projetos</a>
          </li>
          <li>
            <a class="nav-link" href="#stack" @click="closeMenu">Stack</a>
          </li>
          <li>
            <a class="nav-link" href="#contato" @click="closeMenu">Contato</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="conteudo-principal">
    <section id="topo" class="hero-band">
      <div class="container hero-grid">
        <div class="hero-copy">
          <h1 class="hero-title">{{ PROFILE.name }}</h1>
          <p class="hero-subtitle">{{ PROFILE.role }}</p>
          <p class="hero-credential">{{ PROFILE.credentialLine }}</p>

          <div class="hero-actions">
            <a
              class="btn btn-primary"
              :href="PROFILE.portugueseCvPath"
              download="Deborah-Goulart-Curriculo-PT.pdf"
            >
              <AppIcon name="download" :size="17" />
              <span>Baixar Currículo</span>
            </a>

            <a
              class="btn btn-secondary"
              :href="PROFILE.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppIcon name="github" :size="17" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div class="portrait-frame">
          <img
            class="portrait-img"
            :src="PROFILE.portraitPath"
            :alt="PROFILE.portraitAlt"
            width="540"
            height="540"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>

    <section id="projetos" class="page-section" aria-labelledby="titulo-projetos">
      <div class="container">
        <h2 id="titulo-projetos" class="section-heading">Projetos</h2>

        <div class="projects-grid">
          <ProjectCard
            v-for="project in PROJECTS"
            :key="project.id"
            :project="project"
          />
        </div>
      </div>
    </section>

    <section id="stack" class="page-section" aria-labelledby="titulo-stack">
      <div class="container">
        <h2 id="titulo-stack" class="section-heading">Stack &amp; Habilidades</h2>

        <div class="stack-layout">
          <div class="experience-box">
            <p class="experience-text">{{ EXPERIENCE_SUMMARY.body }}</p>
          </div>

          <div class="skills-grid">
            <section
              v-for="group in SKILL_GROUPS"
              :key="group.id"
              class="skill-group"
              :aria-labelledby="`skill-${group.id}`"
            >
              <div class="skill-group-header">
                <span class="skill-dot" :class="`skill-dot--${group.tone}`" aria-hidden="true" />
                <h3 :id="`skill-${group.id}`" class="skill-group-title">{{ group.label }}</h3>
              </div>

              <ul class="skill-list">
                <li v-for="item in group.items" :key="item" class="skill-chip">
                  {{ item }}
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>

    <section id="contato" class="page-section" aria-labelledby="titulo-contato">
      <div class="container">
        <h2 id="titulo-contato" class="section-heading">Contato</h2>

        <div class="contact-panel">
          <div>
            <p class="contact-lead">
              Aberta a oportunidades em IA generativa, desenvolvimento back-end, APIs e soluções com LLMs e RAG.
            </p>

            <div class="email-row">
              <a class="email-address" :href="`mailto:${PROFILE.email}`">
                {{ PROFILE.email }}
              </a>

              <button type="button" class="btn btn-secondary" @click="handleCopyEmail">
                <AppIcon :name="copiedEmail ? 'check' : 'copy'" :size="16" />
                <span>{{ copiedEmail ? 'E-mail copiado' : 'Copiar e-mail' }}</span>
              </button>
            </div>

            <span class="sr-only" aria-live="polite">
              {{ copiedEmail ? 'Endereço de e-mail copiado para a área de transferência.' : '' }}
            </span>
          </div>

          <ul class="channels-list" aria-label="Canais de contato">
            <li v-for="channel in CONTACT_CHANNELS" :key="channel.id">
              <a
                class="channel-link"
                :href="channel.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="channel-meta">
                  <span class="channel-label">{{ channel.label }}</span>
                  <span class="channel-value">{{ channel.value }}</span>
                </span>
                <AppIcon name="arrow-up-right" :size="18" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>{{ PROFILE.fullName }} · {{ PROFILE.location }}</p>
      <a
        class="footer-cv-btn"
        :href="PROFILE.englishCvPath"
        download="Deborah-Goulart-CV-EN.pdf"
      >
        Baixar CV (EN)
      </a>
    </div>
  </footer>
</template>
