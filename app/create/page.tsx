"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const templates = [
  { id: 'white', name: 'Белый хадак', image: '/images/white.png' },
  { id: 'blue', name: 'Синий хадак', image: '/images/blue.png' },
  { id: 'gold', name: 'Золотой орнамент', image: '/images/gold.png' },
];

export default function CreateCard() {
  const router = useRouter();
  const [ureels, setUreels] = useState<any[]>([]);
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState(500);
  const [selectedUreel, setSelectedUreel] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('white');
  const [customText, setCustomText] = useState(''); // Свой текст
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/ureel')
      .then(res => res.json())
      .then(data => setUreels(data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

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
          custom_text: customText, // Передаём свой текст
        }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/c/${data.id}`);
      } else {
        alert('Ошибка при создании');
      }
    } catch (err: any) {
      alert('Ошибка: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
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
          <label className="form-label">Выберите үреэл</label>
          <select 
            className="form-select" 
            value={selectedUreel} 
            onChange={(e) => {
                setSelectedUreel(e.target.value);
                // Если выбрали свой текст, очищаем customText
                if (e.target.value) setCustomText('');
            }}
          >
            <option value="">-- Свой текст --</option>
            {ureels.map((u) => (
              <option key={u.id} value={u.id}>{u.title_ru}</option>
            ))}
          </select>
        </div>

        {/* Поле для своего текста, если выбран "-- Свой текст --" */}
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

        {/* ВЫБОР ДИЗАЙНА С КАРТИНКАМИ */}
        <div className="form-group">
          <label className="form-label">Выберите дизайн конверта</label>
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            {templates.map((t) => (
              <div
                key={t.id}
                onClick={() => setSelectedTemplate(t.id)}
                style={{
                  flex: 1,
                  height: '120px',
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
                  {t.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Сумма подарка (₽)</label>
          <input type="number" required min="108" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="form-input" />
        </div>

        <button type="submit" disabled={loading} className="form-button">
          {loading ? 'Создаём...' : 'Создать конверт'}
        </button>
      </form>
    </div>
  );
}