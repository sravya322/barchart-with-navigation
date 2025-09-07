import {
    addDays,
} from 'date-fns'
const today = new Date();
export const nextDataObjectJson = [
    {
        data : 10,
        label : addDays(today as Date, 30),
    },
    {
        data : 56,
        label : addDays(today as Date, 32),
    }, {
        data : 34,
        label : addDays(today as Date, 34),
    }, {
        data : 98,
        label : addDays(today as Date, 36),
    }, {
        data : 23,
        label : addDays(today as Date, 38),
    }, {
        data : 67,
        label : addDays(today as Date, 40),
    }, {
        data : 45,
        label : addDays(today as Date, 42),
    }, {
        data : 45,
        label : addDays(today as Date, 44),
    }, {
        data : 45,
        label : addDays(today as Date, 46),
    }, {
        data : 45,
        label : addDays(today as Date, 48),
    }, {
        data : 10,
        label : addDays(today as Date, 50),
    }, {
        data : 54,
        label : addDays(today as Date, 52),
    }, {
        data : 90,
        label : addDays(today as Date, 54),
    }, {
        data : 80,
        label : addDays(today as Date, 56),
    }
];
