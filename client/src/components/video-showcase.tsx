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
                <iframe
                  className="w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/S2wOFEtMiq4?si=tO8NoLzcoMI3gnjD"
                  title="Mobile Aimbot Showcase"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Mobile Aimbot Showcase</h3>
              <p className="text-gray-400">Precision aiming on mobile devices</p>
            </div>
          </div>

          {/* PC Cheats Demo */}
          <div className="electric-border">
            <div className="electric-content p-4">
              <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow mb-4">
                <iframe
                  className="w-full h-full rounded-lg"
                  src="https://www.youtube.com/embed/qT2FpGsnBJc?si=mstVjAsOY2Q6vNpv"
                  title="PC Panel Features"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">PC Panel Features</h3>
              <p className="text-gray-400">Advanced PC gaming enhancement</p>
            </div>
          </div>


      {/* Safety Demo */}
      <div className="electric-border">
        <div className="electric-content p-4">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-electric-cyan/20 rounded-lg flex items-center justify-center video-glow mb-4">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/xU33ypk8RaQ?si=Gx5PC7yQX5aUQUMr"
              title="Anti-Ban Protection"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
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
