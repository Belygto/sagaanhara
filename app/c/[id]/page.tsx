import { Suspense } from 'react';
import CardContent from './CardContent';

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <Suspense fallback={<div className="text-center p-10 text-xl">Загрузка конверта...</div>}>
      <CardContent id={id} />
    </Suspense>
  );
}