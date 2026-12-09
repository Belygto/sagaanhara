"use client";

import dynamic from 'next/dynamic';

const CardContent = dynamic(() => import('./CardContent'), { ssr: false });

export default function CardPage() {
  return <CardContent />;
}