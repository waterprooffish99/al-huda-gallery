'use client';

/**
 * About Page
 *
 * Storytelling layout about Al Huda Gallery and the heritage of Balochi dresses.
 * Includes optimized Cloudinary photography and full multilingual support.
 */

import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import { getOptimizedImage } from '@/lib/cloudinary';

export default function AboutPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  // About page content in different languages
  const aboutContent = {
    en: {
      hero: {
        title: "Our Heritage",
        subtitle: "Preserving the Art of Balochi Dressmaking",
        description: "Al Huda Gallery celebrates centuries of Balochi textile tradition, bringing authentic handcrafted dresses to modern women."
      },
      story: {
        title: "Our Story",
        paragraphs: [
          "Founded in 2023, Al Huda Gallery began as a passion project to preserve and promote the rich heritage of Balochi dressmaking. Our journey started with a deep appreciation for the intricate craftsmanship and cultural significance of these traditional garments.",
          "Each Balochi dress tells a story - of skilled hands that delicately embroider each thread, of generations passing down techniques, and of the vibrant culture that inspired these beautiful designs."
        ]
      },
      craftmanship: {
        title: "The Craft",
        description: "Our artisans combine traditional techniques with contemporary aesthetics, creating pieces that honor the past while embracing modern sensibilities. Every stitch represents hours of meticulous work and dedication to preserving cultural heritage."
      },
      mission: {
        title: "Our Mission",
        description: "To connect women worldwide with authentic Balochi culture through beautifully crafted dresses that celebrate tradition, artistry, and timeless elegance."
      }
    },
    ur: {
      hero: {
        title: "ہمارا ورثہ",
        subtitle: "بلوچی لباس سازی کے فن کو محفوظ کرنا",
        description: "ال ہودا گیلری صدیوں پر محیط بلوچی نوکشی کے روایت کو اجاگر کرتی ہے، جدید خواتین کے لیے سچے دستکارانہ لباس لاتی ہے۔"
      },
      story: {
        title: "ہماری کہانی",
        paragraphs: [
          "2023 میں قائم ہونے والی ال ہودا گیلری بلوچی لباس سازی کی روایت کو محفوظ اور فروغ دینے کے جذبے سے شروع ہوئی۔ ہمارا سفر ان روایتی لباسوں کی دلچسپ دستکاری اور ثقافتی اہمیت کی گہری قدر کے ساتھ شروع ہوا۔",
          "ہر بلوچی لباس ایک کہانی بیان کرتا ہے - ہنر مند ہاتھوں کی جو ہر دھاگے کو نفاست سے کڑھاتے ہیں، نسلوں کے درمیان تکنیکوں کی منتقلی، اور جذباتی ثقافت کی جو ان خوبصورت ڈیزائنوں کا متاثر کرتی ہے۔"
        ]
      },
      craftmanship: {
        title: "دستکاری",
        description: "ہمارے مہارتوں میں روایتی تکنیکوں کو جدید ذائقے کے ساتھ جوڑا جاتا ہے، ایسے ٹکڑے بناتے ہیں جو ماضی کو احترام دیتے ہیں جبکہ جدید خیالات کو قبول کرتے ہیں۔ ہر سلائی میں گھنٹوں کی محنت اور ثقافتی ورثے کو محفوظ کرنے کی عظمت ہے۔"
      },
      mission: {
        title: "ہمارا مقصد",
        description: "روایت، فن اور ہمیشہ کی خوبصورتی کا جشن منانے والے خوبصورت لباس کے ذریعے دنیا بھر کی خواتین کو اصل بلوچی ثقافت سے جوڑنے کے لیے۔"
      }
    },
    ar: {
      hero: {
        title: "تراثنا",
        subtitle: "الحفاظ على فن صناعة فساتين بلوشية",
        description: "تحتفل معرضة الهدى بقرون من تقاليد النسيج البلوشية، وتأتي بأزياء مصنوعة يدويًا لأجل النساء المعاصرة."
      },
      story: {
        title: "قصتنا",
        paragraphs: [
          "بدأت معرضة الهدى عام 2023 كمشروع شغف للحفاظ على تعزيز تراث صناعة الفساتين البلوشية. بدأت رحلتنا مع إعجاب عميق بالحرف اليدوية المميزة وأهمية هذه الأزياء التقليدية.",
          "كل فستان بلوشي يحكي قصة - عن أيدي ماهرة تطرز كل خيط بدقة، عن أجيال تنتقل بينها التقنيات، وعن الثقافة الحيوية التي ألهمت هذه التصاميم الجميلة."
        ]
      },
      craftmanship: {
        title: "الحرفية",
        description: "يجمع حرفيونا بين التقنيات التقليدية والمظهر المعاصر، لإنشاء قطع تحتفل بالماضي مع embrising الإحساس الحديث. كل خياطة تمثل ساعات من العمل الدؤوب والتزام بحماية التراث الثقافي."
      },
      mission: {
        title: "مهمتنا",
        description: "لربط النساء في جميع أنحاء العالم بثقافة البلوش الأصيلة من خلال فساتين جميلة تحتفل بالTradition والفناء والجمال الخالد."
      }
    },
    fa: {
      hero: {
        title: "میراث ما",
        subtitle: "حفظ هنر از دست دوزی بلوچی",
        description: "گالری الهدی سال‌ها تجربه از سنت نساجی بلوچی را جشن می‌گیرد و لباس‌های دست‌ساز اصیل را برای زنان مدرن به ارمغان می‌آورد."
      },
      story: {
        title: "داستان ما",
        paragraphs: [
          "گالری الهدی در سال 1402 به عنوان یک پروژه عاشقانه برای حفظ و ترویج میراث دوخت لباس بلوچی آغاز شد. سفر ما با قدردانی عمیق از هنر دستی و اهمیت فرهنگی این لباس‌های سنتی آغاز شد.",
          "هر لباس بلوچی داستانی را روایت می‌کند - از دستان ماهری که هر نخ را با ظرافت دوخته، از نسل‌هایی که تکنیک‌ها را منتقل کرده‌اند، و از فرهنگ پر جنب و جوشی که این طرح‌های زیبا را الهام بخشیده است."
        ]
      },
      craftmanship: {
        title: "هنرمندی",
        description: "هنرمندان ما تکنیک‌های سنتی را با زیبایی‌شناسی مدرن ترکیب می‌کنند و قطعاتی ایجاد می‌کنند که گذشته را تحسین می‌کنند و در عین حال حس مدرن را درک می‌کنند. هر دوخت نشان‌دهنده ساعت‌ها کار دقیق و تعهد به حفظ میراث فرهنگی است."
      },
      mission: {
        title: "ماموریت ما",
        description: "برای اتصال زنان سراسر جهان با فرهنگ اصیل بلوچی از طریق لباس‌های زیبایی که سنت، هنر و زیبایی همیشگی را جشن می‌گیرند."
      }
    }
  };

  const content = aboutContent[locale as keyof typeof aboutContent];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-brand-primary-700 via-brand-primary-600 to-brand-secondary-700 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{content.hero.title}</h1>
          <p className="text-xl md:text-2xl font-light mb-6 max-w-3xl mx-auto">
            {content.hero.subtitle}
          </p>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            {content.hero.description}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Story Section */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary-800 mb-8 text-center">
            {content.story.title}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              {content.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-neutral-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Optimized Photography - 3:4 Portrait Standard */}
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
              <img
                src={getOptimizedImage('/images/about/craftsmanship.jpg', 'portrait')}
                alt="Balochi craftsmanship process"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm">Craftsmanship Photography</p>
                <p className="text-xs opacity-75">3:4 Aspect Ratio</p>
              </div>
            </div>
          </div>
        </section>

        {/* Craftsmanship Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Optimized Photography - 16:9 Landscape Standard */}
            <div className="relative aspect-video rounded-xl overflow-hidden">
              <img
                src={getOptimizedImage('/images/about/artisan-process.jpg', 'landscape')}
                alt="Artisan process and traditional techniques"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm">Artisan Process</p>
                <p className="text-xs opacity-75">16:9 Aspect Ratio</p>
              </div>
            </div>

            {/* Text Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-primary-800 mb-6">
                {content.craftmanship.title}
              </h2>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                {content.craftmanship.description}
              </p>

              {/* Additional Photography Grid - 3:4 Portrait Standard */}
              <div className="grid grid-cols-2 gap-4">
                {[1, 2].map((item) => (
                  <div key={item} className="relative aspect-[3/4] rounded-lg overflow-hidden">
                    <img
                      src={getOptimizedImage(`/images/about/detail-${item}.jpg`, 'portrait')}
                      alt={`Detail ${item}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    <div className="absolute bottom-2 left-2 text-white text-xs">
                      Detail
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-gradient-to-r from-brand-primary-50 to-brand-secondary-50 rounded-2xl p-8 md:p-12">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-primary-800 mb-6">
              {content.mission.title}
            </h2>
            <p className="text-xl text-neutral-700 leading-relaxed">
              {content.mission.description}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}