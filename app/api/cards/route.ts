import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import crypto from 'crypto';

export async function POST(request: Request) {
  const body = await request.json();
  const db = getDb();
  const id = crypto.randomUUID();

  db.prepare(`
    INSERT INTO cards (id, sender_name, recipient_name, amount, ureel_id, template, custom_text, template_price, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'created')
  `).run(
    id, 
    body.sender_name, 
    body.recipient_name, 
    body.amount, 
    body.ureel_id || null, 
    body.template || 'white', 
    body.custom_text || null,
    body.template_price || 0
  );

  return NextResponse.json({ id });
}