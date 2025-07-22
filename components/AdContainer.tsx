'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Usando dynamic import dentro de um Client Component
const GoogleAd = dynamic(() => import('@/components/GoogleAd'), {
  ssr: false
});

export default function AdContainer({ slot, style }: { slot: string, style?: React.CSSProperties }) {
  return (
    <div>
      <GoogleAd slot={slot} style={style} />
    </div>
  );
}