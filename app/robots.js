export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: 'https://www.peridottransportationservices.com/sitemap.xml',
  };
}
