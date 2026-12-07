const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://www.azip.lk');

export const SITE_URL = rawSiteUrl.replace(/\/$/, '');

export const SITE_NAME = 'AZIP.lk';
export const STORE_BRAND_NAME = 'AZIP Store';
export const DEFAULT_OG_IMAGE = '/azip-logo.png';
