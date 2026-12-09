import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = getDb();
  const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(id);
  
  if (!card) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  let ureel = null;
  if ((card as any).ureel_id) {
    ureel = db.prepare('SELECT * FROM ureel WHERE id = ?').get((card as any).ureel_id);
  }

  return NextResponse.json({ ...(card as any), ureel });
}