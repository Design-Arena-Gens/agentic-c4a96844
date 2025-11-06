import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('query') || 'AI Engineer';
  const api = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(query)}`;
  try {
    const res = await fetch(api, { cache: 'no-store' });
    const data = await res.json();
    const jobs = (data.jobs || []).slice(0, 50).map((j: any) => ({
      id: String(j.id),
      title: j.title,
      company: j.company_name,
      location: j.candidate_required_location || 'Remote',
      url: j.url,
      description: j.description || ''
    }));
    return NextResponse.json({ jobs });
  } catch (e: any) {
    return NextResponse.json({ jobs: [], error: e?.message || 'Failed' }, { status: 500 });
  }
}
