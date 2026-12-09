$content = @'
import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import crypto from 'crypto';

export async function POST(request: Request) {
  const body = await request.json();
  const db = new Database('database.sqlite');
  const id = crypto.randomUUID();

  db.prepare(`
    INSERT INTO cards (id, sender_name, recipient_name, amount, ureel_id, status)
    VALUES (?, ?, ?, ?, ?, 'created')
  `).run(id, body.sender_name, body.recipient_name, body.amount, body.ureel_id || null);

  return NextResponse.json({ id });
}
'@
$content | Set-Content -Path "app/api/cards/route.ts"