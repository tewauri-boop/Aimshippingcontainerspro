import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = (process.env.TRUSTPILOT_API_KEY || '').trim();
  const businessUnitId = (process.env.TRUSTPILOT_BUSINESS_UNIT_ID || '').trim();
  const profileUrl = (process.env.TRUSTPILOT_PROFILE_URL || '').trim();

  if (!apiKey || !businessUnitId) {
    return NextResponse.json({
      configured: false,
      profileUrl: profileUrl || null,
      summary: null,
      reviews: [],
    });
  }

  try {
    const encodedId = encodeURIComponent(businessUnitId);
    const [unitResp, reviewsResp] = await Promise.all([
      fetch(`https://api.trustpilot.com/v1/business-units/${encodedId}`, {
        headers: { apikey: apiKey },
        next: { revalidate: 300 },
      }),
      fetch(
        `https://api.trustpilot.com/v1/business-units/${encodedId}/reviews?perPage=30&orderBy=createdat.desc`,
        {
          headers: { apikey: apiKey },
          next: { revalidate: 300 },
        }
      ),
    ]);

    if (!reviewsResp.ok) {
      return NextResponse.json(
        {
          configured: true,
          profileUrl: profileUrl || null,
          summary: null,
          reviews: [],
          error: 'Unable to retrieve Trustpilot reviews with current credentials.',
        },
        { status: 502 }
      );
    }

    const unitData = unitResp.ok
      ? ((await unitResp.json()) as {
          displayName?: string;
          score?: { trustScore?: number; stars?: number };
          numberOfReviews?: { total?: number; verified?: number };
        })
      : null;

    const reviewsData = (await reviewsResp.json()) as {
      reviews?: Array<{
        id: string;
        title?: string;
        text?: string;
        stars?: number;
        createdAt?: string;
        isVerified?: boolean;
        consumer?: { displayName?: string };
      }>;
    };

    const mappedReviews = (reviewsData.reviews || []).slice(0, 30).map((r) => ({
      id: r.id,
      title: r.title || 'Verified Review',
      text: r.text || '',
      stars: typeof r.stars === 'number' ? r.stars : 5,
      createdAt: r.createdAt || '',
      isVerified: Boolean(r.isVerified),
      authorName: r.consumer?.displayName || 'Verified Customer',
    }));

    return NextResponse.json({
      configured: true,
      profileUrl: profileUrl || `https://www.trustpilot.com/review/${businessUnitId}`,
      summary: unitData
        ? {
            displayName: unitData.displayName || 'AIM SHIPPING CONTAINERS PRO',
            trustScore: unitData.score?.trustScore ?? null,
            stars: unitData.score?.stars ?? null,
            totalReviews: unitData.numberOfReviews?.total ?? mappedReviews.length,
          }
        : null,
      reviews: mappedReviews,
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        profileUrl: profileUrl || null,
        summary: null,
        reviews: [],
        error: 'Network error connecting to Trustpilot API.',
      },
      { status: 502 }
    );
  }
}
