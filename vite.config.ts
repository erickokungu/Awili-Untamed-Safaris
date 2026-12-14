import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {JOURNAL_ARTICLES, SAFARI_PACKAGES} from './src/data/safaris';

const SITE_ORIGIN = 'https://www.awiliuntamedsafaris.com';

interface StaticRouteMeta {
  routePath: string; // e.g. '/packages/kenya'
  title: string;
  description: string;
  heading: string;
  ogImage?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getStaticRoutes(): StaticRouteMeta[] {
  const coreRoutes: StaticRouteMeta[] = [
    {
      routePath: '/packages',
      title:
        'East Africa Safari Packages (Kenya, Tanzania, Uganda & Rwanda) | Awili Untamed Safaris',
      description:
        'Browse curated private 4x4 safari packages across Kenya, Tanzania, Uganda, and Rwanda with transparent group pricing and local naturalist guides.',
      heading: 'East Africa Safari Packages',
    },
    {
      routePath: '/packages/kenya',
      title: 'Kenya Safari Packages — Maasai Mara, Amboseli & Nairobi NP | Awili Untamed Safaris',
      description:
        'Book private Kenya safaris covering Maasai Mara, Nairobi National Park, Amboseli, Lake Nakuru, Samburu, and Diani Beach.',
      heading: 'Kenya Safari Packages',
    },
    {
      routePath: '/packages/tanzania',
      title: 'Tanzania Safari Packages — Serengeti & Ngorongoro Crater | Awili Untamed Safaris',
      description:
        'Private Tanzania safaris across Serengeti National Park, Ngorongoro Crater, and Tarangire with luxury tented camps.',
      heading: 'Tanzania Safari Packages',
    },
    {
      routePath: '/packages/uganda',
      title: 'Uganda Gorilla Trekking & Primate Safari Packages | Awili Untamed Safaris',
      description:
        'Book Bwindi mountain gorilla trekking, Kibale chimpanzee tracking, and Murchison Falls safaris in Uganda.',
      heading: 'Uganda Gorilla Trekking & Wildlife Safaris',
    },
    {
      routePath: '/packages/rwanda',
      title: 'Rwanda Safari Packages — Akagera & Volcanoes NP | Awili Untamed Safaris',
      description:
        'Explore Rwanda Big Five wildlife in Akagera National Park, Lake Ihema boat cruises, and Volcanoes National Park.',
      heading: 'Rwanda Safari Packages',
    },
    {
      routePath: '/about',
      title: 'About Awili Untamed Safaris | Local Nairobi Safari Specialists',
      description:
        'Meet Awili Untamed Safaris—licensed East Africa safari specialists crafting private wildlife and primate journeys across Kenya, Tanzania, Uganda, and Rwanda.',
      heading: 'About Awili Untamed Safaris',
    },
    {
      routePath: '/journal',
      title: 'Safari Journal & East Africa Travel Guides | Awili Untamed Safaris',
      description:
        'In-depth East Africa safari guides covering the Great Migration, Bwindi mountain gorilla trekking permits, and Amboseli vs. Maasai Mara planning.',
      heading: 'Safari Journal & Field Guides',
    },
    {
      routePath: '/contact',
      title: 'Contact Awili Untamed Safaris | Plan Your Custom East Africa Safari',
      description:
        'Contact our Nairobi safari specialists by form, email, or WhatsApp (+254 722 792 069) for a custom East Africa safari itinerary within 24 hours.',
      heading: 'Contact Awili Untamed Safaris',
    },
    {
      routePath: '/privacy-policy',
      title: 'Privacy Policy | Awili Untamed Safaris',
      description:
        'Learn how Awili Untamed Safaris protects your personal travel inquiry and safari booking information.',
      heading: 'Privacy Policy',
    },
    {
      routePath: '/booking-terms',
      title: 'Booking Terms & Conditions | Awili Untamed Safaris',
      description:
        'Read Awili Untamed Safaris booking terms covering deposits, gorilla permits, cancellations, rescheduling, and travel insurance.',
      heading: 'Booking Terms & Conditions',
    },
  ];

  const packageRoutes: StaticRouteMeta[] = SAFARI_PACKAGES.map((pkg) => ({
    routePath: `/packages/${pkg.slug}`,
    title: `${pkg.title} ($${pkg.price.toLocaleString()}) | Awili Untamed Safaris`,
    description: pkg.shortDescription,
    heading: pkg.title,
    ogImage: pkg.image,
  }));

  const journalRoutes: StaticRouteMeta[] = JOURNAL_ARTICLES.map((article) => ({
    routePath: `/journal/${article.slug}`,
    title: `${article.title} | Awili Untamed Safaris Journal`,
    description: article.metaDescription,
    heading: article.title,
    ogImage: article.image,
  }));

  return [...coreRoutes, ...packageRoutes, ...journalRoutes];
}

export default defineConfig(() => {
  const rootDir = import.meta.dirname;

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ if present
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates a real static .html file per route (served cleanly via Vercel cleanUrls: true)
      // so Googlebot sees unique <title>, <meta description>, self-referencing <link rel="canonical">,
      // and Open Graph metadata in the raw HTML before JavaScript executes.
      {
        name: 'generate-static-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) {
            return;
          }

          const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');
          const routes = getStaticRoutes();

          for (const route of routes) {
            const canonicalUrl = `${SITE_ORIGIN}${route.routePath}`;
            const safeTitle = escapeHtml(route.title);
            const safeDesc = escapeHtml(route.description);
            const safeHeading = escapeHtml(route.heading);

            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="description" content="${safeDesc}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
                `<link rel="canonical" href="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:url" content="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                `<meta property="og:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta property="og:description" content="${safeDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
                `<meta name="twitter:title" content="${safeTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
                `<meta name="twitter:description" content="${safeDesc}" />`
              );

            if (route.ogImage) {
              const safeImg = escapeHtml(route.ogImage);
              html = html
                .replace(
                  /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
                  `<meta property="og:image" content="${safeImg}" />`
                )
                .replace(
                  /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
                  `<meta name="twitter:image" content="${safeImg}" />`
                );
            }

            // Replace the homepage hero placeholder inside #root with clean route-specific semantic content
            // so raw HTML crawlers see unique heading & summary immediately before hydration
            html = html.replace(
              /<div id="root">[\s\S]*?<\/div>\s*(?=<script)/,
              `<div id="root"><main style="min-height:100vh;padding:120px 24px 64px;max-width:960px;margin:0 auto;font-family:system-ui,sans-serif;color:#2C3B1F;"><h1>${safeHeading}</h1><p>${safeDesc}</p></main></div>\n    `
            );

            const relFile = `${route.routePath.replace(/^\/+/, '')}.html`;
            const outPath = path.join(distDir, relFile);
            fs.mkdirSync(path.dirname(outPath), {recursive: true});
            fs.writeFileSync(outPath, html, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
