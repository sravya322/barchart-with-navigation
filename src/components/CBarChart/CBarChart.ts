import {AppIntents} from "../../constants";
import {isSameMonth} from "date-fns";

export const getIntentForDateLabel = (date:Date , fadeOutFutureDate:boolean, selected:string | Date | undefined , isCurrentMonthData:boolean) => {
    const today =  new Date();

    if(date.toDateString() === (selected as Date)?.toDateString()){
        return AppIntents.primary;
    }
    if(date.toDateString() === today.toDateString()){
        return AppIntents.primaryInverted;
    }
    if(fadeOutFutureDate && isCurrentMonthData && (!isSameMonth(date, today))){
        return AppIntents.neutral;
    }
    return AppIntents.secondary
}


export const getIntentForLabel = (buttonLabel:string , selected:string | Date | undefined) => {
    if(buttonLabel === selected){
        return AppIntents.primary;
    }
    return AppIntents.secondary
}

export const linearGradientBackground = (ctx:CanvasRenderingContext2D, colorArray : {stop:number , color:string}[] ) => {
    const gradientStroke = ctx.createLinearGradient(0, 0, 0, 300);
    colorArray?.forEach(function (item:{stop:number, color:string}) {
        gradientStroke.addColorStop(item.stop, item.color);
    });
    return gradientStroke;
};

export const constructBackground = (ctx:CanvasRenderingContext2D, background: string | string [] | {stop:number , color:string}[][]) => {
    if(typeof background === 'string') {
        return background
    }
    if(typeof background === 'object') {
        return background?.map((item: string | {stop:number , color:string}[]) => {
            if (typeof item === "object") {
                return linearGradientBackground(ctx,item);
            }
            return item;
        });
    }
};


