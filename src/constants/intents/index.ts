export const enum AppIntents {
    info = 'info',
    default = 'default',
    primaryInverted = 'primary-inverted',
    primary = 'primary',
    secondary = 'secondary',
    critical = 'critical',
    criticalInverted = 'critical-inverted',
    warning = 'warning',
    success = 'success',
    neutral = 'neutral'
}

// Remove once all components are converted to Script setup
export const AppIntentsConstants = {
    info: 'info',
    default: 'default',
    primaryInverted: 'primary-inverted',
    primary: 'primary',
    secondary: 'secondary',
    critical: 'critical',
    warning: 'warning',
    success: 'success',
    neutral: 'neutral'
}

export const baseIntents = [
    AppIntents.info, AppIntents.primary,
    AppIntents.critical, AppIntents.warning,
    AppIntents.success, AppIntents.default
];

export default AppIntents;

export type AppIntentsEnum = typeof AppIntents[keyof typeof AppIntents];
