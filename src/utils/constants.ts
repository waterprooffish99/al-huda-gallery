// Constants for Al Huda Gallery

export const SUPPORTED_LANGUAGES = {
  en: 'English',
  ur: 'Urdu',
  ar: 'Arabic',
  fa: 'Persian',
} as const;

export const PLATFORMS = {
  whatsapp: 'WhatsApp Business',
  instagram: 'Instagram DM',
  facebook: 'Facebook Messenger',
} as const;

export const DRESS_CATEGORIES = [
  'traditional',
  'modern',
  'wedding',
  'casual',
  'festive',
] as const;

export const DRESS_STATUSES = ['active', 'archived'] as const;