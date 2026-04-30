'use client';

/**
 * Layout Content Component
 *
 * Client-side layout wrapper that provides:
 * - RTL support based on locale
 * - Header with navigation
 * - Footer
 * - WhatsApp floating button
 */

import { useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

export default function LayoutContent({ children }: { children: React.ReactNode }) {
  const { locale, dir } = useLocale();

  // Update document direction and lang on locale change
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [locale, dir]);

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
