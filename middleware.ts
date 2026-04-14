import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: [
    // Protect all routes except login, public API routes, and static assets
    '/((?!login|api/webhook|api/cron|_next/static|_next/image|favicon.ico).*)',
  ],
};

/** Edge Runtime では Web Crypto API で SHA-256 を計算する */
async function getExpectedToken(): Promise<string | null> {
  const password = process.env.APP_PASSWORD;
  if (!password) return null;

  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function middleware(request: NextRequest) {
  const expected = await getExpectedToken();

  // APP_PASSWORD が未設定なら認証をスキップ（開発環境向け）
  if (!expected) {
    return NextResponse.next();
  }

  const session = request.cookies.get('gecko_session')?.value;

  if (session !== expected) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}
