import Link from 'next/link';

export default function Home() {
  return (
    <main className="main-page relative overflow-hidden min-h-screen flex flex-col items-center justify-center p-6">
      
      {/* Контент поверх фона */}
      <div className="relative z-10 text-center max-w-3xl mx-auto flex-grow flex flex-col justify-center">
        <h1 className="main-title">Сагаан hараар!</h1>
        <p className="main-subtitle">Үреэлнүүдээ эльгээгты</p>
        <p className="main-desc">Отправьте благопожелание с подарком</p>
        
        <div>
          <Link href="/create" className="main-button">
            Создать конверт
          </Link>
        </div>
      </div>

      {/* Сетка шагов */}
      <div className="steps-grid relative z-10 w-full max-w-5xl mt-12 mb-12">
        <div className="step-card">
          <div className="step-icon-svg">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              <circle cx="12" cy="9" r="2" fill="#fbbf24" stroke="none"/>
              <path d="M12 11v6"/>
            </svg>
          </div>
          <h3 className="step-title">1. Выберите үреэл</h3>
          <p className="step-desc">Выберите благопожелание из библиотеки или напишите своё.</p>
        </div>

        <div className="step-card">
          <div className="step-icon-svg">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="8" width="18" height="13" rx="2" />
              <path d="M3 8l9-6 9 6" />
              <path d="M12 8v13" />
              <path d="M8 12h8" />
              <circle cx="12" cy="16" r="1" fill="#fbbf24" stroke="none"/>
            </svg>
          </div>
          <h3 className="step-title">2. Укажите сумму</h3>
          <p className="step-desc">Введите сумму подарка и выберите красивый конверт.</p>
        </div>

        <div className="step-card">
          <div className="step-icon-svg">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 7l-10 7L2 7" />
              <circle cx="12" cy="13" r="2" fill="#fbbf24" stroke="none"/>
            </svg>
          </div>
          <h3 className="step-title">3. Отправьте ссылку</h3>
          <p className="step-desc">Поделитесь ссылкой в WhatsApp или Telegram.</p>
        </div>
      </div>

                  {/* Подвал */}
      <footer style={{ 
        width: '100%', 
        maxWidth: '800px', 
        marginTop: '40px', 
        paddingTop: '20px', 
        borderTop: '1px solid #e5e7eb',
        textAlign: 'center'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '30px', 
          marginBottom: '10px' 
        }}>
          <a href="/oferta" style={{ color: '#4b5563', textDecoration: 'underline', fontSize: '14px' }}>
            Публичная оферта
          </a>
          <a href="/contacts" style={{ color: '#4b5563', textDecoration: 'underline', fontSize: '14px' }}>
            Контакты и реквизиты
          </a>
        </div>
        <p style={{ fontSize: '12px', color: '#9ca3af' }}>© 2024 Бэлэг. Все права защищены.</p>
      </footer>
    </main>
  );
}