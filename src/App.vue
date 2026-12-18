<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { PORTFOLIO_BY_LOCALE, type Locale } from './data/portfolio'
import AppIcon from './components/AppIcon.vue'
import ProjectCard from './components/ProjectCard.vue'

const LOCALE_STORAGE_KEY = 'portfolio-locale'

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return saved === 'en' ? 'en' : 'pt'
  } catch {
    return 'pt'
  }
}

const locale = ref<Locale>(getInitialLocale())
const menuOpen = ref(false)
const copiedEmail = ref(false)

const content = computed(() => PORTFOLIO_BY_LOCALE[locale.value])

let copyTimer: number | undefined

watchEffect(() => {
  const { meta } = content.value
  document.documentElement.lang = meta.htmlLang
  document.title = meta.title
  const descriptionMeta = document.querySelector('meta[name="description"]')
  if (descriptionMeta) {
    descriptionMeta.setAttribute('content', meta.description)
  }
})

function toggleLocale() {
  locale.value = locale.value === 'pt' ? 'en' : 'pt'
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale.value)
  } catch {
    // Ignore storage failures in restricted browsing contexts
  }
}

function closeMenu() {
  menuOpen.value = false
}

async function handleCopyEmail() {
  try {
    await navigator.clipboard.writeText(content.value.profile.email)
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
  <a class="skip-link" href="#conteudo-principal">{{ content.ui.skipToContent }}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-link" href="#topo" @click="closeMenu">
        {{ content.profile.name }}
      </a>

      <div class="header-controls">
        <nav
          id="menu-navegacao"
          class="nav-menu"
          :class="{ 'is-open': menuOpen }"
          :aria-label="content.ui.navAriaLabel"
        >
          <ul class="nav-list">
            <li>
              <a class="nav-link" href="#projetos" @click="closeMenu">{{ content.ui.nav.projects }}</a>
            </li>
            <li>
              <a class="nav-link" href="#stack" @click="closeMenu">{{ content.ui.nav.stack }}</a>
            </li>
            <li>
              <a class="nav-link" href="#contato" @click="closeMenu">{{ content.ui.nav.contact }}</a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          class="lang-toggle"
          :aria-label="content.ui.switchLanguageLabel"
          :aria-pressed="locale === 'en'"
          @click="toggleLocale"
        >
          <span class="lang-option" :class="{ 'is-active': locale === 'pt' }" aria-hidden="true">PT</span>
          <span class="lang-option" :class="{ 'is-active': locale === 'en' }" aria-hidden="true">EN</span>
        </button>

        <button
          type="button"
          class="nav-toggle"
          :aria-expanded="menuOpen"
          aria-controls="menu-navegacao"
          :aria-label="menuOpen ? content.ui.closeMenu : content.ui.openMenu"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>
  </header>

  <main id="conteudo-principal">
    <section id="topo" class="hero-band">
      <div class="container hero-grid">
        <div class="hero-copy">
          <h1 class="hero-title">{{ content.profile.name }}</h1>
          <p class="hero-subtitle">{{ content.profile.role }}</p>
          <p class="hero-credential">{{ content.profile.credentialLine }}</p>

          <div class="hero-actions">
            <a
              class="btn btn-primary"
              :href="content.profile.cvPath"
              :download="content.profile.cvDownloadName"
            >
              <AppIcon name="download" :size="17" />
              <span>{{ content.ui.downloadCv }}</span>
            </a>

            <a
              class="btn btn-secondary"
              :href="content.profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppIcon name="github" :size="17" />
              <span>{{ content.ui.githubLabel }}</span>
            </a>
          </div>
        </div>

        <div class="portrait-frame">
          <img
            class="portrait-img"
            :src="content.profile.portraitPath"
            :alt="content.profile.portraitAlt"
            width="540"
            height="540"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>

    <section id="projetos" class="page-section" aria-labelledby="titulo-projetos">
      <div class="container">
        <h2 id="titulo-projetos" class="section-heading">{{ content.ui.projectsHeading }}</h2>

        <div class="projects-grid">
          <ProjectCard
            v-for="project in content.projects"
            :key="project.id"
            :project="project"
            :labels="content.ui.projectCard"
          />
        </div>
      </div>
    </section>

    <section id="stack" class="page-section" aria-labelledby="titulo-stack">
      <div class="container">
        <h2 id="titulo-stack" class="section-heading">{{ content.ui.stackHeading }}</h2>

        <div class="stack-layout">
          <div class="experience-box">
            <p class="experience-text">{{ content.experienceSummary.body }}</p>
          </div>

          <div class="skills-grid">
            <section
              v-for="group in content.skillGroups"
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
        <h2 id="titulo-contato" class="section-heading">{{ content.ui.contactHeading }}</h2>

        <div class="contact-panel">
          <div>
            <p class="contact-lead">
              {{ content.ui.contactLead }}
            </p>

            <div class="email-row">
              <a class="email-address" :href="`mailto:${content.profile.email}`">
                {{ content.profile.email }}
              </a>

              <button type="button" class="btn btn-secondary" @click="handleCopyEmail">
                <AppIcon :name="copiedEmail ? 'check' : 'copy'" :size="16" />
                <span>{{ copiedEmail ? content.ui.emailCopied : content.ui.copyEmail }}</span>
              </button>
            </div>

            <span class="sr-only" aria-live="polite">
              {{ copiedEmail ? content.ui.emailCopiedAnnouncement : '' }}
            </span>
          </div>

          <ul class="channels-list" :aria-label="content.ui.channelsAriaLabel">
            <li v-for="channel in content.contactChannels" :key="channel.id">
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
      <p>{{ content.profile.fullName }} · {{ content.profile.location }}</p>
    </div>
  </footer>
</template>
