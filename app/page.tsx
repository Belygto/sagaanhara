import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F9FA] text-gray-800 font-sans flex flex-col items-center justify-center p-6">
      {/* Шапка */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-5xl font-bold text-[#1E3A8A] mb-4 tracking-tight">
          Сагаан hараар!
        </h1>
        <p className="text-2xl text-gray-600 mb-2 font-medium">
          Yөрөөлөө илгээгты
        </p>
        <p className="text-lg text-gray-500 mb-8">
          Отправьте благопожелание с подарком
        </p>
        
        <Link 
          href="/create" 
          className="inline-block bg-[#1E3A8A] text-white text-xl font-semibold px-10 py-4 rounded-full shadow-lg hover:bg-blue-800 transition-colors duration-300"
        >
          Создать конверт
        </Link>
      </div>

      {/* Как это работает */}
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
          <div className="text-4xl mb-4">📜</div>
          <h3 className="text-xl font-bold mb-2">1. Выберите үреэл</h3>
          <p className="text-gray-500">Выберите благопожелание из библиотеки или напишите своё.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
          <div className="text-4xl mb-4">🎁</div>
          <h3 className="text-xl font-bold mb-2">2. Укажите сумму</h3>
          <p className="text-gray-500">Введите сумму подарка и выберите красивый конверт.</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
          <div className="text-4xl mb-4">💌</div>
          <h3 className="text-xl font-bold mb-2">3. Отправьте ссылку</h3>
          <p className="text-gray-500">Поделитесь ссылкой в WhatsApp или Telegram. Получатель заберёт подарок.</p>
        </div>
      </div>
    </main>
  );
}