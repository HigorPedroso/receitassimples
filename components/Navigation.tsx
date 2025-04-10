'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import RecipeCarousel from './RecipeCarousel';

// Add this interface near the top with other imports
interface Category {
  id: number;
  name: string;
  slug: string;
}

// Add useRouter to the existing imports
import { useRouter } from 'next/navigation';

export default function Navigation() {
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState<number | undefined>();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  // Separate useEffect for scroll handling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 50) {
        setIsScrolled(true);
        setIsMenuVisible(false);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Separate useEffect for menu height
  useEffect(() => {
    const updateMenuHeight = () => {
      if (menuRef.current) {
        const height = menuRef.current.scrollHeight;
        setMenuHeight(height);
      }
    };

    updateMenuHeight();
    // Update height when menu visibility changes
    if (isMenuVisible) {
      updateMenuHeight();
    }
  }, [categories, isMenuVisible]);

  const toggleMenu = () => {
    setIsMenuVisible(!isMenuVisible);
  };

  // Add this useEffect for fetching categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (!response.ok) throw new Error('Failed to fetch categories');
        const data = await response.json();
        
        const veggieCategory = data.find(cat => cat.id === 1);
        const otherCategories = data.filter(cat => cat.id !== 1);
        otherCategories.sort((a, b) => a.name.localeCompare(b.name));
        
        const sortedCategories = [...otherCategories];
        if (veggieCategory) {
          sortedCategories.push(veggieCategory);
        }

        setCategories(sortedCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const searchInput = (e.target as HTMLFormElement).querySelector('input');
    const searchTerm = searchInput?.value.trim();
    
    if (searchTerm) {
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      if (searchInput) searchInput.value = '';
    }
  };

  return (
    <>
      <div className="sticky top-0 z-50">
        <nav className={`bg-white shadow-lg transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center text-primary cursor-pointer" onClick={toggleMenu}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="ml-2 font-medium">Menu</span>
              </div>
              
              <a href="/" className="absolute left-1/2 transform -translate-x-1/2">
                <Image
                  src="/images/logo.png"
                  alt="Receitas Simples"
                  width={700}
                  height={175}
                  className="h-36 w-auto object-contain"
                  priority
                  style={{ backgroundColor: 'transparent' }}
                />
              </a>
  
              <div className="flex items-center space-x-4">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Procurar receitas..."
                    className="pl-3 pr-10 py-2 border border-primary rounded-full focus:outline-none focus:border-primary-dark"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </nav>
        <div ref={menuRef} className="bg-white border-b overflow-hidden transition-all duration-300 ease-in-out"
          style={{ 
            maxHeight: isMenuVisible ? `${menuHeight}px` : '0',
            opacity: isMenuVisible ? 1 : 0,
            visibility: isMenuVisible ? 'visible' : 'hidden'
          }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-center space-x-8 py-6">
              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`/category/${category.id}`}
                  className="text-gray-700 hover:text-[#ff4800] transition-colors duration-200"
                >
                  {category.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}