import { generatePageMetadata } from '@/app/page-metadata';
import { Locale } from '@/types/dress';
import { fetchDressById } from '@/lib/dresses-db'; // Assuming this function exists

export async function generateMetadata({
  params
}: {
  params: { id: string; locale?: Locale }
}): Promise<any> {
  const { id, locale = 'en' } = params;

  try {
    // Fetch the specific dress
    const dress = await fetchDressById(id);

    if (dress) {
      // Get the title in the current locale
      const title = dress.title[locale] || dress.title['en'] || 'Dress Details';

      return generatePageMetadata({
        locale,
        pageType: 'dressDetail',
        title: `${title} - Al Huda Gallery`,
        description: dress.description?.[locale] || `Discover the beautiful ${title} from Al Huda Gallery's collection`,
        keywords: `Balochi dress, ${title}, Pakistani fashion, traditional clothing, women's wear, ethnic fashion`,
        dressId: id
      });
    }
  } catch (error) {
    console.error('Error fetching dress for metadata:', error);
  }

  // Fallback metadata
  return generatePageMetadata({
    locale,
    pageType: 'dressDetail',
    title: 'Dress Details - Al Huda Gallery',
    description: 'View details of our beautiful Balochi dresses',
    keywords: 'Balochi dress, Pakistani fashion, traditional clothing, women\'s wear',
    dressId: id
  });
}

export default function DressDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}