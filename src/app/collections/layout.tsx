import { generatePageMetadata } from '@/app/page-metadata';
import { Locale } from '@/types/dress';

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<any> {
  const locale = params.locale || 'en';

  return generatePageMetadata({
    locale,
    pageType: 'collections',
    title: 'Collections - Al Huda Gallery',
    description: 'Browse our exquisite collection of Balochi dresses for women',
    keywords: 'Balochi dresses, Pakistani fashion, traditional clothing, women\'s wear, ethnic fashion, Pakistani dresses'
  });
}

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}