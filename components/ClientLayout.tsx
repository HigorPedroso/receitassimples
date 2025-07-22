// components/ClientLayout.tsx
'use client';

import dynamic from 'next/dynamic';

const Navigation = dynamic(() => import('@/components/Navigation'), {
  ssr: false,
  loading: () => <nav aria-label="Loading navigation" className="h-16 bg-white shadow-sm"></nav>
});

const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: false,
  loading: () => <footer className="h-24 bg-gray-100"></footer>
});

export default function ClientLayout({ children, isAdminRoute }: { 
  children: React.ReactNode;
  isAdminRoute: boolean;
}) {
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

      {!isAdminRoute && (
        <footer role="contentinfo">
          <Footer />
        </footer>
      )}
    </>
  );
}