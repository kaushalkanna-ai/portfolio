/**
 * Detects user motion preferences so page transitions and smooth scrolling
 * respect reduced-motion settings.
 */
export const detectPerformance = () => {
    const prefersReducedMotion =
        typeof window !== 'undefined' &&
        Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

    let animationsDisabled = false;
    try {
        animationsDisabled = typeof localStorage !== 'undefined' && localStorage.getItem('disableAnimations') === 'true';
    } catch {
        animationsDisabled = false;
    }

    return {
        prefersReducedMotion,
        animationsDisabled
    };
};
