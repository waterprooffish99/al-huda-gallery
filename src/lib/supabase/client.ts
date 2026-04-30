/**
 * Supabase Client Configuration
 *
 * Centralized client configuration for Supabase database connection.
 * Handles both server-side and client-side initialization.
 */

import { createClient } from '@supabase/supabase-js';

// Type definitions for our database schema
export interface DressRecord {
  id: string;
  title: Record<string, string>; // JSONB field for multilingual titles
  description?: Record<string, string>; // Optional JSONB field for multilingual descriptions
  category: 'casual' | 'festive' | 'bridal' | 'traditional' | 'modern';
  colors: ('burgundy' | 'emerald' | 'amber' | 'white' | 'black' | 'navy' | 'gold')[];
  images: string[]; // Array of image URLs
  status: 'active' | 'archived';
  demand_score: number; // 1-10 scale
  created_at: string;
  updated_at: string;
}

// Server-side Supabase client (uses SERVICE_ROLE_KEY for full access)
export function createSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error('Missing Supabase environment variables');
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false, // Server-side requests don't need persistent sessions
    },
  });
}

// Client-side Supabase client (uses ANON_KEY for restricted access)
export function createSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables');
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}