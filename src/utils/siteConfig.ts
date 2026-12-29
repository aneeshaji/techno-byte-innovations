/**
 * Single source of truth for the business's public identity + contact facts.
 * Used across the site for display and for SEO structured data.
 */

export const SITE_NAME = 'Technobyte Innovations';
export const SITE_URL = 'https://technobyteinnovations.in';
export const SITE_TAGLINE = 'Software Development Company in Trivandrum, Kerala';
export const SITE_DESCRIPTION =
  'Technobyte Innovations is a software development company in Trivandrum, Kerala building web applications, mobile apps, cloud solutions, and AI/ML systems for clients across India and worldwide.';

export const CONTACT_EMAIL = 'enquiries@technobyteinnovations.in';
export const PHONE_DISPLAY = '+91 99950 64344';
export const PHONE_E164 = '+919995064344';
export const PHONE_TEL = `tel:${PHONE_E164}`;
export const WHATSAPP_NUMBER = '919995064344';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello Technobyte Innovations! I'd like to discuss a project."
)}`;

export const ADDRESS_LOCALITY = 'Thiruvananthapuram';
export const ADDRESS_REGION = 'Kerala';
export const ADDRESS_COUNTRY = 'IN';
export const AREA_SERVED = 'IN';

// International reach configuration
export const INTERNATIONAL_SERVE = true;
export const SERVE_TIMEZONES = ['UTC-5', 'UTC', 'UTC+1', 'UTC+5:30', 'UTC+8', 'UTC+10'];
export const CURRENCIES_SUPPORTED = ['USD', 'EUR', 'GBP', 'INR'];
export const CLIENT_LOCATIONS = ['North America', 'Europe', 'Middle East', 'Australia', 'Asia'];
