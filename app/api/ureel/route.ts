import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';

export async function GET() {
  const db = new Database('database.sqlite');
  const ureels = db.prepare('SELECT * FROM ureel').all();
  return NextResponse.json(ureels);
}