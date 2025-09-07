<template>
  <story-example/>
</template>

<script setup>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { computed, ref, onMounted } from 'vue'
import StoryExample from "./CBarChartWithNavigation/StoryExample.vue";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

// Props similar to a reusable BarChart with navigation (generic barchart)
const props = defineProps({
  labels: { type: Array, default: () => [] },
  datasets: { type: Array, default: () => [] },
  page: { type: Number, default: 0 },
  windowSize: { type: Number, default: 6 },
  title: { type: String, default: 'Bar Chart' }
})

const emit = defineEmits(['update:page', 'next', 'prev'])

const totalPages = computed(() => {
  if (!props.windowSize) return 1
  return Math.max(1, Math.ceil(props.labels.length / props.windowSize))
})

const isFirst = computed(() => props.page <= 0)
const isLast = computed(() => props.page >= totalPages.value - 1)

const start = computed(() => props.page * props.windowSize)
const end = computed(() => start.value + props.windowSize)

const visibleLabels = computed(() => props.labels.slice(start.value, end.value))

const visibleDatasets = computed(() =>
  (props.datasets || []).map(ds => ({
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ffffff',
    ...ds,
    data: (ds.data || []).slice(start.value, end.value)
  }))
)

const chartData = computed(() => ({
  labels: visibleLabels.value,
  datasets: visibleDatasets.value
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top', labels: { boxWidth: 12, boxHeight: 12 } },
    title: { display: true, text: props.title },
    tooltip: { mode: 'index', intersect: false }
  },
  scales: {
    x: { grid: { display: false } },
    y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }
  }
}))

function goPrev() {
  if (isFirst.value) return
  emit('update:page', props.page - 1)
  emit('prev', props.page - 1)
}

function goNext() {
  if (isLast.value) return
  emit('update:page', props.page + 1)
  emit('next', props.page + 1)
}

// Keyboard navigation and swipe support
function onKeydown(e) {
  if (e.key === 'ArrowLeft') {
    goPrev()
  } else if (e.key === 'ArrowRight') {
    goNext()
  }
}

const touchStartX = ref(0)
function onTouchStart(e) {
  touchStartX.value = e.changedTouches?.[0]?.clientX || 0
}
function onTouchEnd(e) {
  const endX = e.changedTouches?.[0]?.clientX || 0
  const dx = endX - touchStartX.value
  if (Math.abs(dx) > 40) {
    if (dx < 0) goNext()
    else goPrev()
  }
}

const rootEl = ref(null)
onMounted(() => {
  // Autofocus to enable keyboard nav when the card appears
  rootEl.value?.focus?.()
})
</script>

<style scoped>
.card { height: 420px; display: flex; flex-direction: column; outline: none; }
.header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
.nav { display: flex; align-items: center; gap: 8px; }
.nav-btn { background: #1e293b; color: #e2e8f0; border: none; padding: 6px 10px; border-radius: 6px; font-size: 0.85rem; }
.nav-btn:hover:not([disabled]) { background: #0f172a; cursor: pointer; }
.chart-wrap { flex: 1; min-height: 320px; }
button[disabled] { opacity: 0.5; cursor: not-allowed; }
.page { font-size: 0.9rem; color: #555; }
</style>
