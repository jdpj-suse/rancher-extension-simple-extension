<script setup lang="ts">
import { ref } from 'vue';
// Importing the image lets Webpack bundle it automatically with the extension
import suseLogo from '../assets/suse-logo.png';

// Reactive flag to allow dismissing the banner for the current session
const visible = ref<boolean>(true);
</script>

<template>
  <div v-if="visible" class="ops-banner">
    <div class="ops-banner__content">
      <img
        :src="suseLogo"
        alt="SUSE Logo"
        class="suse-logo"
      />

      <span class="ops-badge">LAB ENVIRONMENT</span>

      <div class="ops-text">
        <strong>Platform Notice:</strong>
        Scheduled maintenance windows run every Thursday from 20:00 to 22:00 CET.
        SRE Support: <code>#platform-sre</code> · <code>sre@example.com</code>
      </div>
    </div>

    <button
      type="button"
      class="btn btn-sm role-link"
      @click="visible = false"
    >
      Dismiss
    </button>
  </div>
</template>

<style scoped>
.ops-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  margin-bottom: 16px;
  border: 1px solid var(--border);
  border-left: 4px solid #30BA78;
  border-radius: var(--border-radius, 4px);
  background-color: var(--box-bg, var(--nav-bg));
}

.ops-banner__content {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.suse-logo {
  height: 28px;
  width: auto;
  display: block;
  object-fit: contain;
  flex-shrink: 0;
}

.ops-text {
  color: var(--body-text);
  font-size: 13px;
  line-height: 1.4;
}

.ops-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 10px;
  background-color: var(--primary);
  color: var(--primary-text, #fff);
  letter-spacing: 0.4px;
  white-space: nowrap;
}
</style>