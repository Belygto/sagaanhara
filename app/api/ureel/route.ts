import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  const db = getDb();
  const ureels = db.prepare('SELECT * FROM ureel').all();
  return NextResponse.json(ureels);
}