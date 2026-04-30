/**
 * Dynamic Meta Tags Generator for Al Huda Gallery
 *
 * Generates localized meta tags (Title, Description, OpenGraph) for every page
 */

import { Locale } from '@/types/dress';
import { t } from '@/lib/i18n';

export interface MetaTags {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  canonicalUrl: string;
  languageAlternates: Array<{ hrefLang: string; href: string }>;
}

interface PageMetaConfig {
  locale: Locale;
  pageType: 'home' | 'collections' | 'dressDetail' | 'about' | 'contact' | 'search' | 'checkout';
  title?: string;
  description?: string;
  keywords?: string;
  dressId?: string;
  searchQuery?: string;
  category?: string;
  baseUrl: string;
}

export function generateMetaTags(config: PageMetaConfig): MetaTags {
  const { locale, pageType, title, description, keywords, dressId, searchQuery, category, baseUrl } = config;

  // Base values
  let pageTitle = '';
  let pageDescription = '';
  let pageKeywords = 'Balochi dresses, Pakistani fashion, traditional clothing, women\'s wear, ethnic fashion';
  let ogImage = `${baseUrl}/images/og-image.jpg`;
  let ogUrl = baseUrl;
  let canonicalUrl = baseUrl;

  // Generate page-specific content
  switch (pageType) {
    case 'home':
      pageTitle = t('brandName', locale) + ' - ' + t('brandTagline', locale);
      pageDescription = t('heroSubtitle', locale);
      ogImage = `${baseUrl}/images/home-og.jpg`;
      break;

    case 'collections':
      if (category) {
        // Create a mapping for category translations to avoid dynamic key issues
        const categoryKey = `category${category.charAt(0).toUpperCase() + category.slice(1)}`;
        const categoryTranslationMap: Record<string, string> = {
          'categoryCasual': t('categoryCasual', locale),
          'categoryFestive': t('categoryFestive', locale),
          'categoryBridal': t('categoryBridal', locale),
          'categoryTraditional': t('categoryTraditional', locale),
          'categoryModern': t('categoryModern', locale),
        };
        const categoryTitle = categoryTranslationMap[categoryKey as keyof typeof categoryTranslationMap] || categoryKey;

        pageTitle = `${categoryTitle} - ${t('collections', locale)} - ${t('brandName', locale)}`;
        pageDescription = `${t('collectionsSubtitle', locale)} - ${categoryTitle}`;
      } else {
        pageTitle = `${t('collections', locale)} - ${t('brandName', locale)}`;
        pageDescription = t('collectionsSubtitle', locale);
      }
      ogImage = `${baseUrl}/images/collections-og.jpg`;
      break;

    case 'dressDetail':
      if (title) {
        pageTitle = `${title} - ${t('brandName', locale)}`;
        pageDescription = description || `${t('viewDressDetails', locale)} - ${t('brandTagline', locale)}`;
        ogImage = `${baseUrl}/images/dresses/${dressId}-og.jpg`; // This should be the dress image
      }
      canonicalUrl = `${baseUrl}/collections/${dressId}`;
      ogUrl = canonicalUrl;
      break;

    case 'about':
      pageTitle = `${t('about', locale)} - ${t('brandName', locale)}`;
      pageDescription = t('footerTagline', locale);
      ogImage = `${baseUrl}/images/about-og.jpg`;
      break;

    case 'contact':
      pageTitle = `${t('contact', locale)} - ${t('brandName', locale)}`;
      pageDescription = t('whatsappMessage', locale);
      ogImage = `${baseUrl}/images/contact-og.jpg`;
      break;

    case 'search':
      if (searchQuery) {
        pageTitle = `${t('searchResultsFor', locale)} "${searchQuery}" - ${t('brandName', locale)}`;
        pageDescription = `${t('searchResultsFor', locale)} "${searchQuery}" ${t('collectionsSubtitle', locale)}`;
        ogImage = `${baseUrl}/images/search-og.jpg`;
        ogUrl = `${baseUrl}/search?q=${encodeURIComponent(searchQuery)}`;
        canonicalUrl = ogUrl;
      } else {
        pageTitle = `${t('searchLabel', locale)} - ${t('brandName', locale)}`;
        pageDescription = t('searchPlaceholder', locale);
        ogImage = `${baseUrl}/images/search-og.jpg`;
      }
      break;

    case 'checkout':
      pageTitle = `${t('checkoutTitle', locale)} - ${t('brandName', locale)}`;
      pageDescription = t('checkoutSubtitle', locale);
      ogImage = `${baseUrl}/images/checkout-og.jpg`;
      break;

    default:
      pageTitle = t('brandName', locale);
      pageDescription = t('brandTagline', locale);
  }

  // Add page-specific keywords
  if (keywords) {
    pageKeywords += `, ${keywords}`;
  }

  // Add category-specific keywords
  if (category) {
    const categoryKey = `category${category.charAt(0).toUpperCase() + category.slice(1)}`;
    const categoryTranslationMap: Record<string, string> = {
      'categoryCasual': t('categoryCasual', locale),
      'categoryFestive': t('categoryFestive', locale),
      'categoryBridal': t('categoryBridal', locale),
      'categoryTraditional': t('categoryTraditional', locale),
      'categoryModern': t('categoryModern', locale),
    };
    const categoryTitle = categoryTranslationMap[categoryKey as keyof typeof categoryTranslationMap] || categoryKey;
    pageKeywords += `, ${categoryTitle}`;
  }

  // Generate language alternates for multilingual support
  const languageAlternates = [
    { hrefLang: 'en', href: `${baseUrl.replace(/\/[a-z]{2}(?=\/|$)/, '')}/en` },
    { hrefLang: 'ur', href: `${baseUrl.replace(/\/[a-z]{2}(?=\/|$)/, '')}/ur` },
    { hrefLang: 'ar', href: `${baseUrl.replace(/\/[a-z]{2}(?=\/|$)/, '')}/ar` },
    { hrefLang: 'fa', href: `${baseUrl.replace(/\/[a-z]{2}(?=\/|$)/, '')}/fa` },
    { hrefLang: 'x-default', href: baseUrl }
  ];

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: pageKeywords,
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogImage,
    ogUrl,
    ogType: pageType === 'home' ? 'website' : 'article',
    twitterCard: 'summary_large_image',
    twitterTitle: pageTitle,
    twitterDescription: pageDescription,
    twitterImage: ogImage,
    canonicalUrl,
    languageAlternates
  };
}

