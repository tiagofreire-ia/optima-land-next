import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export default function sitemap(): MetadataRoute.Sitemap {
    const currentDate = new Date();

    return [
        {
            url: SITE_CONFIG.url,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 1,
        },
        // Add more routes here if/when the site grows (e.g. /blog, /about)
    ];
}
