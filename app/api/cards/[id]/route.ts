import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const db = getDb();
  
  // Получаем сам конверт
  const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(id) as any;
  
  if (!card) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Если есть ureel_id, подтягиваем үреэл
  let ureel = null;
  if (card.ureel_id) {
    ureel = db.prepare('SELECT * FROM ureel WHERE id = ?').get(card.ureel_id);
  }

  // Возвращаем объединённый объект (card + ureel)
  return NextResponse.json({ ...card, ureel });
}