// Function to generate meta tags as React Head components
export function generateMetaTagsHead(meta: MetaTags) {
  const headElements = [];

  // Title
  headElements.push(<title key="title">{meta.title}</title>);

  // Meta tags
  headElements.push(<meta key="description" name="description" content={meta.description} />);
  headElements.push(<meta key="keywords" name="keywords" content={meta.keywords} />);
  headElements.push(<meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />);

  // Open Graph tags
  headElements.push(<meta key="og:title" property="og:title" content={meta.ogTitle} />);
  headElements.push(<meta key="og:description" property="og:description" content={meta.ogDescription} />);
  headElements.push(<meta key="og:image" property="og:image" content={meta.ogImage} />);
  headElements.push(<meta key="og:url" property="og:url" content={meta.ogUrl} />);
  headElements.push(<meta key="og:type" property="og:type" content={meta.ogType} />);
  headElements.push(<meta key="og:site_name" property="og:site_name" content="Al Huda Gallery" />);

  // Twitter tags
  headElements.push(<meta key="twitter:card" name="twitter:card" content={meta.twitterCard} />);
  headElements.push(<meta key="twitter:title" name="twitter:title" content={meta.twitterTitle} />);
  headElements.push(<meta key="twitter:description" name="twitter:description" content={meta.twitterDescription} />);
  headElements.push(<meta key="twitter:image" name="twitter:image" content={meta.twitterImage} />);

  // Canonical URL
  headElements.push(<link key="canonical" rel="canonical" href={meta.canonicalUrl} />);

  // Language alternates
  meta.languageAlternates.forEach(alternate => {
    headElements.push(<link key={`alternate-${alternate.hrefLang}`} rel="alternate" hrefLang={alternate.hrefLang} href={alternate.href} />);
  });

  return headElements;
}