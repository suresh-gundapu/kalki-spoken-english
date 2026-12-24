import { kv } from '@vercel/kv';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function replaceOldBrand(text: unknown) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/ibc\s*spoken\s*english\s*institute/gi, 'KAL-KI Spoken English')
    .replace(/ibc\s*spoken\s*english/gi, 'KAL-KI Spoken English')
    .replace(/\bibc\b/gi, 'KAL-KI');
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = 10;

    const start = (page - 1) * limit;
    const end = start + limit - 1;

    const totalCount = await kv.llen('reviews');
    const rawReviews = await kv.lrange('reviews', start, end);

    const reviews = rawReviews.map((item: any) => {
      if (item && typeof item === 'object') {
        return {
          ...item,
          message: replaceOldBrand(item.message),
        };
      }
      return item;
    });

    return NextResponse.json({
      reviews,
      totalCount,
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ message: 'Error fetching reviews' }, { status: 500 });
  }
}