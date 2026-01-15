export const formatWhatsapp = (value: string) => {
    if (!value) return '';

    const numbers = value.replace(/\D/g, '');
    const limit = 11;
    const v = numbers.slice(0, limit);

    if (v.length > 10) return v.replace(/^(\d\d)(\d{5})(\d{4}).*/, '($1) $2-$3');
    if (v.length > 6) return v.replace(/^(\d\d)(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    if (v.length > 2) return v.replace(/^(\d\d)(\d{0,5}).*/, '($1) $2');
    return v;
};

export const trackEvent = (action: string, params: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', action, params);
    } else {
        console.log('Event tracked:', action, params);
    }
};
