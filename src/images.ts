/*
 * Central image asset mapping for REZ1.
 * Every major image slot has its own unique local file in /public — no
 * remote URLs, no duplicates. To replace a photo, overwrite the file at
 * the listed path (keep the name, keep lowercase, keep .webp).
 */

export interface ImageAsset {
  /** Root-relative path to the file in /public (works in dev + build) */
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export const images = {
  homeHero: {
    src: '/images/hero/home-hero.webp',
    alt: 'Elegant salon interior showcased on Rez1 Info for personal care discovery',
    width: 1400,
    height: 913,
  },
  homeIntroMain: {
    src: '/images/hero/home-intro-main.webp',
    alt: 'Warm salon reception counter welcoming customers and showcasing services on Rez1',
    width: 1200,
    height: 801,
  },
  homeIntroOverlay: {
    src: '/images/hero/home-intro-overlay.webp',
    alt: 'Hairstylist providing a salon styling service to a client',
    width: 640,
    height: 959,
  },
  homeCustomerPreview: {
    src: '/images/customers/home-customer-preview.webp',
    alt: 'Stylist preparing a hair treatment for a salon customer',
    width: 1200,
    height: 1800,
  },
  homeOwnerPreview: {
    src: '/images/salon-owners/home-owner-preview.webp',
    alt: 'Salon owner greeting a customer at a modern salon reception area',
    width: 1200,
    height: 800,
  },
  homeCapabilityDiscovery: {
    src: '/images/hero/capability-discovery.webp',
    alt: 'Men’s grooming and barber salon interior available to discover on Rez1',
    width: 640,
    height: 427,
  },
  homeCapabilityServices: {
    src: '/images/hero/capability-services.webp',
    alt: 'Hairstylist cutting hair in a unisex salon listed on Rez1',
    width: 640,
    height: 960,
  },
  homeCapabilityAppointments: {
    src: '/images/hero/capability-appointments.webp',
    alt: 'Receptionist welcoming a customer for a scheduled salon appointment',
    width: 640,
    height: 427,
  },
  homeCapabilityBooking: {
    src: '/images/hero/capability-booking.webp',
    alt: 'Modern beauty salon interior ready for customer bookings through Rez1',
    width: 640,
    height: 432,
  },
  customersHero: {
    src: '/images/customers/customers-hero.webp',
    alt: 'Customer welcomed at a participating salon reception desk',
    width: 1400,
    height: 933,
  },
  customersProfilesMain: {
    src: '/images/customers/customers-profiles-main.webp',
    alt: 'Client receiving a professional hair colour service at a salon',
    width: 1200,
    height: 1800,
  },
  customersProfilesOverlay: {
    src: '/images/customers/customers-profiles-overlay.webp',
    alt: 'Stylist applying hair colour in a bright salon',
    width: 640,
    height: 960,
  },
  ownersHero: {
    src: '/images/salon-owners/owners-hero.webp',
    alt: 'Contemporary salon interior showcased by a business owner on Rez1',
    width: 1400,
    height: 778,
  },
  ownersPresence: {
    src: '/images/salon-owners/owners-business-presence.webp',
    alt: 'Backwash station and product display inside a participating salon',
    width: 1200,
    height: 801,
  },
  ownersServices: {
    src: '/images/salon-owners/owners-services.webp',
    alt: 'Hairdresser performing a precision haircut for a salon client',
    width: 1200,
    height: 1800,
  },
  aboutHero: {
    src: '/images/about/about-hero.webp',
    alt: 'Modern beauty and wellness salon interior featured on Rez1 Info',
    width: 1400,
    height: 934,
  },
  aboutSupporting: {
    src: '/images/about/about-supporting.webp',
    alt: 'Salon backwash station with contemporary wash basins',
    width: 1200,
    height: 801,
  },
  aboutSecondOverlay: {
    src: '/images/about/about-second-overlay.webp',
    alt: 'Spacious beauty salon interior with styling chairs',
    width: 640,
    height: 427,
  },
  aboutReception: {
    src: '/images/about/about-reception.webp',
    alt: 'Salon receptionist assisting a customer at the front desk',
    width: 1200,
    height: 800,
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
