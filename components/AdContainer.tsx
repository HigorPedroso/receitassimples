'use client';

import dynamic from 'next/dynamic';

// Usando dynamic import dentro de um Client Component
const GoogleAd = dynamic(() => import('@/components/GoogleAd'), {
  ssr: false
});

export default function AdContainer({ slot, style, testMode }: { 
  slot: string, 
  style?: React.CSSProperties,
  testMode?: boolean
}) {
  return (
    <div>
      <GoogleAd slot={slot} style={style} testMode={testMode} />
    </div>
  );
}