import { NextRequest, NextResponse } from 'next/server';
import { isPrintfulCronRequestAuthorized } from '@/lib/printful/cronAuth';
import { syncPrintfulCatalog } from '@/lib/printful/catalogSync';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  if (!isPrintfulCronRequestAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await syncPrintfulCatalog();
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown sync failure';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
