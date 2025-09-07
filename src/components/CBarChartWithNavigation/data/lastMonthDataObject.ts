import {
    subDays,
} from 'date-fns'
const today = new Date();
export const lastDataObjectJson = [
    {
        data : 1,
        label : subDays(today as Date, 30),
    },
    {
        data : .10,
        label : subDays(today as Date, 28),
    },
    {
        data : 1,
        label : subDays(today as Date, 26),
    },
    {
        data : .56,
        label : subDays(today as Date, 24),
    }, {
        data : .34,
        label : subDays(today as Date, 22),
    }, {
        data : .98,
        label : subDays(today as Date, 20),
    }, {
        data : 2.3,
        label : subDays(today as Date, 18),
    }, {
        data : 6.7,
        label : subDays(today as Date, 16),
    }, {
        data : 4.5,
        label : subDays(today as Date, 14),
    }, {
        data : 4.5,
        label : subDays(today as Date, 12),
    }, {
        data : 4.5,
        label : subDays(today as Date, 10),
    }, {
        data : 4.5,
        label : subDays(today as Date, 8),
    }, {
        data : 1.0,
        label : subDays(today as Date, 6),
    }, {
        data : 5.4,
        label : subDays(today as Date, 4),
    }, {
        data : 9.0,
        label : subDays(today as Date, 2),
    }, {
        data : 8.0,
        label : today
    }
];
