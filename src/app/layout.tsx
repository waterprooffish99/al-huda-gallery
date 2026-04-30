import type { Metadata } from 'next'
import '../styles/globals.css'
import { LocaleProvider } from '@/contexts/LocaleContext'
import { FavoritesProvider } from '@/contexts/FavoritesContext'
import LayoutContent from '@/components/LayoutContent'
import { Analytics } from '@vercel/analytics/react';

export const metadata: Metadata = {
  title: 'Al Huda Gallery - Women\'s Balochi Dress Platform',
  description: 'Authentic Balochi dresses for women - Traditional and modern designs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 min-h-screen flex flex-col">
        <LocaleProvider>
          <FavoritesProvider>
            <LayoutContent>{children}</LayoutContent>
          </FavoritesProvider>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  )
}
