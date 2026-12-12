import { NextRequest, NextResponse } from 'next/server';

const MARKDOWN_PATHS = new Set([
  '/',
  '/about',
  '/services',
  '/digital-marketing-agency-haridwar',
  '/pricing',
  '/blog',
  '/contact',
  '/terms',
  '/privacy',
]);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const accept = req.headers.get('accept') || '';

  // Serve Markdown representation when an AI agent requests Accept: text/markdown
  if (accept.includes('text/markdown') && MARKDOWN_PATHS.has(pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = '/api/markdown';
    url.searchParams.set('path', pathname);
    return NextResponse.rewrite(url);
  }

  const res = NextResponse.next();

  // Advertise llms.txt and Markdown alternate via RFC 8288 Link header on homepage
  if (pathname === '/') {
    res.headers.set(
      'Link',
      '</llms.txt>; rel="alternate"; type="text/plain"; title="LLMs.txt", </>; rel="alternate"; type="text/markdown"; title="Markdown"'
    );
    res.headers.set('Vary', 'Accept');
  }

  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|api/|llms\\.txt|robots\\.txt|sitemap\\.xml|\\.well-known/|images/|framer/).*)',
  ],
};
