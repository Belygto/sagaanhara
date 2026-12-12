"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const templates = [
  { id: 'white', name: 'Белый хадак', image: '/images/white.png', price: 0, hasUreel: false },
  { id: 'blue', name: 'Синий хадак', image: '/images/blue.png', price: 39, hasUreel: true },
  { id: 'gold', name: 'Золотой орнамент', image: '/images/gold.png', price: 39, hasUreel: true },
];

const occasions = [
  { id: 'sagaalgan', name: 'Сагаалган' },
  { id: 'birthday', name: 'День рождения' },
  { id: 'anniversary', name: 'Юбилей' },
];

export default function CreateCard() {
  const router = useRouter();
  const [ureels, setUreels] = useState<any[]>([]);
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState(500);
  const [occasion, setOccasion] = useState('sagaalgan');
  const [selectedUreel, setSelectedUreel] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('white');
  const [customText, setCustomText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const templateData = templates.find(t => t.id === selectedTemplate);
    if (templateData?.hasUreel) {
      fetch(`/api/ureel?occasion=${occasion}`)
        .then(res => res.json())
        .then(data => {
          setUreels(data);
          setSelectedUreel('');
        })
        .catch(err => console.error(err));
    } else {
      setUreels([]);
      setSelectedUreel('');
    }
  }, [occasion, selectedTemplate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const selectedTemplateData = templates.find(t => t.id === selectedTemplate);
    const templatePrice = selectedTemplateData ? selectedTemplateData.price : 0;

    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          recipient_name: recipientName,
          amount: amount,
          ureel_id: selectedUreel || null,
          template: selectedTemplate,
          custom_text: customText,
          template_price: templatePrice,
        }),
      });

      if (!res.ok) throw new Error('Ошибка при создании конверта');
      const cardData = await res.json();
      const cardId = cardData.id;

      const payRes = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          amount: amount, 
          templatePrice: templatePrice,
          cardId: cardId 
        }),
      });

      const payData = await payRes.json();

      if (payData.confirmation_url) {
        window.location.href = payData.confirmation_url;
      } else {
        alert(payData.error || 'Ошибка при создании платежа');
        setLoading(false);
      }
    } catch (err: any) {
      alert('Ошибка: ' + err.message);
      setLoading(false);
    }
  };

  const selectedTemplateData = templates.find(t => t.id === selectedTemplate);
  const templatePrice = selectedTemplateData ? selectedTemplateData.price : 0;
  const totalAmount = amount + templatePrice;

  const previewBg = selectedTemplateData?.image || '/images/white.png';
  const previewSender = senderName || 'Ваше имя';
  const previewUreelTitle = selectedUreel 
    ? ureels.find(u => u.id === selectedUreel)?.title_ru || '' 
    : '';
  const previewUreelText = selectedUreel 
    ? ureels.find(u => u.id === selectedUreel)?.text_ru || '' 
    : customText || 'Здесь будет ваше поздравление...';

  let titleColor = '#1e3a8a';
  let senderColor = '#374151';
  let ureelTitleColor = '#1e40af';
  let ureelTextColor = '#4b5563';
  if (selectedTemplate === 'blue') {
    titleColor = '#ffffff';
    senderColor = '#bfdbfe';
    ureelTitleColor = '#93c5fd';
    ureelTextColor = '#e0f2fe';
  } else if (selectedTemplate === 'gold') {
    titleColor = '#78350f';
    senderColor = '#92400e';
    ureelTitleColor = '#ffffff';
    ureelTextColor = '#fef3c7';
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '20px', display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
      
      {/* ЛЕВАЯ КОЛОНКА: ФОРМА */}
      <div style={{ flex: '1 1 500px', maxWidth: '600px' }} className="form-container">
        <h1 className="form-title">Создать конверт</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">От кого</label>
            <input type="text" required value={senderName} onChange={(e) => setSenderName(e.target.value)} className="form-input" placeholder="Ваше имя" />
          </div>

          <div className="form-group">
            <label className="form-label">Кому</label>
            <input type="text" required value={recipientName} onChange={(e) => setRecipientName(e.target.value)} className="form-input" placeholder="Имя получателя" />
          </div>

          <div className="form-group">
            <label className="form-label">Выберите дизайн конверта</label>
            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              {templates.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id)}
                  style={{
                    flex: 1,
                    height: '100px',
                    backgroundImage: `url(${t.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    border: selectedTemplate === t.id ? '4px solid #fbbf24' : '2px solid #e5e7eb',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.2s',
                    transform: selectedTemplate === t.id ? 'scale(1.05)' : 'scale(1)',
                    boxShadow: selectedTemplate === t.id ? '0 5px 15px rgba(0,0,0,0.2)' : 'none',
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    bottom: '5px',
                    left: '0',
                    width: '100%',
                    textAlign: 'center',
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    padding: '2px 0'
                  }}>
                    {t.name} {t.price > 0 ? `(${t.price} ₽)` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedTemplateData?.hasUreel ? (
            <>
              <div className="form-group" style={{ marginTop: '20px' }}>
                <label className="form-label">Выберите повод</label>
                <select className="form-select" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  {occasions.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Выберите үреэл</label>
                <select 
                  className="form-select" 
                  value={selectedUreel} 
                  onChange={(e) => {
                      setSelectedUreel(e.target.value);
                      if (e.target.value) setCustomText('');
                  }}
                >
                  <option value="">-- Свой текст --</option>
                  {ureels.map((u) => (
                    <option key={u.id} value={u.id}>{u.title_ru}</option>
                  ))}
                </select>
              </div>

              {!selectedUreel && (
                <div className="form-group">
                  <label className="form-label">Ваше пожелание</label>
                  <textarea 
                    value={customText} 
                    onChange={(e) => setCustomText(e.target.value)} 
                    className="form-input" 
                    rows={3}
                    placeholder="Напишите своё благопожелание..."
                  />
                </div>
              )}
            </>
          ) : (
            <div className="form-group" style={{ marginTop: '20px' }}>
              <label className="form-label">Ваше пожелание (свой текст)</label>
              <textarea 
                value={customText} 
                onChange={(e) => setCustomText(e.target.value)} 
                className="form-input" 
                rows={4}
                placeholder="Напишите своё благопожелание..."
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Сумма подарка (₽)</label>
            <input type="number" required min="108" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="form-input" />
          </div>

          <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '15px', marginBottom: '20px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#4b5563' }}>
              <span>Сумма подарка:</span>
              <span>{amount} ₽</span>
            </div>
            {templatePrice > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#4b5563' }}>
                <span>Красивый дизайн:</span>
                <span>{templatePrice} ₽</span>
              </div>
            )}
            
            <div style={{ borderTop: '1px dashed #cbd5e1', margin: '12px 0' }}></div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', color: '#1e3a8a' }}>
              <span>К оплате:</span>
              <span>{totalAmount} ₽</span>
            </div>
            
            <div style={{ 
              marginTop: '15px', 
              padding: '10px', 
              background: '#dcfce7', 
              borderRadius: '8px', 
              textAlign: 'center',
              color: '#166534',
              fontWeight: 'bold',
              fontSize: '16px'
            }}>
              🎁 Получатель получит: {amount} ₽
            </div>

            <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '10px', textAlign: 'center' }}>
              Безопасная оплата через ЮKassa. Комиссия платёжной системы включена.
            </div>
          </div>

          <button type="submit" disabled={loading} className="form-button">
            {loading ? 'Переход к оплате...' : `Оплатить и создать (${totalAmount} ₽)`}
          </button>
        </form>
      </div>

      {/* ПРАВАЯ КОЛОНКА: ПРЕДПРОСМОТР */}
      <div style={{ flex: '1 1 350px', maxWidth: '400px', position: 'sticky', top: '40px', alignSelf: 'flex-start' }}>
        <h2 style={{ textAlign: 'center', color: '#1e3a8a', marginBottom: '20px', fontSize: '20px' }}>Предпросмотр конверта</h2>
        
        <div style={{
          width: '100%',
          aspectRatio: '1 / 2',
          backgroundImage: `url(${previewBg})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: '30px',
          boxShadow: '0 15px 30px rgba(0,0,0,0.15)',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '80px 30px 90px 30px',
            textAlign: 'center',
          }}>
            <div style={{ width: '100%', padding: '0 10px' }}>
              <h3 style={{ fontSize: '22px', marginBottom: '5px', fontWeight: 800, color: titleColor, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                Ваш конверт
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 'bold', color: senderColor, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                От: {previewSender}
              </p>
              <p style={{ fontSize: '14px', fontWeight: 'bold', color: senderColor, textShadow: '1px 1px 2px rgba(0,0,0,0.5)', marginTop: '2px' }}>
                Кому: {recipientName || 'Имя получателя'}
              </p>
            </div>

            <div style={{ margin: '10px 0', width: '100%', maxHeight: '160px', overflowY: 'hidden', padding: '0 10px' }}>
              {previewUreelTitle && (
                <p style={{ fontWeight: '800', fontSize: '16px', marginBottom: '5px', color: ureelTitleColor, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
                  {previewUreelTitle}
                </p>
              )}
              <p style={{ fontSize: '13px', fontStyle: 'italic', lineHeight: '1.4', color: ureelTextColor, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
                "{previewUreelText}"
              </p>
            </div>

            <div style={{ width: '100%', padding: '0 10px' }}>
              <div style={{
                fontSize: '42px',
                fontWeight: 800,
                marginBottom: '5px',
                color: '#fbbf24',
                textShadow: '0 0 10px rgba(251, 191, 36, 0.8)'
              }}>
                {amount} ₽
              </div>
              <p style={{ 
                fontSize: '16px', 
                fontWeight: 'bold', 
                color: selectedTemplate === 'blue' ? '#ffffff' : selectedTemplate === 'gold' ? '#78350f' : '#1e3a8a',
                textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                marginTop: '5px',
                marginBottom: '15px'
              }}>
                Забрать подарок
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}