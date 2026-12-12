import Link from 'next/link';

export default function Contacts() {
  return (
    <main style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'system-ui, sans-serif', lineHeight: '1.6' }}>
      
      {/* Кнопка На главную наверху */}
      <div style={{ marginBottom: '20px' }}>
        <Link href="/" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '16px', fontWeight: 'bold' }}>
          ← На главную
        </Link>
      </div>

      <h1 style={{ color: '#1e3a8a', marginBottom: '20px' }}>Контакты и реквизиты</h1>
      
      <h2 style={{ fontSize: '20px', marginTop: '30px', color: '#1e3a8a' }}>Реквизиты</h2>
      <p><strong>Статус:</strong> Самозанятый (плательщик налога на профессиональный доход)</p>
      <p><strong>ИНН:</strong> [800100810240]</p>
      <p><strong>ФИО:</strong> [Ойдопов Б.Л.]</p>

      <h2 style={{ fontSize: '20px', marginTop: '30px', color: '#1e3a8a' }}>Контакты</h2>
      <p><strong>Email:</strong> [billaga76@gmail.com]</p>
      <p><strong>Telegram:</strong> @[Belygto]</p>
      <p><strong>Телефон:</strong> [+79644620637]</p>
      
    </main>
  );
}