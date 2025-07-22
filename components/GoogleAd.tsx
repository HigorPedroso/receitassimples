"use client";

import React, { useEffect, useRef } from "react";

interface GoogleAdProps {
  slot: string;
  format?: string;
  style?: React.CSSProperties;
  responsive?: boolean;
  testMode?: boolean;
}

export default function GoogleAd({
  slot,
  format = "auto",
  style = {},
  responsive = true,
  testMode = false,
}: GoogleAdProps) {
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

  // Se estiver em modo de teste, renderize apenas um placeholder
  if (testMode) {
    return (
      <div
        style={{
          ...style,
          backgroundColor: "#f0f0f0",
          border: "1px dashed #ccc",
          padding: "20px",
          textAlign: "center",
          color: "#888",
        }}
      >
        <p>Anúncio (Modo de Teste - Não contabilizado)</p>
        <p>Slot: {slot}</p>
      </div>
    );
  }

  // Em produção, renderize o script do Google Adsense
  return (
    <div style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-7861501292446252"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
        data-adtest="on"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (adsbygoogle = window.adsbygoogle || []).push({});
          `,
        }}
      />
    </div>
  );
}
