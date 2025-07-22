// components/ClientLayout.tsx
'use client';

import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ClientLayout({ 
  children,
  isAdminRoute 
}: {
  children: React.ReactNode;
  isAdminRoute: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  
  // Evite renderizações desnecessárias em componentes não críticos
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {!isAdminRoute && (
        <header role="banner">
          <Navigation />
        </header>
      )}
      
      <main 
        id="main-content"
        role="main"
        className={`flex-grow ${!isAdminRoute ? 'container max-w-6xl mx-auto px-4 py-8' : ''}`}
      >
        {children}
      </main>

      {!isAdminRoute && mounted && (
        <footer role="contentinfo">
          <Footer />
        </footer>
      )}
    </>
  );
}