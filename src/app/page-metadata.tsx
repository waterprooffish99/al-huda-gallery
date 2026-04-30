// src/app/page-metadata.tsx
import { Metadata } from 'next';
import { Locale } from '@/types/dress';
import { generateMetaTags, MetaTags } from '@/lib/meta-tags';

interface PageMetadataProps {
  locale: Locale;
  pageType: 'home' | 'collections' | 'dressDetail' | 'about' | 'contact' | 'search' | 'checkout';
  title?: string;
  description?: string;
  keywords?: string;
  dressId?: string;
  searchQuery?: string;
  category?: string;
}

export function generatePageMetadata(props: PageMetadataProps): Metadata {
  const { locale, pageType, title, description, keywords, dressId, searchQuery, category } = props;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alhudagallery.com';

  const metaTags = generateMetaTags({
    locale,
    pageType,
    title,
    description,
    keywords,
    dressId,
    searchQuery,
    category,
    baseUrl
  });

  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
    openGraph: {
      title: metaTags.ogTitle,
      description: metaTags.ogDescription,
      url: metaTags.ogUrl,
      siteName: 'Al Huda Gallery',
      images: [
        {
          url: metaTags.ogImage,
          width: 1200,
          height: 630,
          alt: metaTags.title,
        },
      ],
      locale: locale,
      type: metaTags.ogType as 'website' | 'article' | 'profile' | 'book' | 'music.song' | 'music.album' | 'music.playlist' | 'music.radio_station' | 'video.movie' | 'video.episode' | 'video.tv_show' | 'video.other' || 'website',
    },
    twitter: {
      card: metaTags.twitterCard as 'summary' | 'summary_large_image' | 'player' | 'app' || 'summary_large_image',
      title: metaTags.twitterTitle,
      description: metaTags.twitterDescription,
      images: [metaTags.twitterImage],
    },
    alternates: {
      canonical: metaTags.canonicalUrl,
      languages: Object.fromEntries(
        metaTags.languageAlternates.map(alternate => [alternate.hrefLang, alternate.href])
      ),
    },
  };
}