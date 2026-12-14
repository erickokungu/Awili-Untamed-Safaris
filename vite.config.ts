import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {JOURNAL_ARTICLES, SAFARI_PACKAGES} from './src/data/safaris';

const SITE_ORIGIN = 'https://www.awiliuntamedsafaris.com';

interface StaticRouteMeta {
  routePath: string; // e.g. '/packages/kenya'
  canonicalPath?: string; // optional override (e.g. '/privacy' -> '/privacy-policy')
  title: string;
  description: string;
  heading: string;
  bodyHtml: string;
  ogImage?: string;
}

const STATIC_NAV_HTML = `<nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:14px;margin-bottom:24px;font-size:14px;"><a href="/">Home</a><a href="/packages">All Safari Packages</a><a href="/packages/kenya">Kenya Safaris</a><a href="/packages/tanzania">Tanzania Safaris</a><a href="/packages/uganda">Uganda Safaris</a><a href="/packages/rwanda">Rwanda Safaris</a><a href="/about">About Us</a><a href="/journal">Safari Journal</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy Policy</a><a href="/booking-terms">Booking Terms</a></nav>`;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPackageListHtml(packages: typeof SAFARI_PACKAGES): string {
  const items = packages
    .map(
      (pkg) =>
        `<li><h3><a href="/packages/${escapeHtml(pkg.slug)}">${escapeHtml(pkg.title)}</a> — $${pkg.price.toLocaleString()} pp (${escapeHtml(pkg.duration)}, ${escapeHtml(pkg.country)})</h3><p>${escapeHtml(pkg.shortDescription)}</p></li>`
    )
    .join('');
  return `<h2>Curated Private Safari Itineraries</h2><ul>${items}</ul>`;
}

