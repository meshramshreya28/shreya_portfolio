// Sends a named event to Vercel Web Analytics, for example when someone sends an enquiry.
// Does nothing while working locally or if analytics is blocked.
// Note: Vercel shows custom events on its paid plans; page visits are counted on every plan.
export function track(name, data) {
    try {
        window.va?.('event', { name, ...(data && { data }) });
    } catch {
        // analytics must never break the page
    }
}