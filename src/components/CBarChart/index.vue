<template>
  <div class="c-bar-chart-wrapper">
    <canvas
      id="cBarChart"
      ref="barChart"
      :height="height"
      :width="width"
    />
    <div
      class="c-bar-nav-wrapper"
      v-if="hasNavigation"
      :style="getChartNavStyle"
    >
      <c-chevron
        v-if="showLeftChevron"
        class="c-chevron"
        chevron-direction="left"
        :should-toggle="false"
        @interacted="handleChevronClick('left')"
      />
      <div
        class="c-bar-chart-nav"
      >
        <div
          class="button-wrapper"
          v-for="(button, index) in buttons"
          :style="getButtonStyle"
          :key="index"
        >
          <div
            class="button-wrapper-div"
            :class="button.intent"
            @click="onTickLabelClick(button.label)"
          >
            <c-subheading
              type="three"
              class="c-nav-selection"
            >
              {{ button.displayLabel }}
            </c-subheading>
          </div>
        </div>
      </div>
      <c-chevron
        v-if="showLeftChevron"
        class="c-chevron c-chevron-right"
        chevron-direction="right"
        :should-toggle="false"
        @interacted="handleChevronClick('right')"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>

import {CChevron, CSubheading} from '../index';
import {
    computed,
    defineProps,
    onBeforeUnmount,
    onMounted,
    ref,
    watch,
    withDefaults
} from "vue";
import {
    ActiveElement,
    Chart,
    ChartEvent, LayoutItem,
    registerables, Tick, TooltipModel,
} from "chart.js";
import {isValid ,isSameDay} from "date-fns";
import { getIntentForDateLabel, getIntentForLabel, constructBackground } from './CBarChart';
import {Scale, TooltipItem} from "chart.js";

Chart.register(...registerables);
const element =window.getComputedStyle(document.documentElement);
let chart:Chart;
let ctx: CanvasRenderingContext2D | undefined | null = undefined;
const resizeObserver = ref<ResizeObserver>();
const barChart = ref(undefined);

const navPositions = ref<{marginLeft: number, distanceBetweenItems: number }>({marginLeft: 0, distanceBetweenItems: 0})

const emit =defineEmits(['on:bar-item-click' , 'on:chevron-click' , 'on:bar-item-hover', 'on:tick-label-click','on:resize']);
type chartDataObject  = {
    data:string | number,
    label:string |number | Date,
}
interface CBarChartProps {
 dataObject: chartDataObject[],
 datasets?:any,
 scales?:Scale[],
 showLeftChevron?:boolean,
 showRightChevron?:boolean,
 yTickLabelCallback?:(value: number |  string | Date) => string,
 xTickLabelCallback?:(value: number |  string | Date) => string,
 tooltipTitleCallback?:(this:TooltipModel<'bar'>, tooltipItems:TooltipItem<'bar'>[]) => string | string [] | void,
 barChartHeight?:number,
 configPlugins?:any[],
 selected?:Date | string,
 hasNavigation?:boolean,
 fadeOutFutureDate?:boolean,
 height?:number,
 width?:number,
 maxTicksLimit?:number,
}


const props = withDefaults(defineProps<CBarChartProps>(), {
    datasets: [{
        borderWidth: 0,
        backgroundColor: '#005DEA',
        barThickness: 30,
        borderRadius: 2,
    }],
    showLeftChevron:true,
    showRightChevron:true,
    barChartHeight:300,
    hasNavigation:false,
    xTickLabelCallback:undefined,
    fadeOutFutureDate:true,
    maxTicksLimit:6,
    scales:undefined,
    yTickLabelCallback: undefined,
    tooltipTitleCallback:undefined,
    configPlugins:undefined,
    selected:undefined
});

const data = computed(() => {
    return props.dataObject?.map((item) => item.data);
});

const label = computed(() => {
    return props.dataObject?.map((item) => item.label);
});

const buttons = ref<{displayLabel:string | number | Date ,intent:string ,label:string | number | Date}[] | undefined>(undefined);

const getButtonStyle = computed(() => `width:${navPositions.value.distanceBetweenItems}px`);

const getChartNavStyle = computed(() => `padding-left:${navPositions.value.marginLeft}px`);

const buttonContext = computed(() => {
    const isCurrentMonthData = label.value?.some((e) => isSameDay(new Date(e),new Date()));
    return label.value?.map((item)=> {
        if(isValid(item)) {
            const date = new Date(item).getDate();
            return {
                displayLabel:  date < 10 ? '0'+ date : date + '',
                intent: getIntentForDateLabel(new Date(item), props.fadeOutFutureDate, props.selected, isCurrentMonthData),
                label: item,
            };
        }
        return {
            displayLabel:item ,
            intent: getIntentForLabel(label.value.toString(), props.selected),
            label: item,
        };
    });
});

const chartData = computed(() => {
    ctx = (document.getElementById('cBarChart')  as HTMLCanvasElement )?.getContext("2d");
    return {
        labels: label.value,
        datasets:props.datasets.map((dataset:any) => { return {
            ...dataset,
            data:data.value,
            backgroundColor:dataset.backgroundColor ? constructBackground(ctx as CanvasRenderingContext2D, dataset.backgroundColor) : 'green',
        };
        }),
    }
});

