"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation'; // Берем ID из URL
import Link from 'next/link';

export default function CardContent() {
  const params = useParams(); // Получаем ID из адреса
  const id = params.id as string; // Приводим к строке

  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/cards/${id}`)
// ... дальше весь остальной код без изменений