<template>
  <div class="c-bar-chart-with-nav">
    <c-bar-chart
      :data-object="dataObject"
      @on:chevron-click="onChevronClick"
      :datasets="datasets"
      :y-tick-label-callback="yTickLabel"
      :x-tick-label-callback="xTickLabelCallback"
      :tooltip-title-callback="tooltipTitle"
      :bar-chart-height="200"
      :linear-gradient-background="linearGradientBackground"
      :fade-out-gradient-background="fadeOutGradientBackground"
      @on:bar-item-click="onBarItemClick"
      @on:tick-label-click="onTickLabelClick"
      :selected="selectedDate"
      :has-navigation="true"
      @on:resize="onResize"
      :fade-out-future-date="fadeOutFutureDate"
      :height="height"
      :width="width"
      :show-left-chevron="showLeftChevron"
      :show-right-chevron="showRightChevron"
    />
  </div>
</template>

<script lang="ts" setup>
import { CBarChart } from '../index';
import {
    ActiveElement,
    CategoryScale,
    ChartEvent,
    TooltipItem,
    TooltipModel
} from "chart.js";
import {computed, defineProps, ref, watch, withDefaults} from "vue";
import {cs, da, de, enGB, es, fi, fr, it, nb, nl, sv} from "date-fns/esm/locale";
import {useAppLocalisation} from "../../composable/localisation";
import {isSameMonth} from "date-fns";

type chartDataObject  = {
    data:string | number,
    label:string | Date,
}

interface CBarChartNavProps  {
    locale?:string,
    linearGradientBackground?:{stop:number, color:string}[],
    fadeOutGradientBackground?:{stop:number, color:string}[],
    dateToHighlight?:Date,
    fadeOutFutureDate?:boolean,
    dataObject:chartDataObject[],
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
    hoverBackgroundColor: '#4c6e5d'
});


const selectedDate = ref<Date | undefined>(props.dateToHighlight);
const {getApplicationLocale} = useAppLocalisation();
const availableLocales = { it, fr, de, es, en: enGB, cs, da, no: nb, nl, fi, sv };
const isMobile = navigator.userAgent.includes('Mobile');

const element =window.getComputedStyle(document.documentElement);
const emit = defineEmits(['on-chevron-click', 'on-resize', 'on-bar-item-click', 'on-tick-label-click']);

const yTickLabel = props.yTickLabelCallback ? props.yTickLabelCallback : function (value: number| string) {
    return value;
};

const xTickLabelCallback = function(this:CategoryScale , value:number) {
    const days =dayLabels.value;
    const date = new Date(this.getLabelForValue(value)) as Date;
    return days[date.getDay()];
}

const tooltipTitle = props.tooltipTitleCallback ? props.tooltipTitleCallback : function(this:TooltipModel<'bar'>, tooltipItem: TooltipItem<'bar'>[]) {
    return props.tooltipText  + tooltipItem[0].raw;
}

const background = computed(() => {
    const today = new Date();
    const hasCurrentMonthData =  props.dataObject?.some((e) => new Date(e.label).toDateString() === new Date().toDateString());
    return props.dataObject?.map((dataObj:chartDataObject) => {
        if(hasCurrentMonthData && !isSameMonth(new Date(dataObj.label), today) && props.fadeOutFutureDate) {
            return props.fadeOutGradientBackground;
        }
        return props.linearGradientBackground;
    });
});

const dayLabels = computed(() => {
    const localeCodeToUse = props.locale ?? getApplicationLocale();
    const locale = availableLocales[localeCodeToUse as keyof typeof availableLocales];
    return [...Array(7).keys()].map(i => locale.localize?.day(i, {width: 'short'}));
});


const datasets = computed(() => [{
    borderWidth: 0,
    backgroundColor: background.value,
    maxBarThickness: 30,
    borderRadius: 2,
    label:'1',
    xAxisID: 'x',
    hoverBackgroundColor : props.hoverBackgroundColor,
}]);


const onChevronClick = (direction:string) => {
    emit('on-chevron-click', direction);
}

const onBarItemClick = (e:ChartEvent, chartEl:ActiveElement[]) => {
    const index = (chartEl[0] ) ?.index;
    if(index !== undefined){
        const label = props.dataObject[index]?.label as Date;
        if(!isMobile) {
            selectedDate.value = new Date(label);
        }
        emit('on-bar-item-click', label);
    }
};

const onTickLabelClick = (label:Date | string) => {
    selectedDate.value = new Date(label);
    emit('on-tick-label-click', label);
};

const onResize = () => {
    emit('on-resize');
}

watch(() => props.dateToHighlight , (newValue) => {
    selectedDate.value = newValue;
});
</script>

