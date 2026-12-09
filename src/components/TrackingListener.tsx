"use client";

import { useEffect } from 'react';
import { trackEvent, getLinkLocation } from '@/lib/analytics';

export default function TrackingListener() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      const button = target.closest('button');
      
      if (!link && !button) return;

      const href = link?.getAttribute('href') || '';
      const linkUrl = href;
      const pagePath = window.location.pathname;
      const linkLocation = getLinkLocation(target);

      // Track call clicks (only on links)
      if (link && href.startsWith('tel:')) {
        trackEvent('call_click', {
          link_url: linkUrl,
          page_path: pagePath,
          link_location: linkLocation,
        });
      }

      // Track WhatsApp clicks (only on links)
      if (link && (href.includes('wa.me') || href.includes('api.whatsapp.com'))) {
        trackEvent('whatsapp_click', {
          link_url: linkUrl,
          page_path: pagePath,
          link_location: linkLocation,
        });
      }

      // Track Book Appointment clicks (on both links and buttons)
      const element = link || button;
      if (element) {
        const elementText = element.textContent?.toLowerCase() || '';
        const elementAriaLabel = element.getAttribute('aria-label')?.toLowerCase() || '';
        const isBookAppointment = 
          elementText.includes('book') && (elementText.includes('appointment') || elementText.includes('consultation')) ||
          elementAriaLabel.includes('book') && (elementAriaLabel.includes('appointment') || elementAriaLabel.includes('consultation'));

        if (isBookAppointment) {
          trackEvent('book_appointment_click', {
            link_url: linkUrl,
            page_path: pagePath,
            link_location: linkLocation,
          });
        }
      }
    };

    // Use capture phase for delegated event handling
    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  return null;
}
