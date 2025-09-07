import {
    addDays, subDays,
} from 'date-fns'
const today = new Date();
export const dataObjectSlicedJson = [
    {
        data : 10,
        label : today,
    },
    {
        data : 56,
        label : addDays(today as Date, 2),
    }, {
        data : 34,
        label :  addDays(today as Date, 4),
    }, {
        data : 98,
        label :  addDays(today as Date, 6),
    }, {
        data : 100,
        label : addDays(today as Date, 8),
    }, {
        data : 67,
        label : addDays(today as Date, 10),
    }, {
        data : 45,
        label : addDays(today as Date, 12),
    }
];

export const nextDataObjectSlicedJson = [
    {
        data : 10,
        label : today,
    },
    {
        data : 0.1,
        label : addDays(today as Date, 14),
    }, {
        data : 0.5,
        label :  addDays(today as Date, 16),
    }, {
        data : 9,
        label :  addDays(today as Date, 18),
    }, {
        data : 2,
        label : addDays(today as Date, 20),
    }, {
        data : 6,
        label : addDays(today as Date, 22),
    }, {
        data : 4,
        label : addDays(today as Date, 24),
    }
];

export const lastDataObjectSlicedJson = [
    {
        data : 100000,
        label : today,
    },
    {
        data : 5600,
        label : subDays(today as Date, 14),
    }, {
        data : 304,
        label :  subDays(today as Date, 16),
    }, {
        data : 98,
        label :  subDays(today as Date, 18),
    }, {
        data : 1000,
        label : subDays(today as Date, 20),
    }, {
        data : 6,
        label : subDays(today as Date, 22),
    }, {
        data : 455,
        label : subDays(today as Date, 24),
    }
];

