export default function Hero() {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative py-20 lg:py-32 hero-bg overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-electric-blue rounded-full blur-3xl animate-electric-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-electric-cyan rounded-full blur-3xl animate-electric-pulse" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 animate-glow" data-testid="hero-title">
            🔥 <span className="text-electric-blue">Premium Cheats</span><br />
            for <span className="text-electric-cyan">Mobile & PC</span> 🔥
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto" data-testid="hero-description">
            Dominate the battlefield with our undetectable, premium gaming cheats. 
            Safe, reliable, and constantly updated.
          </p>
          
          {/* Hero Video Placeholder */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="electric-border">
              <div className="electric-content p-4">
                <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow">
                  <div className="text-center">
                    <svg className="w-16 h-16 text-electric-blue mb-4 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                    </svg>
                    <p className="text-xl font-semibold text-electric-blue" data-testid="video-placeholder">AZRON Overview Video</p>
                    <p className="text-gray-400">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={scrollToProducts}
            className="bg-gradient-to-r from-electric-blue to-electric-cyan hover:from-electric-cyan hover:to-electric-blue text-white font-bold py-4 px-12 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-electric-blue/50 animate-electric-pulse"
            data-testid="button-buy-now"
          >
            <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
            </svg>
            Buy Now
          </button>
        </div>
      </div>
      
      {/* Electric divider */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent animate-lightning"></div>
    </section>
  );
}
