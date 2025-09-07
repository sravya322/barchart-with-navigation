<template>
  <c-bar-chart-with-navigation
    :data-object="dataObject"
    :locale="locale"
    :linear-gradient-background="linearGradientBackground"
    :fade-out-gradient-background="fadeOutGradientBackground"
    :date-to-highlight="dateToHighlight"
    :fade-out-future-date="fadeOutFutureDate"
    :height="height"
    :width="width"
    :tooltip-text="tooltipText"
    :show-left-chevron="true"
    :show-right-chevron="true"
    :y-tick-label-callback="yTickLabelCallback"
    :tooltip-title-callback="tooltipTitleCallback"
    :max-ticks-limit="maxTicksLimit"
    :hover-background-color="hoverBackgroundColor"
    @on-chevron-click="onChevronClick"
    @on-tick-label-click="onBarItemClick"
  />
  <div>
    {{message}}
  </div>
</template>
<script setup lang="ts">
import CBarChartWithNavigation from './index.vue'
import { dataObjectJson } from './data/dataObject';
import { lastDataObjectJson } from './data/lastMonthDataObject';
import { nextDataObjectJson } from './data/NextMonthDataObject';
import {
    dataObjectSlicedJson,
    nextDataObjectSlicedJson,
    lastDataObjectSlicedJson
} from './data/dataObjectSliced';
import {computed, defineProps, ref, withDefaults} from "vue";
import type { TooltipItem, TooltipModel } from "chart.js/dist/types";

interface CBarChartNavProps  {
    locale?:string,
    linearGradientBackground?:{stop:number, color:string}[],
    fadeOutGradientBackground?:{stop:number, color:string}[],
    dateToHighlight?:Date,
    fadeOutFutureDate?:boolean,
    height?:number,
    width?:number,
    tooltipText?:string,
    showLeftChevron?:boolean,
    showRightChevron?:boolean,
    yTickLabelCallback?:(value: number |  string | Date) => string,
    tooltipTitleCallback?:(this:TooltipModel<'bar'>, tooltipItems:TooltipItem<'bar'>[]) => string | string [] | void,
    maxTicksLimit?: number,
    hoverBackgroundColor?: string
}

const props = withDefaults(defineProps<CBarChartNavProps>(),{
    locale: undefined,
    dataObject: undefined,
    tooltipText : '',
    showLeftChevron: false,
    showRightChevron:false,
    maxTicksLimit: 6,
    hoverBackgroundColor: '#4c6e5d',
});


const isMobile = computed(() => navigator.userAgent.includes('Mobile') );
const dataObject = ref(isMobile.value ? dataObjectSlicedJson : dataObjectJson);
const message = ref();
const onChevronClick = (direction:string) => {
    if(direction=== 'right') {
        dataObject.value = isMobile.value ? nextDataObjectSlicedJson : nextDataObjectJson;
    }else {
        dataObject.value = isMobile.value ? lastDataObjectSlicedJson : lastDataObjectJson;
    }
}

const onBarItemClick = (date:Date) => {
  message.value = date;
}
</script>
