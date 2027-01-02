import { NextResponse } from 'next/server';

type Post = {
  state?: string;
  createTime?: string;
  summary?: string;
  searchUrl?: string;
  topicType?: string;
  media?: { googleUrl?: string }[];
};
function googleLink(value?: string) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol === 'https:' &&
      /(^|\.)(google\.com|googleusercontent\.com|gstatic\.com|google\.co\.in)$/.test(url.hostname)
    )
      return url.href;
  } catch {
    return;
  }
}
async function load() {
  const {
    GOOGLE_BUSINESS_CLIENT_ID: client_id,
    GOOGLE_BUSINESS_CLIENT_SECRET: client_secret,
    GOOGLE_BUSINESS_REFRESH_TOKEN: refresh_token,
    GOOGLE_BUSINESS_ACCOUNT_ID: account,
    GOOGLE_BUSINESS_LOCATION_ID: location,
  } = process.env;
  if (!client_id || !client_secret || !refresh_token || !account || !location)
    throw Error('Business Profile configuration incomplete');
  const signal = AbortSignal.timeout(12000);
  const auth = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id,
      client_secret,
      refresh_token,
      grant_type: 'refresh_token',
    }),
    cache: 'no-store',
    signal,
  });
  if (!auth.ok) throw Error('OAuth ' + auth.status);
  const { access_token } = await auth.json();
  if (!access_token) throw Error('Missing token');
  const endpoint = `https://mybusiness.googleapis.com/v4/accounts/${account.trim().replace(/^accounts\//, '')}/locations/${location.trim().replace(/^locations\//, '')}/localPosts`;
  const posts: Post[] = [];
  let pageToken = '';
  do {
    const query = new URLSearchParams({ pageSize: '100' });
    if (pageToken) query.set('pageToken', pageToken);
    const response = await fetch(endpoint + '?' + query, {
      headers: { Authorization: 'Bearer ' + access_token },
      cache: 'no-store',
      signal,
    });
    if (!response.ok) throw Error('Posts ' + response.status);
    const page = await response.json();
    posts.push(...(page.localPosts ?? []));
    pageToken = page.nextPageToken;
  } while (pageToken);
  return posts
    .filter(
      (p) =>
        p.state === 'LIVE' &&
        (p.summary?.trim() || googleLink(p.media?.[0]?.googleUrl)) &&
        Number.isFinite(Date.parse(p.createTime!)),
    )
    .sort((a, b) => Date.parse(b.createTime!) - Date.parse(a.createTime!))
    .slice(0, 10)
    .map((p) => ({
      date: p.createTime,
      text: p.summary || '',
      link: googleLink(p.searchUrl),
      image: googleLink(p.media?.[0]?.googleUrl),
    }));
}

let cached: Promise<Awaited<ReturnType<typeof load>>> | undefined;
let expires = 0;
let failed = false;
export async function GET() {
  if (!cached || Date.now() >= expires) {
    expires = Date.now() + 3600000;
    failed = false;
    cached = load().catch((error) => {
      failed = true;
      console.warn(
        'Google posts unavailable',
        error instanceof Error ? error.message : 'request failed',
      );
      expires = Date.now() + 60000;
      return [];
    });
  }
  const posts = await cached;
  return NextResponse.json(
    { posts },
    {
      headers: {
        'Cache-Control': 'no-store',
        'X-Posts-Status': posts.length ? 'live' : failed ? 'unavailable' : 'empty',
      },
    },
  );
}
