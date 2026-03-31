import { type NextRequest } from 'next/server';

const BASE_URL = 'https://api.9jacheckr.xyz/api';

export async function GET(
  _request: NextRequest,
  context: RouteContext<'/api/verify/[nafdac]'>
) {
  const { nafdac } = await context.params;
  const apiKey = process.env.NAFDAC_API_KEY;

  if (!apiKey) {
    return Response.json(
      { ok: false, error: 'Missing NAFDAC_API_KEY environment variable.' },
      { status: 500 }
    );
  }

  const upstream = await fetch(`${BASE_URL}/verify/${encodeURIComponent(nafdac)}`, {
    method: 'GET',
    headers: {
      'x-api-key': apiKey,
      'Content-Type': 'application/json'
    },
    cache: 'no-store'
  });

  const bodyText = await upstream.text();
  let body: unknown = null;

  if (bodyText) {
    try {
      body = JSON.parse(bodyText);
    } catch {
      body = { raw: bodyText };
    }
  }

  return Response.json(body, { status: upstream.status });
}
