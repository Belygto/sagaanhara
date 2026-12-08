"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateCard() {
  const router = useRouter();
  const [ureels, setUreels] = useState<any[]>([]);
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [amount, setAmount] = useState(500);
  const [selectedUreel, setSelectedUreel] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchUreels() {
      try {
        const { getSupabase } = await import('@/lib/supabase');
        const supabase = getSupabase();
        const { data } = await supabase.from('ureel').select('*');
        if (data) setUreels(data);
      } catch (err) {
        console.error('Ошибка загрузки үреэл:', err);
      }
    }
    fetchUreels();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { getSupabase } = await import('@/lib/supabase');
      const supabase = getSupabase();

      const { data, error } = await supabase
        .from('cards')
        .insert([
          {
            sender_name: senderName,
            recipient_name: recipientName,
            amount: amount,
            ureel_id: selectedUreel || null,
            status: 'created',
          },
        ])
        .select();

      if (error) {
        alert('Ошибка при создании: ' + error.message);
      } else if (data && data[0]) {
        router.push(`/c/${data[0].id}`);
      }
    } catch (err: any) {
      alert('Ошибка: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] p-6 flex flex-col items-center">
      <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-lg mt-10">
        <h1 className="text-3xl font-bold text-[#1E3A8A] mb-6 text-center">Создать конверт</h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">От кого</label>
            <input 
              type="text" 
              required 
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" 
              placeholder="Ваше имя"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Кому</label>
            <input 
              type="text" 
              required 
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" 
              placeholder="Имя получателя"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Выберите үреэл</label>
            <select 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={selectedUreel}
              onChange={(e) => setSelectedUreel(e.target.value)}
            >
              <option value="">-- Свой текст --</option>
              {ureels.map((u) => (
                <option key={u.id} value={u.id}>{u.title_ru}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Сумма подарка (₽)</label>
            <input 
              type="number" 
              required 
              min="108"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#1E3A8A] text-white text-lg font-semibold py-3 rounded-lg hover:bg-blue-800 transition-colors mt-4 disabled:opacity-50"
          >
            {loading ? 'Создаём...' : 'Создать конверт'}
          </button>
        </form>
      </div>
    </main>
  );
}