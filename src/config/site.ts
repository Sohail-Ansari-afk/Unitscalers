/**
 * Centralized site configuration for UnitScalers.
 */
export interface DemoClip {
  id: string;
  step: string;
  title: string;
  duration: string;
  summary: string;
  src: string;
  poster: string;
}

export const SITE_CONFIG = {
  brandName: 'UnitScalers',
  siteUrl: 'https://unitscalers.com',
  email: 'official@unitscalers.com',
  calendlyUrl: 'https://calendly.com/unitscalers/30min',
  demoClips: [
    {
      id: 'enquiry-to-quote',
      step: '01',
      title: 'Enquiry to quote',
      duration: '0:04',
      summary: 'See a customer enquiry turn into an approved job — with automatic replies and follow-ups turned off.',
      src: '/videos/enquiry-to-quote.mp4',
      poster: '/videos/enquiry-to-quote-poster.jpg',
    },
    {
      id: 'job-scheduler',
      step: '02',
      title: 'Job scheduler & phone view',
      duration: '0:24',
      summary: 'Schedule a job onto the team board, switch to the technician’s phone view, report a delay, and mark jobs done.',
      src: '/videos/job-scheduler.mp4',
      poster: '/videos/job-scheduler-poster.jpg',
    },
  ] as DemoClip[],
} as const;

export function getBookingHref(): string {
  return SITE_CONFIG.calendlyUrl.trim() || '/contact#book-call';
}

export function isExternalBooking(): boolean {
  return Boolean(SITE_CONFIG.calendlyUrl.trim());
}
