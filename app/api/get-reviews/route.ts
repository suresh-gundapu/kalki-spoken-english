import { kv } from '@vercel/kv';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
      return NextResponse.json(
        {
          message: 'Missing KV env vars',
          hasKvUrl: Boolean(process.env.KV_REST_API_URL),
          hasKvToken: Boolean(process.env.KV_REST_API_TOKEN),
          hasUpstashUrl: Boolean(process.env.UPSTASH_REDIS_REST_URL),
          hasUpstashToken: Boolean(process.env.UPSTASH_REDIS_REST_TOKEN),
        },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = 10;

    const start = (page - 1) * limit;
    const end = start + limit - 1;

    const totalCount = await kv.llen('reviews');
    const reviews = await kv.lrange('reviews', start, end);

    return NextResponse.json({
      reviews,
      totalCount,
    });
  } catch (error) {
    console.error('get-reviews error:', error);
    return NextResponse.json(
      {
        message: 'Error fetching reviews',
        detail: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}