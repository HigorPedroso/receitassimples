'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = () => {
    alert(123)
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    alert(123)
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-[#ff4800]">
            Receitas Simples
          </Link>

          <div className="w-96">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Buscar receitas..."
                className="w-full px-4 py-2 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ff4800]"
              />
              <button
                onClick={handleSearch}
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <svg
                  className="w-5 h-5 text-gray-500 hover:text-[#ff4800]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <nav className="hidden md:flex space-x-6">
            <Link href="/recipes" className="text-gray-600 hover:text-[#ff4800]">
              Todas as Receitas
            </Link>
            <Link href="/category/massas" className="text-gray-600 hover:text-[#ff4800]">
              Massas
            </Link>
            <Link href="/category/sobremesas" className="text-gray-600 hover:text-[#ff4800]">
              Sobremesas
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}