function getStaticRoutes(): StaticRouteMeta[] {
  const aboutBodyHtml = `
    <p>Awili Untamed Safaris is a licensed East Africa safari operator headquartered in Nairobi, Kenya, dedicated to crafting private, bespoke 4x4 wildlife safaris and primate trekking expeditions across Kenya, Tanzania, Uganda, and Rwanda. Founded by local East African safari specialists, our mission is to pair authentic wilderness access with responsible conservation and warm hospitality.</p>
    <h2>Why Travel With Awili Untamed Safaris</h2>
    <ul>
      <li>100% private 4x4 Land Cruisers with pop-up photographic roofs and guaranteed window seating.</li>
      <li>Certified local naturalist guides with deep field knowledge of Maasai Mara, Amboseli, Serengeti, Ngorongoro Crater, Bwindi Impenetrable Forest, and Akagera National Park.</li>
      <li>Transparent, itemized USD pricing with official park entry fees, conservation levies, and gorilla trekking permits secured directly.</li>
      <li>24/7 Nairobi concierge support from airport arrival at Jomo Kenyatta International Airport (JKIA) through departure.</li>
    </ul>
    <h2>Conservation &amp; Local Community Commitment</h2>
    <p>We partner with eco-certified tented camps, community conservancies, and vetted wildlife lodges so your journey directly supports anti-poaching efforts, habitat preservation, and local East African families.</p>
  `;

  const contactBodyHtml = `
    <p>Ready to design your private East Africa safari? Our Nairobi-based safari specialists respond to every inquiry within 24 hours with a custom day-by-day itinerary and transparent USD quote tailored to your travel dates, group size, and lodge style.</p>
    <h2>Direct Contact Channels</h2>
    <ul>
      <li><strong>Phone &amp; WhatsApp Concierge:</strong> <a href="tel:+254722792069">+254 722 792 069</a></li>
      <li><strong>Email:</strong> <a href="mailto:info@awiliuntamedsafaris.com">info@awiliuntamedsafaris.com</a></li>
      <li><strong>Nairobi Office:</strong> Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor, Nairobi, Kenya</li>
      <li><strong>Business Hours:</strong> Monday – Friday 8:00 AM – 6:00 PM EAT · Saturday 9:00 AM – 4:00 PM EAT</li>
    </ul>
    <h2>How Our Custom Safari Planning Works</h2>
    <p>Share your preferred destinations (Kenya, Tanzania, Uganda, or Rwanda), travel window, number of guests, and accommodation preference (luxury tented camps, boutique eco-lodges, or mid-range safari lodges). We handle domestic bush flights, park fees, gorilla permits, private 4x4 transfers, and special dietary or honeymoon arrangements.</p>
  `;

  const privacyBodyHtml = `
    <p>Awili Untamed Safaris respects your privacy and is committed to protecting the personal data you share when requesting a safari quote, booking an itinerary, or communicating with our Nairobi concierge team.</p>
    <h2>Information We Collect</h2>
    <p>When you submit an inquiry or confirm a booking, we collect only the details required to arrange your journey: full name, email address, phone or WhatsApp number, travel dates, group composition, dietary or accessibility notes, and passport details strictly when required for official national park permits, domestic bush flights, or gorilla trekking permits.</p>
    <h2>How We Use &amp; Protect Your Data</h2>
    <p>Your information is used exclusively to prepare custom itineraries, confirm lodge and camp reservations, secure official Kenya Wildlife Service (KWS), TANAPA, UWA, or RDB permits, and provide 24/7 on-trip support. We never sell, rent, or trade traveler data to third-party marketers. Data is shared only with vetted hospitality and aviation partners essential to fulfilling your booked trip.</p>
    <h2>Your Privacy Rights &amp; Contact</h2>
    <p>You may request access to, correction of, or deletion of your personal records at any time by emailing <a href="mailto:info@awiliuntamedsafaris.com">info@awiliuntamedsafaris.com</a> or calling +254 722 792 069.</p>
  `;

  const termsBodyHtml = `
    <p>These Booking Terms &amp; Conditions govern all private safari itineraries, day tours, and gorilla trekking expeditions operated by Awili Untamed Safaris across Kenya, Tanzania, Uganda, and Rwanda.</p>
    <h2>Deposits, Permits &amp; Balance Payments</h2>
    <p>A 30% deposit is required to confirm land arrangements, lodges, and private 4x4 safari vehicles. Official mountain gorilla trekking permits (Uganda UWA $800 / Rwanda RDB $1,500) and domestic bush flights require 100% upfront payment at booking to guarantee government permit allocation. The remaining 70% balance is due 45 days prior to arrival.</p>
    <h2>Cancellations, Rescheduling &amp; Travel Insurance</h2>
    <p>Cancellation refunds follow our tiered notice schedule: 60+ days before arrival (deposit refundable minus non-refundable permits and bank fees), 30–59 days (50% refund of land cost), and under 30 days (non-refundable due to lodge commitments). Comprehensive international travel and medical evacuation insurance (such as AMREF Flying Doctors coverage) is strongly recommended for all travelers.</p>
  `;

  const coreRoutes: StaticRouteMeta[] = [
    {
      routePath: '/packages',
      title:
        'East Africa Safari Packages (Kenya, Tanzania, Uganda & Rwanda) | Awili Untamed Safaris',
      description:
        'Browse curated private 4x4 safari packages across Kenya, Tanzania, Uganda, and Rwanda with transparent group pricing and local naturalist guides.',
      heading: 'East Africa Safari Packages',
      bodyHtml: `<p>Explore our complete collection of private East Africa safaris spanning Kenya, Tanzania, Uganda, and Rwanda—from Nairobi National Park day trips to Serengeti Great Migration expeditions and Bwindi mountain gorilla trekking.</p>${renderPackageListHtml(SAFARI_PACKAGES)}`,
    },
    {
      routePath: '/packages/kenya',
      title: 'Kenya Safari Packages — Maasai Mara, Amboseli & Nairobi NP | Awili Untamed Safaris',
      description:
        'Book private Kenya safaris covering Maasai Mara, Nairobi National Park, Amboseli, Lake Nakuru, Samburu, and Diani Beach.',
      heading: 'Kenya Safari Packages',
      bodyHtml: `<p>Discover private 4x4 Kenya safaris guided by local Nairobi naturalists across the Maasai Mara National Reserve, Nairobi National Park, Amboseli, Lake Naivasha, Samburu, and Diani Beach.</p>${renderPackageListHtml(SAFARI_PACKAGES.filter((p) => p.filterCountry === 'kenya'))}`,
    },
    {
      routePath: '/packages/tanzania',
      title: 'Tanzania Safari Packages — Serengeti & Ngorongoro Crater | Awili Untamed Safaris',
      description:
        'Private Tanzania safaris across Serengeti National Park, Ngorongoro Crater, and Tarangire with luxury tented camps.',
      heading: 'Tanzania Safari Packages',
      bodyHtml: `<p>Experience Tanzania's Northern Circuit on a private 4x4 safari covering the Serengeti Great Migration, Ngorongoro Crater floor, and Tarangire's ancient baobab landscapes.</p>${renderPackageListHtml(SAFARI_PACKAGES.filter((p) => p.filterCountry === 'tanzania'))}`,
    },
    {
      routePath: '/packages/uganda',
      title: 'Uganda Gorilla Trekking & Primate Safari Packages | Awili Untamed Safaris',
      description:
        'Book Bwindi mountain gorilla trekking, Kibale chimpanzee tracking, and Murchison Falls safaris in Uganda.',
      heading: 'Uganda Gorilla Trekking & Wildlife Safaris',
      bodyHtml: `<p>Track endangered mountain gorillas in Bwindi Impenetrable National Park, habituated chimpanzees in Kibale Forest, and tree-climbing lions in Queen Elizabeth National Park with official permits included.</p>${renderPackageListHtml(SAFARI_PACKAGES.filter((p) => p.filterCountry === 'uganda'))}`,
    },
    {
      routePath: '/packages/rwanda',
      title: 'Rwanda Safari Packages — Akagera & Volcanoes NP | Awili Untamed Safaris',
      description:
        'Explore Rwanda Big Five wildlife in Akagera National Park, Lake Ihema boat cruises, and Volcanoes National Park.',
      heading: 'Rwanda Safari Packages',
      bodyHtml: `<p>Combine Big Five savannah game drives and Lake Ihema boat safaris in Akagera National Park with highland journeys across Rwanda's Land of a Thousand Hills.</p>${renderPackageListHtml(SAFARI_PACKAGES.filter((p) => p.filterCountry === 'rwanda'))}`,
    },
    {
      routePath: '/about',
      title: 'About Awili Untamed Safaris | Local Nairobi Safari Specialists',
      description:
        'Meet Awili Untamed Safaris—licensed East Africa safari specialists crafting private wildlife and primate journeys across Kenya, Tanzania, Uganda, and Rwanda.',
      heading: 'About Awili Untamed Safaris',
      bodyHtml: aboutBodyHtml,
    },
    {
      routePath: '/journal',
      title: 'Safari Journal & East Africa Travel Guides | Awili Untamed Safaris',
      description:
        'In-depth East Africa safari guides covering the Great Migration, Bwindi mountain gorilla trekking permits, and Amboseli vs. Maasai Mara planning.',
      heading: 'Safari Journal & Field Guides',
      bodyHtml: `<p>Expert field guides written by our Nairobi safari specialists to help you plan the ideal East Africa wildlife journey.</p><h2>Featured Safari Field Guides</h2><ul>${JOURNAL_ARTICLES.map((a) => `<li><h3><a href="/journal/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a></h3><p>${escapeHtml(a.excerpt)}</p></li>`).join('')}</ul>`,
    },
    {
      routePath: '/contact',
      title: 'Contact Awili Untamed Safaris | Plan Your Custom East Africa Safari',
      description:
        'Contact our Nairobi safari specialists by form, email, or WhatsApp (+254 722 792 069) for a custom East Africa safari itinerary within 24 hours.',
      heading: 'Contact Awili Untamed Safaris',
      bodyHtml: contactBodyHtml,
    },
    {
      routePath: '/privacy-policy',
      title: 'Privacy Policy | Awili Untamed Safaris',
      description:
        'Learn how Awili Untamed Safaris protects your personal travel inquiry and safari booking information.',
      heading: 'Privacy Policy',
      bodyHtml: privacyBodyHtml,
    },
    {
      routePath: '/privacy',
      canonicalPath: '/privacy-policy',
      title: 'Privacy Policy | Awili Untamed Safaris',
      description:
        'Learn how Awili Untamed Safaris protects your personal travel inquiry and safari booking information.',
      heading: 'Privacy Policy',
      bodyHtml: privacyBodyHtml,
    },
    {
      routePath: '/booking-terms',
      title: 'Booking Terms & Conditions | Awili Untamed Safaris',
      description:
        'Read Awili Untamed Safaris booking terms covering deposits, gorilla permits, cancellations, rescheduling, and travel insurance.',
      heading: 'Booking Terms & Conditions',
      bodyHtml: termsBodyHtml,
    },
  ];

  const packageRoutes: StaticRouteMeta[] = SAFARI_PACKAGES.map((pkg) => ({
    routePath: `/packages/${pkg.slug}`,
    title: `${pkg.title} ($${pkg.price.toLocaleString()}) | Awili Untamed Safaris`,
    description: pkg.shortDescription,
    heading: pkg.title,
    ogImage: pkg.image,
    bodyHtml: `
      <p><strong>${escapeHtml(pkg.country)}</strong> · ${escapeHtml(pkg.duration)} · From <strong>$${pkg.price.toLocaleString()} USD</strong> per person · ${escapeHtml(pkg.safariType)} ${escapeHtml(pkg.type)} Safari · Best time: ${escapeHtml(pkg.bestTime)}</p>
      <p>${escapeHtml(pkg.description)}</p>
      <h2>Safari Highlights</h2>
      <ul>${pkg.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      <h2>Day-by-Day Itinerary</h2>
      ${pkg.itinerary.map((d) => `<h3>Day ${d.day}: ${escapeHtml(d.title)}</h3><p>${escapeHtml(d.description)} (${escapeHtml(d.meals)} · ${escapeHtml(d.accommodation)})</p>`).join('')}
      <h2>What Is Included</h2>
      <ul>${pkg.includes.map((inc) => `<li>${escapeHtml(inc)}</li>`).join('')}</ul>
    `,
  }));

  const journalRoutes: StaticRouteMeta[] = JOURNAL_ARTICLES.map((article) => ({
    routePath: `/journal/${article.slug}`,
    title: `${article.title} | Awili Untamed Safaris Journal`,
    description: article.metaDescription,
    heading: article.title,
    ogImage: article.image,
    bodyHtml: `
      <p><strong>${escapeHtml(article.category)}</strong> · ${escapeHtml(article.readTime)} · ${escapeHtml(article.date)}</p>
      ${article.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      ${article.sections.map((s) => `<h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`).join('')}
    `,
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
            const canonicalUrl = `${SITE_ORIGIN}${route.canonicalPath ?? route.routePath}`;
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

            // Replace the homepage placeholder inside #root with rich route-specific semantic content
            // so raw HTML crawlers & AI agents see full text, headings, and links without JavaScript
            html = html.replace(
              /<div id="root">[\s\S]*?(?=\s*<\/body>)/,
              `<div id="root"><main style="min-height:100vh;padding:120px 24px 64px;max-width:960px;margin:0 auto;font-family:system-ui,sans-serif;color:#2C3B1F;line-height:1.6;">${STATIC_NAV_HTML}<h1>${safeHeading}</h1>${route.bodyHtml}</main></div>`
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
