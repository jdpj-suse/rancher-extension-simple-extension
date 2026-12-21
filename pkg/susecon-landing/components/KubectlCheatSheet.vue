<script setup lang="ts">
import { ref, computed } from 'vue';
import { KUBECTL_COMMANDS } from '../data/kubectl-commands';

const categories = ['All', 'Pods', 'Deployments', 'Networking', 'Debug'] as const;
const activeCategory = ref<string>('All');
const copiedId = ref<string | null>(null);

// Dynamically filter the list based on the selected category pill
const filteredCommands = computed(() => {
  if (activeCategory.value === 'All') {
    return KUBECTL_COMMANDS;
  }

  return KUBECTL_COMMANDS.filter((item) => item.category === activeCategory.value);
});

async function copyCommand(id: string, command: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(command);
    copiedId.value = id;

    // Reset button label after 1.5 seconds
    setTimeout(() => {
      if (copiedId.value === id) {
        copiedId.value = null;
      }
    }, 1500);
  } catch (err) {
    console.error('Failed to copy command to clipboard:', err);
  }
}
</script>

<template>
  <section class="cheat-sheet">
    <div class="cheat-sheet__header">
      <div>
        <h3>kubectl Cheat Sheet</h3>
        <p class="text-muted">
          Quick reference commands for inspecting Pods and Deployments.
        </p>
      </div>

      <div class="filter-pills">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="pill"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="cmd-list">
      <div v-for="item in filteredCommands" :key="item.id" class="cmd-row">
        <div class="cmd-info">
          <span class="cmd-cat">{{ item.category }}</span>
          <span class="cmd-label">{{ item.label }}</span>
          <code class="cmd-code">{{ item.command }}</code>
        </div>

        <button
          type="button"
          class="btn btn-sm role-secondary"
          @click="copyCommand(item.id, item.command)"
        >
          {{ copiedId === item.id ? 'Copied!' : 'Copy' }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cheat-sheet {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--border-radius, 4px);
  background-color: var(--body-bg);
}

.cheat-sheet__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.cheat-sheet__header h3 {
  margin: 0 0 4px;
}

.cheat-sheet__header p {
  margin: 0;
  font-size: 13px;
}

.filter-pills {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.pill {
  border: 1px solid var(--border);
  background-color: var(--nav-bg);
  color: var(--body-text);
  border-radius: 14px;
  padding: 4px 12px;
  font-size: 12px;
  cursor: pointer;
}

.pill.active {
  background-color: var(--primary);
  color: var(--primary-text, #fff);
  border-color: var(--primary);
}

.cmd-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cmd-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background-color: var(--nav-bg);
}

.cmd-info {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  min-width: 0;
}

.cmd-cat {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted);
  min-width: 82px;
}

.cmd-label {
  font-size: 13px;
  color: var(--body-text);
}

.cmd-code {
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 3px;
  background-color: var(--body-bg);
  border: 1px solid var(--border);
  color: var(--body-text);
}
</style>