'use client';

import { useEffect, useState } from 'react';

import Loading from '@/components/shared/Loading';

export default function InitialLoading() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return <Loading />;
}