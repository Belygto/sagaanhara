"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function CardContent() {
  const params = useParams();
  const id = params.id as string;

  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isClaimed, setIsClaimed] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/cards/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Конверт не найден');
        return res.json();
      })
      .then(data => setCard(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px', fontSize: '20px' }}>Загрузка...</div>;
  
  if (error || !card) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <p style={{ fontSize: '20px', color: '#dc2626', marginBottom: '20px' }}>Ошибка: {error || 'Конверт не найден'}</p>
        <Link href="/" style={{ color: '#2563eb', textDecoration: 'underline' }}>На главную</Link>
      </div>
    );
  }

  // --- ЦВЕТОВАЯ ПАЛИТРА ДЛЯ КАЖДОГО ШАБЛОНА ---
  let bgImage = '/images/white.png';
  let titleColor = '#1e3a8a';
  let senderColor = '#374151';
  let ureelTitleColor = '#1e40af';
  let ureelTextColor = '#4b5563';
  let buttonBg = '#1e3a8a';
  let buttonColor = '#ffffff';

  if (card.template === 'blue') {
    bgImage = '/images/blue.png';
    titleColor = '#ffffff';
    senderColor = '#bfdbfe';
    ureelTitleColor = '#93c5fd';
    ureelTextColor = '#e0f2fe';
    buttonBg = '#ffffff';
    buttonColor = '#1e3a8a';
  } else if (card.template === 'gold') {
    bgImage = '/images/gold.png';
    titleColor = '#78350f';
    senderColor = '#92400e';
    ureelTitleColor = '#ffffff';
    ureelTextColor = '#fef3c7';
    buttonBg = '#78350f';
    buttonColor = '#ffffff';
  }

  const textShadow = card.template === 'blue' 
    ? '0 2px 4px rgba(0,0,0,0.5)' 
    : '1px 1px 3px rgba(0,0,0,0.3)';

  const goldAmountStyle = {
    fontSize: '56px',
    fontWeight: 800,
    marginBottom: '20px',
    color: '#fbbf24',
    textShadow: '0 0 10px rgba(251, 191, 36, 0.8), 0 0 20px rgba(251, 191, 36, 0.4)'
  };

  let ureelTitle = card.ureel?.title_ru;
  let ureelText = card.ureel?.text_ru;

  if (!card.ureel) {
     ureelTitle = '';
     ureelText = card.custom_text || ''; 
  }

  return (
    <div className="card-wrapper" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '20px',
      background: '#f3f4f6'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        aspectRatio: '1 / 2',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'contain',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        borderRadius: '30px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '60px 40px 50px 40px',
          textAlign: 'center',
        }}>
          
          <div>
            <h1 style={{ fontSize: '32px', marginBottom: '10px', fontWeight: 800, color: titleColor, textShadow: textShadow }}>
              Вам конверт!
            </h1>
            <p style={{ fontSize: '18px', fontStyle: 'italic', color: senderColor, textShadow: textShadow }}>
              От: {card.sender_name}
            </p>
          </div>

          {(ureelTitle || ureelText) && (
            <div style={{ margin: '20px 0' }}>
              {ureelTitle && (
                <p style={{ fontWeight: '800', fontSize: '22px', marginBottom: '15px', color: ureelTitleColor, textShadow: textShadow }}>
                  {ureelTitle}
                </p>
              )}
              {ureelText && (
                <p style={{ fontSize: '18px', fontStyle: 'italic', lineHeight: '1.6', color: ureelTextColor, textShadow: textShadow }}>
                  "{ureelText}"
                </p>
              )}
            </div>
          )}

          <div style={{ width: '100%' }}>
            <div style={goldAmountStyle}>
              {card.amount} ₽
            </div>

            {isClaimed ? (
              <div style={{
                background: '#16a34a',
                color: 'white',
                padding: '18px 24px',
                borderRadius: '15px',
                fontSize: '20px',
                fontWeight: 'bold',
                width: '100%',
                boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              }}>
                Подарок получен!
              </div>
            ) : (
              <button 
                onClick={() => setIsClaimed(true)}
                style={{
                  background: buttonBg,
                  color: buttonColor,
                  border: 'none',
                  padding: '18px 24px',
                  borderRadius: '15px',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  width: '100%',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
                  transition: 'transform 0.2s, background-color 0.2s'
                }}
              >
                Забрать подарок
              </button>
            )}
            
            <p style={{ fontSize: '13px', color: senderColor, marginTop: '20px', textShadow: textShadow }}>
              Безопасная оплата через ЮKassa
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}