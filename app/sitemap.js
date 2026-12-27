import { createServerClient } from '@/lib/supabase';

const BASE_URL = 'https://www.peridottransportationservices.com';

const staticRoutes = [
  { url: `${BASE_URL}`,              changeFrequency: 'weekly',  priority: 1.0 },
  { url: `${BASE_URL}/taxi`,         changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/car-rental`,   changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/blog`,         changeFrequency: 'weekly',  priority: 0.7 },
  { url: `${BASE_URL}/about`,        changeFrequency: 'yearly',  priority: 0.6 },
  { url: `${BASE_URL}/contact`,      changeFrequency: 'yearly',  priority: 0.5 },
  { url: `${BASE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
  { url: `${BASE_URL}/terms`,        changeFrequency: 'yearly',  priority: 0.3 },
  { url: `${BASE_URL}/cookie-policy`, changeFrequency: 'yearly', priority: 0.3 },
];

async function getBlogSlugs() {
  try {
    const supabase = createServerClient();
    const { data } = await supabase
      .from('blog_posts')
      .select('slug, updated_at, created_at')
      .eq('published', true);
    return data || [];
  } catch {
    return [];
  }
}

export default async function sitemap() {
  const posts = await getBlogSlugs();

  const blogRoutes = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at || post.created_at),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...staticRoutes.map((r) => ({ ...r, lastModified: new Date() })),
    ...blogRoutes,
  ];
}
