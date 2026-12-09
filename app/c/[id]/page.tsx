"use client";

import dynamic from 'next/dynamic';

// Отключаем серверный рендеринг для этого компонента
const CardContent = dynamic(() => import('./CardContent'), { ssr: false });

export default function CardPage() {
  return <CardContent />;
}