/**
 * Sitemap Generator for Al Huda Gallery
 *
 * Generates dynamic sitemap.xml with all routes including collections, search, and dress detail pages
 */

import { Dress } from '@/types/dress';
import { fetchDressesFromDatabase } from '@/lib/dresses-db';

interface SitemapEntry {
  url: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
}

interface SitemapData {
  entries: SitemapEntry[];
}

export async function generateSitemap(): Promise<string> {
  try {
    // Fetch all dresses for dynamic routes
    const dresses = await fetchDressesFromDatabase();

    const sitemapEntries: SitemapEntry[] = [];

    // Add static routes
    sitemapEntries.push(
      { url: 'https://alhudagallery.com/', changefreq: 'weekly', priority: 1.0 },
      { url: 'https://alhudagallery.com/collections', changefreq: 'daily', priority: 0.9 },
      { url: 'https://alhudagallery.com/about', changefreq: 'monthly', priority: 0.7 },
      { url: 'https://alhudagallery.com/contact', changefreq: 'monthly', priority: 0.7 },
      { url: 'https://alhudagallery.com/search', changefreq: 'daily', priority: 0.8 }
    );

    // Add collection routes for each dress category
    const categories = ['casual', 'festive', 'bridal', 'traditional', 'modern'];
    categories.forEach(category => {
      sitemapEntries.push({
        url: `https://alhudagallery.com/collections?category=${category}`,
        changefreq: 'weekly',
        priority: 0.8
      });
    });

    // Add dynamic dress detail pages
    dresses.forEach(dress => {
      sitemapEntries.push({
        url: `https://alhudagallery.com/collections/${dress.id}`,
        lastmod: new Date().toISOString().split('T')[0], // Using current date since Dress type doesn't have updated_at
        changefreq: 'monthly',
        priority: 0.8
      });
    });

    // Add search result pages for common searches
    const commonSearches = ['red', 'bridal', 'traditional', 'modern', 'wedding', 'festival'];
    commonSearches.forEach(query => {
      sitemapEntries.push({
        url: `https://alhudagallery.com/search?q=${encodeURIComponent(query)}`,
        changefreq: 'weekly',
        priority: 0.6
      });
    });

    // Generate XML sitemap
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

    sitemapEntries.forEach(entry => {
      xml += '  <url>\n';
      xml += `    <loc>${entry.url}</loc>\n`;

      if (entry.lastmod) {
        xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
      }

      if (entry.changefreq) {
        xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
      }

      if (entry.priority !== undefined) {
        xml += `    <priority>${entry.priority.toFixed(1)}</priority>\n`;
      }

      xml += '  </url>\n';
    });

    xml += '</urlset>';

    return xml;
  } catch (error) {
    console.error('Error generating sitemap:', error);
    // Return a minimal sitemap in case of error
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://alhudagallery.com/</loc>\n    <priority>1.0</priority>\n  </url>\n</urlset>';
  }
}

// Function to generate multilingual sitemap entries
export async function generateMultilingualSitemap(): Promise<string> {
  try {
    const dresses = await fetchDressesFromDatabase();

    const locales = ['en', 'ur', 'ar', 'fa'];
    const sitemapEntries: SitemapEntry[] = [];

    // Add static routes for each locale
    locales.forEach(locale => {
      sitemapEntries.push(
        { url: `https://alhudagallery.com/${locale}`, changefreq: 'weekly', priority: 1.0 },
        { url: `https://alhudagallery.com/${locale}/collections`, changefreq: 'daily', priority: 0.9 },
        { url: `https://alhudagallery.com/${locale}/about`, changefreq: 'monthly', priority: 0.7 },
        { url: `https://alhudagallery.com/${locale}/contact`, changefreq: 'monthly', priority: 0.7 }
      );
    });

    // Add dress detail pages for each locale
    dresses.forEach(dress => {
      locales.forEach(locale => {
        sitemapEntries.push({
          url: `https://alhudagallery.com/${locale}/collections/${dress.id}`,
          lastmod: new Date().toISOString().split('T')[0], // Using current date since Dress type doesn't have updated_at
          changefreq: 'monthly',
          priority: 0.8
        });
      });
    });

    // Generate XML sitemap with xhtml:link for multilingual support
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

    sitemapEntries.forEach(entry => {
      xml += '  <url>\n';
      xml += `    <loc>${entry.url}</loc>\n`;

      if (entry.lastmod) {
        xml += `    <lastmod>${entry.lastmod}</lastmod>\n`;
      }

      if (entry.changefreq) {
        xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
      }

      if (entry.priority !== undefined) {
        xml += `    <priority>${entry.priority.toFixed(1)}</priority>\n`;
      }

      xml += '  </url>\n';
    });

    xml += '</urlset>';

    return xml;
  } catch (error) {
    console.error('Error generating multilingual sitemap:', error);
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://alhudagallery.com/</loc>\n    <priority>1.0</priority>\n  </url>\n</urlset>';
  }
}