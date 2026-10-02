'use client';
import { useEffect, useState } from 'react';
import Loading from '@/components/shared/Loading';

export default function InitialLoading() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);
  if (!loading) {
    return null;
  }
  return <Loading />;
}