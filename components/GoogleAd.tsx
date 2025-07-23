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
  const isInitialized = useRef(false);
  const uniqueId = useRef(`ad-${slot}-${Math.random().toString(36).substring(2, 9)}`);

  useEffect(() => {
    // Verifica se já foi inicializado para prevenir duplicações
    if (isInitialized.current) return;

    // Função para inicializar o anúncio apenas uma vez
    const initAd = () => {
      if (
        adRef.current &&
        adRef.current.querySelector('.adsbygoogle') && 
        typeof window !== "undefined" &&
        window.adsbygoogle
      ) {
        try {
          console.log(`Initializing ad slot: ${slot} with ID: ${uniqueId.current}`);
          // Usando type assertion para evitar o erro
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          isInitialized.current = true;
        } catch (e) {
          console.error("Adsense Error", e);
        }
      }
    };

    // Tenta inicializar uma vez imediatamente
    if (document.readyState === 'complete') {
      initAd();
    } else {
      // Ou aguarda o carregamento completo da página
      window.addEventListener('load', initAd);
    }

    // Limpa o evento quando o componente é desmontado
    return () => {
      window.removeEventListener('load', initAd);
    };
  }, [slot]);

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
          minHeight: "250px",
        }}
      >
        <p>Anúncio (Modo de Teste - Não contabilizado)</p>
        <p>Slot: {slot}</p>
      </div>
    );
  }

  // Em produção, renderize o script do Google Adsense
  return (
    <div ref={adRef} style={{...style, minHeight: "250px"}} id={uniqueId.current}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", height: "100%", width: "100%" }}
        data-ad-client="ca-pub-7861501292446252"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
        data-adtest="on"
      />
    </div>
  );
}

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

// declare global {
//   interface Window {
//     adsbygoogle: unknown[];
//   }
// }