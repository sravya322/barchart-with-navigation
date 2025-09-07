import {
    addDays,
} from 'date-fns'
const today = new Date();
export const dataObjectJson = [
    {
        data : 1660,
        label : today,
    },
    {
        data : 566,
        label : addDays(today as Date, 2),
    }, {
        data : 364,
        label :  addDays(today as Date, 4),
    }, {
        data : 98,
        label :  addDays(today as Date, 6),
    }, {
        data : 1060,
        label : addDays(today as Date, 8),
    }, {
        data : 67,
        label : addDays(today as Date, 10),
    }, {
        data : 645,
        label : addDays(today as Date, 12),
    }, {
        data : 50,
        label : addDays(today as Date, 14),
    }, {
        data : 60,
        label : addDays(today as Date, 16),
    }, {
        data : 760,
        label : addDays(today as Date, 18),
    }, {
        data : 10,
        label : addDays(today as Date, 20),
    }, {
        data : 675,
        label : addDays(today as Date, 22),
    }, {
        data : 90,
        label : addDays(today as Date, 24),
    }, {
        data : 80,
        label : addDays(today as Date, 26),
    },
    {
        data : 80,
        label : addDays(today as Date, 28),
    },
    {
        data : 80,
        label : addDays(today as Date, 30),
    }
];
