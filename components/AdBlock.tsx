'use client';

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

interface adBlockProps {
  slot: string;
}

export default function AdBlock({ slot }: adBlockProps) {
  return (
    <>
      <div className="my-6 text-center" style={{ width: "100%" }}>

        {/* Desktop ad (hidden on mobile) */}
        <div className="hidden md:block" style={{ width: "100%" }}>  
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-7861501292446252"
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </>
  );
}
