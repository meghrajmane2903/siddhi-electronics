import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/login', '/admin/dashboard', '/api/admin/'],
    },
    sitemap: 'https://siddhielectronics.com/sitemap.xml',
  };
}
