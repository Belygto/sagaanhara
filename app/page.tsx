import Link from 'next/link';

export default function Home() {
  return (
    <main className="main-page">
      <h1 className="main-title">Сагаан hараар!</h1>
      <p className="main-subtitle">Yөрөөлөө эльгээгты</p>
      <p style={{ color: '#6b7280', marginBottom: '30px' }}>Отправьте благопожелание с подарком</p>
      
      <Link href="/create" className="main-button">
        Создать конверт
      </Link>

      <div className="steps-grid">
        <div className="step-card">
          <div className="step-icon">📜</div>
          <h3 className="step-title">1. Выберите үреэл</h3>
          <p className="step-desc">Выберите благопожелание из библиотеки или напишите своё.</p>
        </div>
        <div className="step-card">
          <div className="step-icon">🎁</div>
          <h3 className="step-title">2. Укажите сумму</h3>
          <p className="step-desc">Введите сумму подарка и выберите красивый конверт.</p>
        </div>
        <div className="step-card">
          <div className="step-icon">💌</div>
          <h3 className="step-title">3. Отправьте ссылку</h3>
          <p className="step-desc">Поделитесь ссылкой в WhatsApp или Telegram.</p>
        </div>
      </div>
    </main>
  );
}