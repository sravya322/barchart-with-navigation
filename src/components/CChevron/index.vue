<template>
  <button
    class="c-chevron-button"
    @click="handleToggle"
    :aria-expanded="active"
    role="button"
    @keydown.enter.prevent="handleToggle"
  >
    <component
      :is="getChevronType"
      :aria-label="active ? 'collapse' : 'expand'"
      class="c-icon-s c-nav-chevron"
    />
  </button>
</template>

<script>

import {
    ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
} from 'lucide-vue-next';

export default {
    name: 'CChevron',
    components: {
        ChevronDown,
        ChevronUp,
        ChevronLeft,
        ChevronRight,
    },
    props: {
        chevronDirection: {
            type: String,
            required: false,
            default: 'up',
        },
        shouldToggle: {
            type: Boolean,
            required: false,
            default: true,
        },
        activeStatus: {
            required: false,
            type: Boolean,
        },
        chevronColor: {
            required: false,
            type: String,
            default: 'var(--color-neutral-7)'
        },
    },
    emits: ['interacted', 'update:activeStatus'],
    data() {
        return {
            active: false,
        };
    },
    computed: {
        getChevronType() {
            switch (this.chevronDirection) {
            case 'up':
                return this.getStatus ? 'ChevronDown' : 'ChevronUp';
            case 'bottom':
                return this.getStatus ? 'ChevronUp' : 'ChevronDown';
            case 'left':
                return this.getStatus ? 'ChevronRight' : 'ChevronLeft';
            case 'right':
                return this.getStatus ? 'ChevronLeft' : 'ChevronRight';
            default:
                return this.getStatus ? 'ChevronDown' : 'ChevronUp';
            }
        },
        getStatus() {
            return this.active;
        },
    },
    watch: {
        activeStatus: {
            immediate: true,
            handler(value) {
                this.active = value;
            },
        },
    },
    methods: {
        toggleChevronState() {
            this.active = !this.active;
            this.$emit('update:activeStatus', this.active);
        },
        handleToggle(e) {
            e.stopImmediatePropagation();
            this.$emit('interacted', e);
            if (!this.shouldToggle) return;
            this.toggleChevronState();
        },
    },
};
</script>
<style scoped>
.c-nav-chevron {
  /* stylelint-disable */
  stroke: v-bind(chevronColor);
  /* stylelint-enable */
}

.c-nav-chevron:not(.disabled) {
  cursor: pointer;
}

.c-chevron-button {
  padding: var(--s2);
  display: flex;
  background: transparent;
  border: none;
  outline: none;
  border-radius: var(--s2);
  cursor: pointer;
  transition: background var(--speed-fast) var(--timing-ease-iq);
  z-index: 1;
  margin: 0;
}

@media (hover: hover) {
  .c-chevron-button:hover {
    background: var(--color-neutral-2);
  }
}

</style>
