import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projects/koetalk', '/projects/senbetsu'].map(path => ({ url: `https://www.richardtrinh.dev${path}` }));
}
