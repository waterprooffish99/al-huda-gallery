/**
 * Home Page - Al Huda Gallery
 *
 * Features:
 * - Hero section with responsive images and CTA
 * - Latest collection showcase
 * - Multilingual support (4 languages)
 * - RTL-aware layout
 * - LCP optimized
 * - Dynamic SEO metadata
 */

import { generatePageMetadata } from '@/app/page-metadata';
import { getLocaleConfig } from '@/lib/i18n';
import { Locale } from '@/types/dress';
import HeroSection from '@/components/HeroSection';
import LatestCollection from '@/components/LatestCollection';

// Generate metadata for the home page
export async function generateMetadata(): Promise<any> {
  // Get the current locale (in a real app, this would come from the request)
  const locale: Locale = 'en'; // This would be dynamic in a real implementation

  return generatePageMetadata({
    locale,
    pageType: 'home',
    title: 'Al Huda Gallery - Women\'s Balochi Dresses',
    description: 'Authentic Balochi dresses for women - Traditional and modern designs',
    keywords: 'Balochi dresses, Pakistani fashion, traditional clothing, women\'s wear, ethnic fashion, Pakistani dresses'
  });
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LatestCollection />
    </>
  );
}
