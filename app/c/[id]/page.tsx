"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CardPage({ params }: { params: { id: string } }) {
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCard() {
      try {
        // Динамический импорт — выполняется только в браузере, сборщик его не трогает
        const { getSupabase } = await import('@/lib/supabase');
        const supabase = getSupabase();
        
        const { data, error: dbError } = await supabase
          .from('cards')
          .select('*, ureel(*)')
          .eq('id', params.id)
          .single();
        
        if (dbError) {
          setError(dbError.message);
        } else {
          setCard(data);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCard();
  }, [params.id]);

  if (loading) {
    return <div className="text-center p-10 text-xl">Загрузка...</div>;
  }

  if (error || !card) {
    return (
      <div className="text-center p-10">
        <p className="text-xl mb-4 text-red-500">Ошибка: {error || 'Конверт не найден'}</p>
        <Link href="/" className="text-blue-600 underline">На главную</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F9FA] p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center border-t-8 border-[#1E3A8A]">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Вам конверт!</h1>
        <p className="text-gray-500 mb-6">От: {card.sender_name}</p>
        
        {card.ureel && (
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <p className="font-semibold text-[#1E3A8A] mb-2">{card.ureel.title_ru}</p>
            <p className="text-gray-700 italic">"{card.ureel.text_ru}"</p>
          </div>
        )}

        <div className="text-4xl font-bold text-[#1E3A8A] mb-6">
          {card.amount} ₽
        </div>

        <button className="w-full bg-green-600 text-white text-lg font-semibold py-3 rounded-lg hover:bg-green-700 transition-colors">
          Забрать подарок
        </button>
        
        <p className="text-xs text-gray-400 mt-4">Скоро здесь будет перевод через СБП</p>
      </div>
    </main>
  );
}