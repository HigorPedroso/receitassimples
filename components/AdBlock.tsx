'use client';

import Script from 'next/script';

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

export default function AdBlock() {
  return (
    <>
    
      {/* Script do AdSense */}
      <Script
        id="adsense-script"
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
        data-ad-client="ca-pub-7861501292446252"
        async
        onLoad={() => {
          try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          } catch (error) {
            console.error('Adsbygoogle script error:', error);
          }
        }}
      />

      <div className="my-6 text-center" style={{ width: "100%" }}>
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
        <div className="hidden md:block" style={{ width: "100%" }}>  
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
    </>
  );
}
