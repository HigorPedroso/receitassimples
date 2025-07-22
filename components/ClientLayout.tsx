// components/ClientLayout.tsx
'use client';

import React, { Suspense, lazy } from 'react';

// Lazy load para componentes pesados
const Navigation = lazy(() => import('@/components/Navigation'));
const Footer = lazy(() => import('@/components/Footer'));

interface ClientLayoutProps {
  children: React.ReactNode;
  isAdminRoute: boolean;
}

export default function ClientLayout({ children, isAdminRoute }: ClientLayoutProps) {
  return (
    <>
      {!isAdminRoute && (
        <header role="banner">
          <Suspense fallback={<div className="h-16 bg-white shadow-sm" />}>
            <Navigation />
          </Suspense>
        </header>
      )}
      
      {/* Main content */}
      <main id="main-content" role="main" className="flex-grow">
        {children}
      </main>

      {!isAdminRoute && (
        <footer role="contentinfo">
          <Suspense fallback={<div className="h-24 bg-gray-100" />}>
            <Footer />
          </Suspense>
        </footer>
      )}
    </>
  );
}