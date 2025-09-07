<template>
  <p class="c-subheading"><slot /></p>
</template>

<script setup lang="ts">
// Accept a "type" prop to be API-compatible; not used in this minimal stub
withDefaults(defineProps<{ type?: 'one' | 'two' | 'three' }>(), { type: 'three' })
</script>

<style scoped>
.c-subheading {
  margin: 0;
  font-size: 12px;
  line-height: 24px;
}
</style>
