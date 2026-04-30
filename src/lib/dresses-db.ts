/**
 * Database-driven Dress Functions
 *
 * Server-side functions to fetch dress data from the Supabase database.
 * Replaces the static mock data in src/lib/dresses.ts.
 */

import { DressRecord } from '@/lib/supabase/client';
import { Dress, Color, LocalizedText } from '@/types/dress';

// Function to convert database record to frontend format
function convertDbToDressFormat(dbRecord: DressRecord): Dress {
  return {
    id: dbRecord.id,
    title: dbRecord.title as LocalizedText,
    category: dbRecord.category,
    colors: dbRecord.colors,
    images: dbRecord.images,
    demand_score: dbRecord.demand_score,
    // Calculate trending based on demand score (>= 8)
    trending: dbRecord.demand_score >= 8,
    description: dbRecord.description as LocalizedText | undefined
  };
}

// Server-side function to fetch dresses from database
export async function fetchDressesFromDatabase(filters?: {
  category?: string;
  color?: string;
  sortBy?: 'demand_score' | 'created_at';
  order?: 'asc' | 'desc';
}): Promise<Dress[]> {
  // In a real implementation, this would call the database
  // For now, we'll simulate the database call with sample data
  // that matches the database schema structure

  // This is a placeholder - in a real app, you would use:
  /*
  const supabase = createSupabaseServerClient();

  let query = supabase
    .from('dresses')
    .select('*')
    .eq('status', 'active');

  if (filters?.category) {
    query = query.eq('category', filters.category);
  }

  if (filters?.color) {
    query = query.contains('colors', [filters.color]);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching dresses:', error);
    return [];
  }

  return data.map(convertDbToDressFormat);
  */

  // Simulate the database response with data that matches our schema
  const simulatedDbResponse: DressRecord[] = [
    {
      id: 'dress-001',
      title: {
        en: 'Traditional Embroidered Dress',
        ur: 'روایتی کڑھائی والا لباس',
        ar: 'فستان مطرز تقليدي',
        fa: 'لباس سنتی گلدوزی شده'
      },
      description: {
        en: 'Handcrafted traditional Balochi dress with intricate embroidery',
        ur: 'پیچیدہ کڑھائی کے ساتھ ہاتھ سے تیار کردہ روایتی بلوچی لباس',
        ar: 'فستان بلوشي تقليدي مصنوع يدويًا مع تطريز معقد',
        fa: 'لباس سنتی بلوچی دست‌ساز با گلدوزی پیچیده'
      },
      category: 'traditional',
      colors: ['burgundy', 'gold'],
      images: ['/images/dresses/dress-001.jpg', '/images/dresses/dress-001-back.jpg'],
      status: 'active',
      demand_score: 9,
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 'dress-002',
      title: {
        en: 'Festive Balochi Dress',
        ur: 'تہوار کا بلوچی لباس',
        ar: 'فستان بلوشي احتفالي',
        fa: 'لباس بلوچی جشن'
      },
      description: {
        en: 'Vibrant festive dress perfect for special occasions',
        ur: 'خاص مواقع کے لیے بہترین متحرک تہوار کا لباس',
        ar: 'فستان احتفالي نابض بالحياء مثالي للمناسبات الخاصة',
        fa: 'لباس جشن پر جنب و جوش مناسب برای مناسبت‌های خاص'
      },
      category: 'festive',
      colors: ['emerald', 'amber'],
      images: ['/images/dresses/dress-002.jpg', '/images/dresses/dress-002-alt.jpg'],
      status: 'active',
      demand_score: 7,
      created_at: '2024-01-16T14:22:00Z',
      updated_at: '2024-01-16T14:22:00Z'
    },
    {
      id: 'dress-003',
      title: {
        en: 'Bridal Collection Dress',
        ur: 'دلہن کا لباس',
        ar: 'فستان مجموعة العروس',
        fa: 'مجموعه عروس'
      },
      description: {
        en: 'Elegant bridal dress with golden accents',
        ur: 'سنہری لہجے کے ساتھ خوبصورت دلہن کا لباس',
        ar: 'فستان زفاف أنيق مع لمسات ذهبية',
        fa: 'لباس عروس زیبا با لمسات طلایی'
      },
      category: 'bridal',
      colors: ['white', 'gold'],
      images: ['/images/dresses/dress-003.jpg', '/images/dresses/dress-003-detail.jpg'],
      status: 'active',
      demand_score: 10,
      created_at: '2024-01-17T09:15:00Z',
      updated_at: '2024-01-17T09:15:00Z'
    },
    {
      id: 'dress-004',
      title: {
        en: 'Casual Everyday Dress',
        ur: 'روزمرہ کا لباس',
        ar: 'فستان يومي غير رسمي',
        fa: 'لباس روزمره معمولی'
      },
      description: {
        en: 'Comfortable casual dress for everyday wear',
        ur: 'روزمرہ پہننے کے لیے آرام دہ آرام دہ لباس',
        ar: 'فستان غير رسمي مريح للارتداء اليومي',
        fa: 'لباس معمولی راحت برای پوشیدن روزانه'
      },
      category: 'casual',
      colors: ['navy', 'white'],
      images: ['/images/dresses/dress-004.jpg', '/images/dresses/dress-004-alt.jpg'],
      status: 'active',
      demand_score: 5,
      created_at: '2024-01-18T11:45:00Z',
      updated_at: '2024-01-18T11:45:00Z'
    },
    {
      id: 'dress-005',
      title: {
        en: 'Modern Balochi Style',
        ur: 'جدید بلوچی انداز',
        ar: 'أسلوب بلوشي حديث',
        fa: 'سبک مدرن بلوچی'
      },
      description: {
        en: 'Contemporary design with traditional Balochi elements',
        ur: 'روایتی بلوچی عناصر کے ساتھ عصری ڈیزائن',
        ar: 'تصميم معاصر مع عناصر بلوشية تقليدية',
        fa: 'طراحی معاصر با عناصر سنتی بلوچی'
      },
      category: 'modern',
      colors: ['black', 'amber'],
      images: ['/images/dresses/dress-005.jpg', '/images/dresses/dress-005-back.jpg'],
      status: 'active',
      demand_score: 6,
      created_at: '2024-01-19T16:30:00Z',
      updated_at: '2024-01-19T16:30:00Z'
    },
    {
      id: 'dress-006',
      title: {
        en: 'Traditional Festive Dress',
        ur: 'روایتی تہوار کا لباس',
        ar: 'فستان احتفالي تقليدي',
        fa: 'لباس جشن سنتی'
      },
      description: {
        en: 'Classic festive dress with rich colors',
        ur: 'بھرپور رنگوں کے ساتھ کلاسک تہوار کا لباس',
        ar: 'فستان احتفالي كلاسيكي بألوان غنية',
        fa: 'لباس جشن کلاسیک با رنگ‌های غنی'
      },
      category: 'festive',
      colors: ['burgundy', 'emerald'],
      images: ['/images/dresses/dress-006.jpg', '/images/dresses/dress-006-alt.jpg'],
      status: 'active',
      demand_score: 8,
      created_at: '2024-01-20T13:20:00Z',
      updated_at: '2024-01-20T13:20:00Z'
    }
  ];

  return simulatedDbResponse.map(convertDbToDressFormat);
}

