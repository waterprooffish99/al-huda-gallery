'use client';

/**
 * Contact Page
 *
 * Clean contact hub with links to WhatsApp, Instagram, and Facebook.
 * Uses the brand's Burgundy/Emerald palette.
 * Now includes optimized Cloudinary images for enhanced performance.
 */

import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import { getOptimizedImage } from '@/lib/cloudinary';

export default function ContactPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  // Contact page content in different languages
  const contactContent = {
    en: {
      hero: {
        title: "Get In Touch",
        subtitle: "Connect with us through your preferred channel",
        description: "We'd love to hear from you and help you find the perfect Balochi dress for your special occasion."
      },
      contactMethods: {
        title: "Contact Methods",
        whatsapp: {
          label: "WhatsApp",
          description: "Chat with us instantly"
        },
        instagram: {
          label: "Instagram",
          description: "Follow our latest collections"
        },
        facebook: {
          label: "Facebook",
          description: "Join our community"
        }
      },
      businessInfo: {
        title: "Business Hours",
        hours: "Mon-Sat: 9:00 AM - 8:00 PM",
        timezone: "Pakistan Time (PKT)"
      }
    },
    ur: {
      hero: {
        title: "رابطہ کریں",
        subtitle: "اپنی پسندیدہ چینل کے ذریعے ہم سے رابطہ کریں",
        description: "ہم آپ سے سن کر خوش ہوں گے اور آپ کے خصوصی موقع کے لیے مکمل بلوچی لباس تلاش کرنے میں مدد کریں گے۔"
      },
      contactMethods: {
        title: "رابطے کے طریقے",
        whatsapp: {
          label: "وہاٹس ایپ",
          description: "ہمارے ساتھ فوری چیٹ کریں"
        },
        instagram: {
          label: "انسٹاگرام",
          description: "ہمارے تازہ ترین مجموعے کو فالو کریں"
        },
        facebook: {
          label: "فیس بک",
          description: "ہماری برادری میں شامل ہوں"
        }
      },
      businessInfo: {
        title: "کاروباری اوقات",
        hours: "پیر-ہفتہ: صبح 9:00 - شام 8:00",
        timezone: "پاکستان وقت (PKT)"
      }
    },
    ar: {
      hero: {
        title: "اتصل بنا",
        subtitle: "تواصل معنا عبر القناة المفضلة لديك",
        description: "نحب أن نسمع منك ونساعدك في العثور على الفستان البلوشي المثالي لoccasion الخاص بك."
      },
      contactMethods: {
        title: "طرق الاتصال",
        whatsapp: {
          label: "واتساب",
          description: "تحدث معنا فورًا"
        },
        instagram: {
          label: "إنستغرام",
          description: "تابع مجموعاتنا الأحدث"
        },
        facebook: {
          label: "فيسبوك",
          description: "انضم إلى مجتمعنا"
        }
      },
      businessInfo: {
        title: "ساعات العمل",
        hours: "الاثنين-السبت: 9:00 صباحًا - 8:00 مساءً",
        timezone: "توقيت باكستان (PKT)"
      }
    },
    fa: {
      hero: {
        title: "ارتباط با ما",
        subtitle: "از طریق کانال مورد نظرتان با ما در ارتباط باشید",
        description: "خوشحال می‌شویم از شما بشنویم و در پیدا کردن لباس بلوچی مناسب برای مناسبت خاص شما کمک کنیم."
      },
      contactMethods: {
        title: "روش‌های ارتباطی",
        whatsapp: {
          label: "واتساپ",
          description: "فوراً با ما چت کنید"
        },
        instagram: {
          label: "اینستاگرام",
          description: "آخرین مجموعه‌های ما را دنبال کنید"
        },
        facebook: {
          label: "فیس‌بوک",
          description: "به انجمن ما بپیوندید"
        }
      },
      businessInfo: {
        title: "ساعات کاری",
        hours: "دوشنبه-شنبه: 9:00 صبح - 8:00 شب",
        timezone: "وقت پاکستان (PKT)"
      }
    }
  };

  const content = contactContent[locale as keyof typeof contactContent];

  // Contact links (these would be configured with actual account links)
  const contactLinks = {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_LINK || 'https://wa.me/your-number',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_LINK || 'https://instagram.com/your-account',
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_LINK || 'https://facebook.com/your-page'
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-brand-primary-700 via-brand-primary-600 to-emerald-700 text-white py-16 md:py-24">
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

      <div className="container mx-auto px-4 py-12">
        {/* Contact Methods */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary-800 mb-8 text-center">
            {content.contactMethods.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* WhatsApp Card */}
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                  {content.contactMethods.whatsapp.label}
                </h3>
                <p className="text-neutral-600">
                  {content.contactMethods.whatsapp.description}
                </p>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href={contactLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center group-hover:from-purple-500 group-hover:to-pink-500 transition-colors">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                  {content.contactMethods.instagram.label}
                </h3>
                <p className="text-neutral-600">
                  {content.contactMethods.instagram.description}
                </p>
              </div>
            </a>

            {/* Facebook Card */}
            <a
              href={contactLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                  <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                  {content.contactMethods.facebook.label}
                </h3>
                <p className="text-neutral-600">
                  {content.contactMethods.facebook.description}
                </p>
              </div>
            </a>
          </div>
        </section>

        {/* Business Information */}
        <section className="bg-gradient-to-r from-brand-primary-50 via-white to-emerald-50 rounded-2xl p-8 md:p-12 mb-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-brand-primary-800 mb-6">
              {content.businessInfo.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">Hours</h3>
                <p className="text-brand-primary-600 font-medium">{content.businessInfo.hours}</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">Timezone</h3>
                <p className="text-emerald-600 font-medium">{content.businessInfo.timezone}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section with Optimized Image */}
        <section className="mb-12">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-neutral-200">
            <h3 className="text-xl font-semibold text-neutral-800 mb-4">Visit Us</h3>
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <img
                src={getOptimizedImage('/images/contact/store-location.jpg', 'landscape')}
                alt="Store location map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm">Store Location Map</p>
                <p className="text-xs opacity-75">16:9 Aspect Ratio</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}