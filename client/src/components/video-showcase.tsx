export default function VideoShowcase() {
  return (
    <section className="py-20 bg-dark-navy/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-electric-blue animate-glow" data-testid="showcase-title">
            <svg className="w-10 h-10 inline mr-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
            </svg>
            Product Showcase
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Watch our cheats in action and see the difference premium quality makes
          </p>
        </div>

        {/* Live Showcase Video */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="electric-border">
            <div className="electric-content p-4">
              <div className="aspect-video rounded-lg overflow-hidden video-glow">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/pLggoHGUR7g" 
                  title="AZRON Cheats Live Showcase" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className="rounded-lg"
                  data-testid="youtube-showcase-video"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-2xl font-bold text-electric-blue mb-2">Live Product Demonstration</h3>
                <p className="text-gray-300">See our cheats working in real-time gameplay</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Video Placeholders */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Mobile Cheats Demo */}
          <div className="electric-border">
            <div className="electric-content p-4">
              <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow mb-4">
                <div className="text-center">
                  <svg className="w-12 h-12 text-electric-blue mb-2 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zM8 14a1 1 0 100 2h4a1 1 0 100-2H8z"/>
                  </svg>
                  <p className="text-lg font-semibold text-electric-blue">Mobile Demos</p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Mobile Aimbot Showcase</h3>
              <p className="text-gray-400">Precision aiming on mobile devices</p>
            </div>
          </div>

          {/* PC Cheats Demo */}
          <div className="electric-border">
            <div className="electric-content p-4">
              <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow mb-4">
                <div className="text-center">
                  <svg className="w-12 h-12 text-electric-blue mb-2 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd"/>
                  </svg>
                  <p className="text-lg font-semibold text-electric-blue">PC Demos</p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">PC Panel Features</h3>
              <p className="text-gray-400">Advanced PC gaming enhancement</p>
            </div>
          </div>

          {/* Safety Demo */}
          <div className="electric-border">
            <div className="electric-content p-4">
              <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow mb-4">
                <div className="text-center">
                  <svg className="w-12 h-12 text-electric-blue mb-2 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <p className="text-lg font-semibold text-electric-blue">Safety First</p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Anti-Ban Protection</h3>
              <p className="text-gray-400">How we keep your accounts safe</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Electric divider */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent animate-lightning"></div>
    </section>
  );
}
