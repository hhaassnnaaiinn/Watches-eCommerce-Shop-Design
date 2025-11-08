import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onNavigate: (page: 'home' | 'product' | 'checkout' | 'account' | 'about' | 'contact') => void;
  currentPage: string;
}

export function Header({ cartItemsCount, onCartClick, onNavigate, currentPage }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-4">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-initial flex justify-center lg:justify-start">
            <button onClick={() => onNavigate('home')} className="text-2xl tracking-wider hover:opacity-80 transition-opacity">
              CHRONOS
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
            <button 
              onClick={() => onNavigate('home')}
              className={`text-sm tracking-wide hover:text-gray-600 transition-colors ${currentPage === 'home' ? 'border-b-2 border-black pb-1' : ''}`}
            >
              NEW ARRIVALS
            </button>
            <button 
              onClick={() => onNavigate('home')}
              className="text-sm tracking-wide hover:text-gray-600 transition-colors"
            >
              MEN
            </button>
            <button 
              onClick={() => onNavigate('home')}
              className="text-sm tracking-wide hover:text-gray-600 transition-colors"
            >
              WOMEN
            </button>
            <button 
              onClick={() => onNavigate('home')}
              className="text-sm tracking-wide hover:text-gray-600 transition-colors"
            >
              COLLECTIONS
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className={`text-sm tracking-wide hover:text-gray-600 transition-colors ${currentPage === 'about' ? 'border-b-2 border-black pb-1' : ''}`}
            >
              ABOUT
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className={`text-sm tracking-wide hover:text-gray-600 transition-colors ${currentPage === 'contact' ? 'border-b-2 border-black pb-1' : ''}`}
            >
              CONTACT
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button 
              className="hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onNavigate('account')}
              className={`hidden sm:block p-2 hover:bg-gray-100 rounded-full transition-colors ${currentPage === 'account' ? 'bg-gray-100' : ''}`}
            >
              <User className="w-5 h-5" />
            </button>
            <button 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
              onClick={onCartClick}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-in slide-in-from-top">
            <input
              type="text"
              placeholder="Search for watches..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              autoFocus
            />
          </div>
        )}

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                NEW ARRIVALS
              </button>
              <button 
                onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                MEN
              </button>
              <button 
                onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                WOMEN
              </button>
              <button 
                onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                COLLECTIONS
              </button>
              <button 
                onClick={() => { onNavigate('about'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                ABOUT
              </button>
              <button 
                onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left"
              >
                CONTACT
              </button>
              <button 
                onClick={() => { onNavigate('account'); setIsMobileMenuOpen(false); }}
                className="text-sm tracking-wide hover:text-gray-600 transition-colors text-left pt-3 border-t border-gray-200"
              >
                MY ACCOUNT
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
