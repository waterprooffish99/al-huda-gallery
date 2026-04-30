'use client';

import { ReactNode } from 'react';
import { LocaleProvider } from '@/contexts/LocaleContext';
import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { Analytics } from '@vercel/analytics/react';

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <LocaleProvider>
      <FavoritesProvider>
        {children}
        <Analytics />
      </FavoritesProvider>
    </LocaleProvider>
  );
}