import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { amount, cardId } = body;

  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secretKey = process.env.YOOKASSA_SECRET_KEY;

  if (!shopId || !secretKey) {
    return NextResponse.json({ error: 'Платёжные ключи не настроены' }, { status: 500 });
  }

  // Генерируем уникальный ключ идемпотентности
  const idempotenceKey = crypto.randomUUID();

  try {
    const response = await fetch('https://api.yookassa.ru/v3/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotence-Key': idempotenceKey,
        'Authorization': 'Basic ' + Buffer.from(`${shopId}:${secretKey}`).toString('base64'),
      },
      body: JSON.stringify({
        amount: {
          value: amount.toString(),
          currency: 'RUB',
        },
        capture: true,
        confirmation: {
          type: 'redirect',
          return_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sagaanhara-main.layero.app'}/c/${cardId}?paid=true`,
        },
        description: `Оплата конверта ${cardId}`,
        metadata: {
          cardId: cardId,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: data.description || 'Ошибка ЮKassa' }, { status: response.status });
    }

    // Возвращаем ссылку на оплату
    return NextResponse.json({ confirmation_url: data.confirmation.confirmation_url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}