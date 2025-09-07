<template>
  <button class="c-chevron-btn" :aria-label="`Chevron ${chevronDirection}`" @click="$emit('interacted')">
    <span v-if="chevronDirection === 'left'">◀</span>
    <span v-else>▶</span>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{ chevronDirection: 'left' | 'right'; shouldToggle?: boolean }>()
</script>

<style scoped>
.c-chevron-btn {
  border: none;
  background: transparent;
  color: var(--color-neutral-6, #334155);
  font-size: 16px;
  padding: 4px 8px;
  cursor: pointer;
}
.c-chevron-btn:hover {
  color: var(--color-neutral-8, #0f172a);
}
</style>
