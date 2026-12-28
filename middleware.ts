export const config = {
  matcher: [
    '/((?!api/|awili-admin|assets/|src/|md/|manifest-admin\\.json|sw\\.js|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|google58bb705fe49f637e\\.html|favicon\\.ico).*)',
  ],
};

const SITE_ORIGIN = 'https://www.awiliuntamedsafaris.com';

export default async function middleware(request: Request): Promise<Response | undefined> {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  if (!accept.includes('text/markdown')) {
    return undefined;
  }

  const url = new URL(request.url);
  const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
  const mdPath = normalizedPath === '/' ? '/md/index.md' : `/md${normalizedPath}.md`;

  try {
    const mdRes = await fetch(new URL(mdPath, url.origin), {
      headers: { Accept: 'text/markdown' },
    });

    if (mdRes.ok) {
      const body = await mdRes.text();
      return new Response(body, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
  } catch {
    // Fall through to structured Markdown 404 below
  }

  const notFoundMd = `# 404 — Page Not Found

The requested path \`${url.pathname}\` does not exist on Awili Untamed Safaris.

## Helpful Resources
- **AI & Agent Directory:** ${SITE_ORIGIN}/llms.txt
- **Full AI Knowledge Base:** ${SITE_ORIGIN}/llms-full.txt
- **XML Sitemap:** ${SITE_ORIGIN}/sitemap.xml
- **All Safari Packages:** ${SITE_ORIGIN}/packages
- **Contact Concierge:** ${SITE_ORIGIN}/contact
`;

  return new Response(notFoundMd, {
    status: 404,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
