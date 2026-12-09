import { Suspense } from 'react';
import CardContent from './CardContent';

export default function CardPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="text-center p-10 text-xl">Загрузка конверта...</div>}>
      <CardWrapper params={params} />
    </Suspense>
  );
}

async function CardWrapper({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CardContent id={id} />;
}