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
  display
}: GoogleAdProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const [canRender, setCanRender] = useState(false);
  const [loadedOnce, setLoadedOnce] = useState(false);
  const uniqueId = useRef(`ad-${slot}-${Math.random().toString(36).substring(2, 9)}`);

  // Aguarda o componente estar visível
  useEffect(() => {
    if (!adRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadedOnce) {
          setCanRender(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(adRef.current);

    return () => observer.disconnect();
  }, [loadedOnce]);

  // Executa adsbygoogle.push() apenas uma vez
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!canRender || loadedOnce) return;

    const tryInjectAd = () => {
      // Verificar se já existe um atributo data-adsbygoogle-status
      const ins = adRef.current?.querySelector("ins.adsbygoogle") as HTMLElement;

      if (ins && !ins.getAttribute("data-adsbygoogle-status")) {
        try {
          console.log(`Initializing ad slot: ${slot} with ID: ${uniqueId.current}`);
          // Adicionar um pequeno atraso para garantir que o DOM esteja completamente pronto
          setTimeout(() => {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
            setLoadedOnce(true);
          }, 100);
        } catch (e) {
          console.error("Adsense Error", e);
        }
      }
    };

    // Verificar se o elemento tem dimensões válidas
    const checkDimensions = () => {
      if (adRef.current) {
        const rect = adRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          tryInjectAd();
        } else {
          // Se o elemento não tiver dimensões, tente novamente em 200ms
          setTimeout(checkDimensions, 200);
        }
      }
    };

    // Aguardar que a página esteja totalmente carregada
    if (document.readyState === "complete") {
      checkDimensions();
    } else {
      const onLoad = () => {
        checkDimensions();
        window.removeEventListener("load", onLoad);
      };
      window.addEventListener("load", onLoad);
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
      {canRender && !loadedOnce && (
        <ins
          className="adsbygoogle"
          data-ad-client="ca-pub-7861501292446252"
          data-ad-slot={slot}
          data-full-width-responsive={responsive ? "true" : "false"}
          style={{
          display: display ? display: "block",
          width: width ? `${width}px` : "100%",
          height: height ? `${height}px` : "auto",
        }}
        data-adtest= "on"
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