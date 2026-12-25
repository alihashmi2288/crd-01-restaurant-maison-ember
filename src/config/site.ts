/**
 * Site-wide configuration for Maison Ember — Wood-Fired Dining & Seasonal Kitchen.
 * Environment variables can override any default for white-label template customization.
 */

function env(key: string, fallback: string): string {
  const v = process.env[key];
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : fallback;
}

export const SITE_URL = env('NEXT_PUBLIC_SITE_URL', 'https://maisonember.example.com').replace(/\/$/, '');

export const siteConfig = {
  businessName: env('NEXT_PUBLIC_BUSINESS_NAME', 'Maison Ember'),
  brandWordPrimary: env('NEXT_PUBLIC_BRAND_WORD_PRIMARY', 'Maison'),
  brandWordSecondary: env('NEXT_PUBLIC_BRAND_WORD_SECONDARY', 'Ember'),
  tagline: 'Wood-Fired Dining & Seasonal Kitchen',
  titleSuffix: env('NEXT_PUBLIC_TITLE_SUFFIX', 'Wood-Fired Dining & Seasonal Kitchen · Austin, TX'),
  description: env(
    'NEXT_PUBLIC_SITE_DESCRIPTION',
    'Maison Ember is an intimate wood-fired dining room and seasonal kitchen in South Congress, Austin, serving hearth-roasted dishes, hand-ground spices, and cellar pairings.',
  ),
  keywords: env(
    'NEXT_PUBLIC_SITE_KEYWORDS',
    'Maison Ember, Austin fine dining, wood-fired restaurant, seasonal kitchen, South Congress dining, private dining Austin, tasting menu',
  )
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  phoneE164: env('NEXT_PUBLIC_PHONE_E164', '+15125550194'),
  phoneDisplay: env('NEXT_PUBLIC_PHONE_DISPLAY', '+1 (512) 555-0194'),
  whatsappDigits: env('NEXT_PUBLIC_WHATSAPP_DIGITS', '15125550194'),
  emailContact: env('NEXT_PUBLIC_EMAIL_CONTACT', 'reservations@maisonember.com'),
  orderUrl: env('NEXT_PUBLIC_ORDER_URL', '/#connect'),
  addressLine: env('NEXT_PUBLIC_ADDRESS_LINE', '1408 South Congress Ave'),
  addressCity: env('NEXT_PUBLIC_ADDRESS_CITY', 'Austin'),
  addressRegion: env('NEXT_PUBLIC_ADDRESS_REGION', 'TX'),
  addressStateName: env('NEXT_PUBLIC_ADDRESS_STATE_NAME', 'Texas'),
  addressPostal: env('NEXT_PUBLIC_ADDRESS_POSTAL', '78704'),
  addressCountry: env('NEXT_PUBLIC_ADDRESS_COUNTRY', 'US'),
  addressDisplay: env(
    'NEXT_PUBLIC_ADDRESS_DISPLAY',
    '1408 South Congress Ave, Austin, TX 78704',
  ),
  mapsLink: env(
    'NEXT_PUBLIC_MAPS_URL',
    'https://www.google.com/maps/search/?api=1&query=1408+South+Congress+Ave+Austin+TX+78704',
  ),
  latitude: parseFloat(env('NEXT_PUBLIC_GEO_LAT', '30.2496')),
  longitude: parseFloat(env('NEXT_PUBLIC_GEO_LNG', '-97.7495')),
  geoRegionMeta: env('NEXT_PUBLIC_GEO_REGION_META', 'US-TX'),
  geoPlacename: env('NEXT_PUBLIC_GEO_PLACENAME', 'Austin'),
  areaServedCity: env('NEXT_PUBLIC_AREA_SERVED_CITY', 'Austin'),
  areaServedMetro: env('NEXT_PUBLIC_AREA_SERVED_METRO', 'Greater Austin'),
  openingHoursSchema: env('NEXT_PUBLIC_OPENING_HOURS_SCHEMA', 'Tu-Su 17:00-22:30'),
  hoursLine1: env('NEXT_PUBLIC_HOURS_LINE1', 'Tuesday – Sunday'),
  hoursLine2: env('NEXT_PUBLIC_HOURS_LINE2', '5:00 PM – 10:30 PM (Closed Mon)'),
  servesCuisine: env('NEXT_PUBLIC_SERVES_CUISINE', 'Wood-Fired, Seasonal Kitchen, Contemporary Spiced')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  paymentAccepted: env('NEXT_PUBLIC_PAYMENT_METHODS', 'Credit Card, Debit Card, Apple Pay')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  social: {
    instagram: env('NEXT_PUBLIC_SOCIAL_INSTAGRAM', 'https://instagram.com'),
    facebook: env('NEXT_PUBLIC_SOCIAL_FACEBOOK', 'https://facebook.com'),
    x: env('NEXT_PUBLIC_SOCIAL_X', 'https://x.com'),
    tiktok: env('NEXT_PUBLIC_SOCIAL_TIKTOK', 'https://tiktok.com'),
    youtube: env('NEXT_PUBLIC_SOCIAL_YOUTUBE', 'https://youtube.com'),
  },
  twitterCreator: env('NEXT_PUBLIC_TWITTER_CREATOR', '@maisonemberatx'),
  themeColor: env('NEXT_PUBLIC_THEME_COLOR', '#1A1614'),
  schemaRatingValue: process.env.NEXT_PUBLIC_SCHEMA_RATING_VALUE?.trim() || '4.9',
  schemaReviewCount: process.env.NEXT_PUBLIC_SCHEMA_REVIEW_COUNT?.trim() || '428',
  agencyLine: 'Concept & Build by Creative Realm Designs · Customizable Template',
  agencyBadge: 'Customizable Demo · Creative Realm Designs',
};

export const sameAsSocial = [
  siteConfig.social.instagram,
  siteConfig.social.facebook,
].filter(Boolean);
