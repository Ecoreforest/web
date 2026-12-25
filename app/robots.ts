import type { MetadataRoute } from 'next';

/**
 * robots.txt dinámico para Next.js App Router.
 * Next.js lo sirve automáticamente en /robots.txt.
 *
 * - Permite indexar todo por defecto
 * - Apunta a sitemap.xml para acelerar la indexación
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://ecoreforest.org/sitemap.xml',
    host: 'https://ecoreforest.org',
  };
}
