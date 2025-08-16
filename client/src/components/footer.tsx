import azronLogo from '@assets/755010605629e0ab18d7df7497652053_1755319182289.webp';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-rich-black border-t border-electric-blue/20 py-12" id="contact">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <img 
              src={azronLogo} 
              alt="AZRON Logo" 
              className="w-10 h-10 rounded-full border-2 border-electric-blue animate-electric-pulse object-cover"
              data-testid="footer-logo"
            />
            <h3 className="text-2xl font-bold text-white">
              <span className="text-electric-blue animate-glow">AZRON</span> Cheats 🐲
            </h3>
          </div>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto" data-testid="footer-description">
            Premium gaming cheats with unmatched safety and reliability. 
            Join thousands of satisfied customers dominating the battlefield.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-gray-400 hover:text-electric-blue transition-colors"
              data-testid="footer-nav-home"
            >
              <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
              <span>Home</span>
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-gray-400 hover:text-electric-blue transition-colors"
              data-testid="footer-nav-products"
            >
              <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"/>
              </svg>
              <span>Products</span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-400 hover:text-electric-blue transition-colors"
              data-testid="footer-nav-contact"
            >
              <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              <span>Contact</span>
            </button>
          </div>
          
          <div className="border-t border-electric-blue/20 pt-8">
            <p className="text-electric-blue font-semibold text-lg animate-glow" data-testid="footer-copyright">
              © 2025 AZRON Cheats 🐲 | Safe & Secure
            </p>
            <p className="text-gray-400 text-sm mt-2">
              All transactions are secured with UPI encryption
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
