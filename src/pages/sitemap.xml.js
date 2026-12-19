import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const base = site ? site.toString().replace(/\/$/, '') : 'https://tanmay-portfolio-teal.vercel.app';
  const projects = (await getCollection('projects')).sort(
    (a, b) => a.data.order - b.data.order
  );

  const routes = [
    '/',
    '/resume',
    ...projects.map((p) => `/projects/${p.id}`),
  ];

  const urls = routes
    .map((path) => `  <url><loc>${base}${path}</loc></url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
