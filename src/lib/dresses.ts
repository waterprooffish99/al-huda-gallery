/**
 * Dress Data and Utility Functions
 *
 * Static dress data for Collections Page (Phase 1)
 * Will be replaced with API/database in future phases (T3.1-T3.4)
 */

import { Dress, Category, Color } from '@/types/dress';

/**
 * Sample dress data for Collections Page
 * 6 dresses covering all categories and multiple colors
 */
export const dresses: Dress[] = [
  {
    id: 'dress-001',
    title: {
      en: 'Traditional Embroidered Dress',
      ur: 'روایتی کڑھائی والا لباس',
      ar: 'فستان مطرز تقليدي',
      fa: 'لباس سنتی گلدوزی شده'
    },
    category: 'traditional',
    colors: ['burgundy', 'gold'],
    images: ['/images/dresses/dress-001.jpg', '/images/dresses/dress-001-back.jpg'],
    demand_score: 9,
    trending: true,
    description: {
      en: 'Handcrafted traditional Balochi dress with intricate embroidery',
      ur: 'پیچیدہ کڑھائی کے ساتھ ہاتھ سے تیار کردہ روایتی بلوچی لباس',
      ar: 'فستان بلوشي تقليدي مصنوع يدويًا مع تطريز معقد',
      fa: 'لباس سنتی بلوچی دست‌ساز با گلدوزی پیچیده'
    }
  },
  {
    id: 'dress-002',
    title: {
      en: 'Festive Balochi Dress',
      ur: 'تہوار کا بلوچی لباس',
      ar: 'فستان بلوشي احتفالي',
      fa: 'لباس بلوچی جشن'
    },
    category: 'festive',
    colors: ['emerald', 'amber'],
    images: ['/images/dresses/dress-002.jpg', '/images/dresses/dress-002-alt.jpg'],
    demand_score: 7,
    trending: false,
    description: {
      en: 'Vibrant festive dress perfect for special occasions',
      ur: 'خاص مواقع کے لیے بہترین متحرک تہوار کا لباس',
      ar: 'فستان احتفالي نابض بالحياة مثالي للمناسبات الخاصة',
      fa: 'لباس جشن پر جنب و جوش مناسب برای مناسبت‌های خاص'
    }
  },
  {
    id: 'dress-003',
    title: {
      en: 'Bridal Collection Dress',
      ur: 'دلہن کا لباس',
      ar: 'فستان مجموعة العروس',
      fa: 'لباس مجموعه عروس'
    },
    category: 'bridal',
    colors: ['white', 'gold'],
    images: ['/images/dresses/dress-003.jpg', '/images/dresses/dress-003-detail.jpg'],
    demand_score: 10,
    trending: true,
    description: {
      en: 'Elegant bridal dress with golden accents',
      ur: 'سنہری لہجے کے ساتھ خوبصورت دلہن کا لباس',
      ar: 'فستان زفاف أنيق مع لمسات ذهبية',
      fa: 'لباس عروس زیبا با لمسات طلایی'
    }
  },
  {
    id: 'dress-004',
    title: {
      en: 'Casual Everyday Dress',
      ur: 'روزمرہ کا لباس',
      ar: 'فستان يومي غير رسمي',
      fa: 'لباس روزمره معمولی'
    },
    category: 'casual',
    colors: ['navy', 'white'],
    images: ['/images/dresses/dress-004.jpg', '/images/dresses/dress-004-alt.jpg'],
    demand_score: 5,
    trending: false,
    description: {
      en: 'Comfortable casual dress for everyday wear',
      ur: 'روزمرہ پہننے کے لیے آرام دہ آرام دہ لباس',
      ar: 'فستان غير رسمي مريح للارتداء اليومي',
      fa: 'لباس معمولی راحت برای پوشیدن روزانه'
    }
  },
  {
    id: 'dress-005',
    title: {
      en: 'Modern Balochi Style',
      ur: 'جدید بلوچی انداز',
      ar: 'أسلوب بلوشي حديث',
      fa: 'سبک مدرن بلوچی'
    },
    category: 'modern',
    colors: ['black', 'amber'],
    images: ['/images/dresses/dress-005.jpg', '/images/dresses/dress-005-back.jpg'],
    demand_score: 6,
    trending: false,
    description: {
      en: 'Contemporary design with traditional Balochi elements',
      ur: 'روایتی بلوچی عناصر کے ساتھ عصری ڈیزائن',
      ar: 'تصميم معاصر مع عناصر بلوشية تقليدية',
      fa: 'طراحی معاصر با عناصر سنتی بلوچی'
    }
  },
  {
    id: 'dress-006',
    title: {
      en: 'Traditional Festive Dress',
      ur: 'روایتی تہوار کا لباس',
      ar: 'فستان احتفالي تقليدي',
      fa: 'لباس جشن سنتی'
    },
    category: 'festive',
    colors: ['burgundy', 'emerald'],
    images: ['/images/dresses/dress-006.jpg', '/images/dresses/dress-006-alt.jpg'],
    demand_score: 8,
    trending: true,
    description: {
      en: 'Classic festive dress with rich colors',
      ur: 'بھرپور رنگوں کے ساتھ کلاسک تہوار کا لباس',
      ar: 'فستان احتفالي كلاسيكي بألوان غنية',
      fa: 'لباس جشن کلاسیک با رنگ‌های غنی'
    }
  }
];

/**
 * Sort dresses by demand score (highest first)
 * If demand scores are equal, sort by ID (newest first)
 */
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

/**
 * Sort dresses by trending status (legacy function)
 * Trending dresses appear first
 */
export function sortDressesByTrending(dresses: Dress[]): Dress[] {
  return [...dresses].sort((a, b) => {
    if (a.trending && !b.trending) return -1;
    if (!a.trending && b.trending) return 1;
    return 0;
  });
}

/**
 * Filter dresses by category
 * Returns all dresses if category is null
 */
export function filterDressesByCategory(
  dresses: Dress[],
  category: Category | null
): Dress[] {
  if (!category) return dresses;
  return dresses.filter(dress => dress.category === category);
}

/**
 * Filter dresses by colors
 * Returns all dresses if colors array is empty
 * Returns dresses that have at least one of the specified colors
 */
export function filterDressesByColors(
  dresses: Dress[],
  colors: Color[]
): Dress[] {
  if (colors.length === 0) return dresses;
  return dresses.filter(dress =>
    dress.colors.some(color => colors.includes(color))
  );
}
