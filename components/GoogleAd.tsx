"use client";

import React, { useEffect, useRef, useState } from "react";

interface GoogleAdProps {
  slot: string;
  format?: string;
  style?: React.CSSProperties;
  responsive?: boolean;
  testMode?: boolean;
  width?: number;
  height?: number;
  display?: string;
}

export default function GoogleAd({
  slot,
  style = {},
  responsive = true,
  testMode = false,
  width,
  height,
  display,
  format
}: GoogleAdProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const [canRender, setCanRender] = useState(false);
  const [loadedOnce, setLoadedOnce] = useState(false);
  const uniqueId = useRef(`ad-${slot}-${Math.random().toString(36).substring(2, 9)}`);

  // Observa visibilidade
  useEffect(() => {
    if (!adRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCanRender(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(adRef.current);

    return () => observer.disconnect();
  }, []);

  // Inicializa adsbygoogle
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!canRender || loadedOnce) return;

    const ins = adRef.current?.querySelector("ins.adsbygoogle") as HTMLElement;
    if (ins && !ins.getAttribute("data-adsbygoogle-status")) {
      setTimeout(() => {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          setLoadedOnce(true);
        } catch (e) {
          console.error("Adsense Error", e);
        }
      }, 100);
    }
  }, [canRender, loadedOnce, slot]);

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
          minHeight: "250px",
        }}
      >
        <p>Anúncio (Modo de Teste)</p>
        <p>Slot: {slot}</p>
      </div>
    );
  }

  return (
    <div ref={adRef} id={uniqueId.current}>
      {canRender && (
        <ins
          className="adsbygoogle"
          data-ad-client="ca-pub-7861501292446252"
          data-ad-slot={slot}
          data-full-width-responsive={responsive ? "true" : "false"}
          style={{
            display: display ?? "inline-block",
            width: width ? `${width}px` : "100%",
            height: height ? `${height}px` : "auto",
            ...style,
          }}
          data-adtest="on"
          data-ad-format={format ? format : ""}
        />
      )}
    </div>
  );
}

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}
