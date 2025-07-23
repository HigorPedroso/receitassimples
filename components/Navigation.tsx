'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface Category {
  id: number;
  name: string;
  slug: string;
}

// Add useRouter to the existing imports
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Navigation() {
  // Add new state for search
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState<number | undefined>();
  const router = useRouter();
  //const [categories, setCategories] = useState<Category[]>([]);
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
  }, [ isMenuVisible]);

  const toggleMenu = () => {
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen(!isMobileMenuOpen);
    } else {
      setIsMenuVisible(!isMenuVisible);
    }
  };

  // Remove the fetchCategories useEffect and replace with static categories
  const [categories] = useState<Category[]>([
    { id: 1, name: 'Fit', slug: 'fit' },
    { id: 2, name: 'Gourmet', slug: 'gourmet' },
    { id: 3, name: 'Não sabe cozinhar', slug: 'nao' },
    { id: 4, name: 'Veggie', slug: 'veggie' },
    { id: 5, name: 'Air Fryer', slug: 'airfryer' },
  ]);
  
  // Remove the old fetchCategories useEffect
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        if (!response.ok) throw new Error('Failed to fetch categories');
        const data = await response.json();
        
        const veggieCategory = data.find((cat: Category) => cat.id === 1);
        const otherCategories = data.filter((cat: Category) => cat.id !== 1);
        otherCategories.sort((a: Category, b: Category) => a.name.localeCompare(b.name));
        
        const sortedCategories = [...otherCategories];
        if (veggieCategory) {
          sortedCategories.push(veggieCategory);
        }

        //setCategories(sortedCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  const [isSearching, setIsSearching] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
      e.preventDefault();
      const searchInput = (e.target as HTMLFormElement).querySelector('input');
      const searchTerm = searchInput?.value.trim();
      
      if (searchTerm) {
        setIsSearching(true);
        setTimeout(() => {
          router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
          setIsSearching(false);
        }, 1500);
      }
    };
  
  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
  };

  return (
    <>
      <div className="sticky top-0 z-50">
        <nav className={`bg-white shadow-lg transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className={`flex items-center text-primary cursor-pointer ${isSearchExpanded ? 'hidden md:flex' : ''}`} onClick={toggleMenu}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span className="hidden md:inline ml-2 font-medium">Menu</span>
              </div>
              
              <div className={`absolute left-1/2 transform -translate-x-1/2 ${isSearchExpanded ? 'hidden md:block' : ''}`}>
                {/* Envolvendo o logo em um Link para a página inicial */}
                <Link href="/" aria-label="Ir para a página inicial">
                  {/* Logo responsivo com versão específica para mobile */}
                  <picture>
                    {/* Versão WebP para melhor compressão em navegadores modernos */}
                    <source
                      media="(max-width: 767px)"
                      type="image/webp"
                      srcSet="/images/logo-mobile.webp"
                    />
                    {/* Versão PNG fallback para mobile */}
                    <source
                      media="(max-width: 767px)"
                      srcSet="/images/logo-mobile.png"
                    />
                    {/* Versão WebP para desktop */}
                    <source
                      media="(min-width: 768px)"
                      type="image/webp"
                      srcSet="/images/logo.webp"
                    />
                    {/* Next.js Image component para carregar a versão adequada */}
                    <Image
                      src="/images/logo.png"
                      alt="Receitas Simples"
                      width={220}
                      height={55}
                      className="h-14 md:h-36 w-auto object-contain cursor-pointer"
                      priority
                      quality={90}
                      sizes="(max-width: 768px) 220px, 700px"
                      style={{ backgroundColor: 'transparent' }}
                    />
                  </picture>
                </Link>
              </div>
  
              <div className="flex items-center space-x-4">
                <form onSubmit={handleSearch} className="relative flex items-center">
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isSearchExpanded ? 'w-[85vw] opacity-100' : 'w-0 opacity-0 md:w-auto md:opacity-100'
                  }`}>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Procurar receitas..."
                        className={`pl-3 pr-10 py-2 border border-primary rounded-full focus:outline-none focus:border-primary-dark transition-all duration-300 ${
                          isSearchExpanded 
                            ? 'w-full h-16' 
                            : 'md:w-auto hidden md:block'
                        }`}
                      />
                      {isSearching && (
                        <div className="absolute inset-0 bg-[#ff4800]/5 rounded-full overflow-hidden">
                          <div className="h-full w-[200%] relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff4800]/20 to-transparent animate-buffer-progress"></div>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff4800]/20 to-transparent animate-buffer-progress-delayed"></div>
                          </div>
                        </div>
                      )}
                      <button 
                        type="submit" 
                        className={`absolute right-3 top-1/2 transform -translate-y-1/2 text-primary ${
                          isSearchExpanded ? 'block' : 'hidden md:block'
                        }`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={toggleSearch}
                    className="md:hidden h-16 flex items-center justify-center"
                  >
                    {isSearchExpanded ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </nav>
        {/* Mobile Menu */}
        <div 
          className={`fixed inset-0 bg-opacity-25 backdrop-blur-sm transition-opacity md:hidden ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`} 
          onClick={toggleMenu}
        >
          <div 
            className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
              isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-primary">Menu</h2>
                <button onClick={toggleMenu} className="text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col space-y-4">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={category.slug === 'airfryer' ? '/airfryer' : `/categoria/${category.id}`}
                    className="text-gray-700 hover:text-[#ff4800] transition-colors duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-6">

              <Link
                href="/receita/random"
                className="block w-full bg-[#ff4800] text-white text-center py-4 rounded-lg font-medium hover:bg-[#ff4800]/90 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                onClick={async (e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  const response = await fetch('/receita/random');
                  if (response.ok) {
                    window.location.href = response.url;
                  }
                }}
              >
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Surpreenda-me!
              </Link>

                <div className="relative w-32 h-32 mx-auto">
                  <Image
                    src="/images/chef_happy.png"
                    alt="Chef feliz"
                    fill
                    className="object-contain"
                  />
                </div>
                
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Menu */}
        <div 
          ref={menuRef} 
          className="bg-white border-b overflow-hidden transition-all duration-300 ease-in-out hidden md:block"
          style={{ 
            maxHeight: isMenuVisible ? `${menuHeight}px` : '0',
            opacity: isMenuVisible ? 1 : 0,
            visibility: isMenuVisible ? 'visible' : 'hidden'
          }}
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-center space-x-8 py-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={category.slug === 'airfryer' ? '/airfryer' : `/categoria/${category.id}`}
                  className="text-gray-700 hover:text-[#ff4800] transition-colors duration-200"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}