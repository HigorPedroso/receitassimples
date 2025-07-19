"use client";

import { useEffect } from "react";

interface GoogleAdProps {
  slot: string;
  style?: React.CSSProperties;
}

export default function GoogleAd({ slot, style }: GoogleAdProps) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("Adsense error", e);
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={style || { display: "block", textAlign: "center" }}
      data-ad-client="ca-pub-7861501292446252"
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
