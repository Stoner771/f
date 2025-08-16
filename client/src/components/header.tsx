import { useState } from 'react';
import azronLogo from '@assets/755010605629e0ab18d7df7497652053_1755319182289.webp';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="relative bg-rich-black/90 backdrop-blur-md border-b border-electric-blue/20 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <img 
              src={azronLogo} 
              alt="AZRON Logo" 
              className="w-10 h-10 rounded-full border-2 border-electric-blue animate-electric-pulse object-cover"
              data-testid="azron-logo"
            />
            <h1 className="text-2xl font-bold text-white">
              <span className="text-electric-blue animate-glow">AZRON</span> Cheats 🐲
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="hover:text-electric-blue transition-colors duration-300 font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="hover:text-electric-blue transition-colors duration-300 font-medium"
              data-testid="nav-products"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-electric-blue transition-colors duration-300 font-medium"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-electric-blue"
            data-testid="mobile-menu-button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 space-y-4" data-testid="mobile-menu">
            <button 
              onClick={() => scrollToSection('home')}
              className="block hover:text-electric-blue transition-colors duration-300 font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="block hover:text-electric-blue transition-colors duration-300 font-medium"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block hover:text-electric-blue transition-colors duration-300 font-medium"
            >
              Contact
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
