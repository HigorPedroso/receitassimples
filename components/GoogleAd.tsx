"use client";

import { useEffect, useRef } from "react";

interface GoogleAdProps {
  slot: string;
  style?: React.CSSProperties;
}

export default function GoogleAd({ slot, style }: GoogleAdProps) {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (
        adRef.current &&
        adRef.current.offsetWidth > 0 &&
        typeof window !== "undefined" &&
        (window.adsbygoogle = window.adsbygoogle || [])
      ) {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          clearInterval(interval);
        } catch (e) {
          console.error("Adsense Error", e);
        }
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={adRef}>
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          textAlign: "center",
          width: "100%",
          ...(style || {}),
        }}
        data-ad-client="ca-pub-7861501292446252"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
