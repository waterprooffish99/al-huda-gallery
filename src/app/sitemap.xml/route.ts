import { NextRequest, NextResponse } from 'next/server';
import { generateSitemap } from '@/lib/sitemap-generator';

export async function GET(request: NextRequest) {
  try {
    // Generate the sitemap XML
    const sitemapXml = await generateSitemap();

    // Return the sitemap with appropriate headers
    return new NextResponse(sitemapXml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600', // Cache for 24 hours
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://alhudagallery.com/</loc></url></urlset>',
      {
        status: 500,
        headers: {
          'Content-Type': 'application/xml',
        },
      }
    );
  }
}