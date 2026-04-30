/**
 * Dresses API Route
 *
 * Server-side route to fetch dress data from the Supabase database.
 * Handles fetching all active dresses or dresses by category/color filters.
 */

import { NextRequest } from 'next/server';
import { createSupabaseServerClient, DressRecord } from '@/lib/supabase/client';

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseServerClient();

    // Parse query parameters for filtering
    const category = request.nextUrl.searchParams.get('category');
    const color = request.nextUrl.searchParams.get('color');
    const sortBy = request.nextUrl.searchParams.get('sortBy') || 'demand_score'; // Default sort by demand score
    const order = request.nextUrl.searchParams.get('order') || 'desc'; // Default order descending

    // Build the query with filters
    let query = supabase
      .from('dresses')
      .select('*')
      .eq('status', 'active'); // Only fetch active dresses

    // Apply category filter if provided
    if (category) {
      query = query.eq('category', category);
    }

    // Apply color filter if provided
    if (color) {
      query = query.contains('colors', [color]); // Check if the color array contains the specified color
    }

    // Apply sorting
    if (sortBy === 'created_at') {
      query = query.order('created_at', { ascending: order === 'asc' });
    } else {
      // Default to sorting by demand_score, then by created_at if scores are equal
      query = query.order('demand_score', { ascending: order === 'asc' })
                   .order('created_at', { ascending: order === 'asc' });
    }

    const { data, error, count } = await query;

    if (error) {
      console.error('Error fetching dresses:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to fetch dresses' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Transform the data to match the expected format for the frontend
    const transformedData: DressRecord[] = data.map(dress => ({
      ...dress,
      // Ensure colors is always an array (sometimes Supabase returns it differently)
      colors: Array.isArray(dress.colors) ? dress.colors : [],
      // Ensure images is always an array
      images: Array.isArray(dress.images) ? dress.images : [],
      // Ensure title is properly formatted
      title: dress.title || {},
      // Ensure description is properly formatted (it's optional)
      description: dress.description || {}
    }));

    return new Response(
      JSON.stringify({
        dresses: transformedData,
        count: count || transformedData.length,
        filters: { category, color, sortBy, order }
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Unexpected error in dresses API:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}