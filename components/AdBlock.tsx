'use client';

import { useEffect } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export default function AdBlock() {
  useEffect(() => {
    try {
      // Initialize ads when component mounts
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error('Ad error:', error);
    }
  }, []);

  return (
    <div className="my-6 text-center">
      {/* Mobile ad (hidden on desktop) */}
      <div className="block md:hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-7861501292446252"
          data-ad-slot="5507812628"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
      
      {/* Desktop ad (hidden on mobile) */}
      <div className="hidden md:block">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-7861501292446252"
          data-ad-slot="4749264723"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}