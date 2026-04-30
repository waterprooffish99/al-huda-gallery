// Global types for Al Huda Gallery

export interface Dress {
  id: string;
  name: string;
  category: string;
  colors: string[];
  images: string[];
  status: 'active' | 'archived';
  demandScore: number;
}

export interface MessageContext {
  userId: string;
  platform: 'whatsapp' | 'instagram' | 'facebook';
  language: 'en' | 'ur' | 'ar' | 'fa';
  conversationId: string;
}

export interface CatalogFilter {
  color?: string;
  category?: string;
  availability?: 'active' | 'archived';
}

export interface Favorite {
  id: string;
  user_id: string;
  dress_id: string;
  created_at: string;
  metadata?: Record<string, unknown>;
}