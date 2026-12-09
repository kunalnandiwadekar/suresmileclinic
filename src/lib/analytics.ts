declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export interface EventParams {
  link_url: string;
  page_path: string;
  link_location: 'navbar' | 'hero' | 'footer' | 'blog' | 'service' | 'other';
}

export function trackEvent(eventName: string, params: EventParams): void {
  if (typeof window === 'undefined') return;
  
  // Standard gtag queue fallback - uses real arguments object
  function gtagQueue() {
    // eslint-disable-next-line prefer-rest-params
    (window.dataLayer = window.dataLayer || []).push(arguments);
  }
  
  const gtag = window.gtag || gtagQueue;
  gtag('event', eventName, params);
}

export function getLinkLocation(element: HTMLElement): 'navbar' | 'hero' | 'footer' | 'blog' | 'service' | 'other' {
  // Check if element or its parents have data-location attribute
  const closestWithLocation = element.closest('[data-location]');
  if (closestWithLocation) {
    const location = closestWithLocation.getAttribute('data-location');
    if (location && ['navbar', 'hero', 'footer', 'blog', 'service'].includes(location)) {
      return location as any;
    }
  }
  
  // Fallback detection based on common selectors
  const navbar = element.closest('nav, [role="navigation"]');
  if (navbar) return 'navbar';
  
  const hero = element.closest('section[class*="hero"], [class*="Hero"]');
  if (hero) return 'hero';
  
  const footer = element.closest('footer');
  if (footer) return 'footer';
  
  const blog = element.closest('[class*="blog"], #blog');
  if (blog) return 'blog';
  
  const service = element.closest('[class*="service"], [class*="Service"]');
  if (service) return 'service';
  
  return 'other';
}