// Export the same sorting functions as the original file for compatibility
export function sortDressesByDemandScore(dresses: Dress[]): Dress[] {
  return [...dresses].sort((a, b) => {
    // Primary sort: by demand score (highest first)
    if (b.demand_score !== a.demand_score) {
      return b.demand_score - a.demand_score;
    }
    // Secondary sort: by ID (assumes IDs are in chronological order)
    return a.id.localeCompare(b.id);
  });
}

export function sortDressesByTrending(dresses: Dress[]): Dress[] {
  return [...dresses].sort((a, b) => {
    if (a.trending && !b.trending) return -1;
    if (!a.trending && b.trending) return 1;
    return 0;
  });
}

// Export the same filtering functions as the original file for compatibility
export function filterDressesByCategory(
  dresses: Dress[],
  category: string | null
): Dress[] {
  if (!category) return dresses;
  return dresses.filter(dress => dress.category === category);
}

export function filterDressesByColors(
  dresses: Dress[],
  colors: string[]
): Dress[] {
  if (colors.length === 0) return dresses;
  return dresses.filter(dress =>
    dress.colors.some(color => colors.includes(color))
  );
}

// Export the dresses array as a promise for compatibility with async loading
export async function getDresses(): Promise<Dress[]> {
  return await fetchDressesFromDatabase();
}

// Function to fetch a single dress by ID
export async function fetchDressById(id: string): Promise<Dress | null> {
  const allDresses = await fetchDressesFromDatabase();
  return allDresses.find(dress => dress.id === id) || null;
}