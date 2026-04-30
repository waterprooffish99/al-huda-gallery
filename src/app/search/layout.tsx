import { generatePageMetadata } from '@/app/page-metadata';
import { Locale } from '@/types/dress';
import { Metadata } from 'next';

// Next.js App Router function to generate metadata for search pages
// Since we can't dynamically read search params in generateMetadata at build time,
// we'll provide generic search page metadata
export async function generateMetadata(): Promise<Metadata> {
  const locale: Locale = 'en'; // Default locale for static build

  return generatePageMetadata({
    locale,
    pageType: 'search',
    title: 'Search - Al Huda Gallery',
    description: 'Search our collection of beautiful Balochi dresses',
    keywords: 'Balochi dresses, Pakistani fashion, traditional clothing, women\'s wear, search'
  });
}

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}