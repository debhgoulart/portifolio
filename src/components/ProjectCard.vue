<script setup lang="ts">
import type { PortfolioContent, ProjectItem } from '../data/portfolio'
import AppIcon from './AppIcon.vue'

defineProps<{
  project: ProjectItem
  labels: PortfolioContent['ui']['projectCard']
}>()
</script>

<template>
  <article class="project-card">
    <div class="project-stage" :class="`project-stage--${project.stageTone}`">
      <div class="project-shot-wrap">
        <img
          class="project-shot"
          :src="project.image"
          :alt="project.imageAlt"
          width="1024"
          height="624"
          loading="lazy"
        />
      </div>
    </div>

    <div class="project-body">
      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-summary">{{ project.summary }}</p>

      <ul class="tag-row" :aria-label="labels.technologiesAriaLabel">
        <li
          v-for="tag in project.tags"
          :key="tag"
          class="tag-pill"
          :class="`tag-pill--${project.stageTone}`"
        >
          {{ tag }}
        </li>
      </ul>

      <div class="project-links">
        <a
          v-if="project.liveUrl"
          class="project-link project-link--primary"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{{ labels.openProject }}</span>
          <AppIcon name="arrow-up-right" :size="16" />
        </a>

        <a
          class="project-link"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="github" :size="16" />
          <span>{{ labels.repository }}</span>
        </a>

        <span v-if="project.runtimeNote" class="project-runtime">
          {{ project.runtimeNote }}
        </span>
      </div>
    </div>
  </article>
</template>