const scales = computed(() => ({
    x: {
        grid:{
            drawOnChartArea:false,
            drawTicks: false,
        },
        ticks:{
            color:element.getPropertyValue('--color-neutral-5'),
            padding: 8,
            font: {
                size: 12,
                weight:400,
            },
            ...(props.xTickLabelCallback) && {callback: props.xTickLabelCallback },
        },
        border: {
            color: element.getPropertyValue('--color-neutral-2'),
        },
    },
    y: {
        beginAtZero: true,
        grid:{
            display:true,
            color: element.getPropertyValue('--color-neutral-2'),
        },
        border: {
            display:false,
        },
        ticks:{
            maxTicksLimit:props.maxTicksLimit,
            color:element.getPropertyValue('--color-neutral-5'),
            padding: 10,
            font: {
                size: 14,
                weight:600,
            },
            display: props?.dataObject?.length > 0,
            ...(props.yTickLabelCallback) && {callback: props.yTickLabelCallback },
        },
    },
}));

const options = computed(() => {
    return {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                displayColors: false,
                callbacks: {
                    label:  function(tooltipItem:TooltipItem<'bar'>) {
                        return '';
                    },
                    title: props.tooltipTitleCallback,
                },
                filter: function (tooltipItem:TooltipItem<'bar'>):boolean {
                    return tooltipItem.datasetIndex === 0;
                },
            },
        },
        scales: scales.value,
        onClick: (e:ChartEvent, chartEl:ActiveElement[]) => {
            emit('on:bar-item-click', e , chartEl);
        },
        onHover: (e:ChartEvent, chartEl:ActiveElement[]) => {
            const eventEl = e;
            if(chartEl.length === 1) {
                if(eventEl.native){
                    (eventEl.native!.target as HTMLElement)!.style.cursor = 'pointer';
                }
            }else {
                if(eventEl.native){
                    (eventEl.native!.target as HTMLElement)!.style.cursor = 'default';
                }
            }
            emit('on:bar-item-hover', e , chartEl);
        },
    };
});

const config = computed(() => {
    return {
        type: 'bar' as const,
        data: chartData.value,
        options: options.value,
    };
})

const destructChart = () => {
    if(chart){
        chart?.destroy();
        ctx = undefined;
    }
}

const constructChart = () => {
    const barChartEL = document.getElementById('cBarChart') as HTMLCanvasElement;
    destructChart();
    chart = new Chart(barChartEL, config.value );
    ctx = barChartEL.getContext("2d") as CanvasRenderingContext2D;
};

const computedScales = computed(() => {
    return props.scales;
});

type ChartBoxes = LayoutItem & {axis:string, ticks: Tick[]};

const getLabelsPosition = () => {
    const xAxis = (chart?.boxes as ChartBoxes[])?.find((x)=>x?.axis === 'x');
    if(xAxis){
        const {left, width, ticks  } = xAxis;
        const widthOfEachBar = width / ticks.length;
        navPositions.value = {
            marginLeft: props.showLeftChevron ? left-36 : left,
            distanceBetweenItems: widthOfEachBar,
        };
    }

    buttons.value = buttonContext.value;
}

const onResize = () => {
    getLabelsPosition();
    emit('on:resize');
}

onMounted(() => {
    if(props.scales){
        scales.value = {...scales.value , ...computedScales.value};
    }
    constructChart();
    getLabelsPosition();
    resizeObserver.value = new ResizeObserver(onResize);
    if(barChart.value && !navigator.userAgent.includes('Mobile')) {
        resizeObserver.value.observe(barChart.value as Element);
    }
});
onBeforeUnmount(() => {
    if(barChart.value) {
        resizeObserver.value?.unobserve(barChart.value as Element);
    }
    destructChart();
});

watch(() => props.dataObject, () => {
    constructChart();
    getLabelsPosition();
});

watch(() => props.selected, () => {
    getLabelsPosition();
});

const handleChevronClick = (direction:string) => {
    emit('on:chevron-click',direction)
}

const onTickLabelClick = (tickLabel: Date | string | number ) => {
    emit('on:tick-label-click', tickLabel);
}

</script>
<style scoped>
.c-bar-chart-wrapper {
  align-items: end;
}

.c-bar-chart-nav {
  display: flex;
  width: 100%;
}

.button-wrapper {
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.button-wrapper-div {
  padding: var(--s1);
  border-radius: var(--s3);
  width: 100%;
  text-align: center;
  max-width: var(--s8);
  max-height: var(--s8);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--speed-fast) var(--timing-ease-iq);
}

.button-wrapper p {
  transition: color var(--speed-fast) var(--timing-ease-iq);
}

.button-wrapper-div:hover {
  background: var(--color-primary-1);
  cursor: pointer;
}

.button-wrapper .primary-inverted {
  border: 1px solid var(--color-primary-2);
  color: var(--color-primary-4);
}

.button-wrapper .primary-inverted p {
  color: var(--color-primary-4);
}

.button-wrapper .primary {
  background: var(--color-primary-2);
}

.button-wrapper .primary p {
  color: var(--color-neutral-1);
}

.button-wrapper .neutral {
  color: var(--color-neutral-4);
}

.c-bar-nav-wrapper {
  display: flex;
  align-items: center;
  margin-top: 2px;
}

.c-nav-selection {
  line-height: var(--s6);
}
</style>
