<script setup lang="ts">
import { CORPORATE_LINKS } from '../data/corporate-links';
</script>

<template>
  <section class="corporate-launchpad">
    <div class="launchpad__header">
      <h3>Corporate Launchpad</h3>
      <p class="text-muted">
        Quick access to internal platform tools and official documentation.
      </p>
    </div>

    <div class="links-grid">
      <a
        v-for="link in CORPORATE_LINKS"
        :key="link.id"
        :href="link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="link-card"
      >
        <span class="link-category">{{ link.category }}</span>
        <strong class="link-title">{{ link.title }}</strong>
        <p class="link-desc">{{ link.description }}</p>
      </a>
    </div>
  </section>
</template>

<style scoped>
.corporate-launchpad {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--border-radius, 4px);
  background-color: var(--body-bg);
}

.launchpad__header {
  margin-bottom: 14px;
}

.launchpad__header h3 {
  margin: 0 0 4px;
}

.launchpad__header p {
  margin: 0;
  font-size: 13px;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.link-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background-color: var(--nav-bg);
  text-decoration: none;
  color: var(--body-text);
  transition: border-color 0.15s ease;
}

.link-card:hover {
  border-color: var(--primary);
}

.link-category {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted);
}

.link-title {
  color: var(--link);
  font-size: 14px;
}

.link-desc {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
  line-height: 1.4;
}
</style>