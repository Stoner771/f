import { Product } from '@/types';

interface ProductsProps {
  onOpenCheckout: (productName: string, price: number, duration: string, selectedSubscription?: {duration: string, price: number}) => void;
}

const mobileProducts: Product[] = [
  {
    id: 'aimbot-location',
    name: 'Aimbot & Location Lock',
    price: 499,
    duration: '2 Months',
    category: 'mobile',
    features: [
      'Works in selected location',
      'Stable & Safe',
      'Main ID Safe',
      'No-Root Needed'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 499 }
    ]
  },
  {
    id: 'aimbot-main-safe',
    name: 'Aimbot Pack Main ID Safe',
    price: 1499,
    duration: '31 Days',
    category: 'mobile',
    features: [
      'Aimbot + Adjustable FOV',
      'ESP (Enemies)',
      'Anti-Ban',
      'No-Root Needed'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 1499 }
    ]
  },
  {
    id: 'aimkill-pack',
    name: 'AimKill Pack',
    price: 1999,
    duration: '31 Days',
    category: 'mobile',
    features: [
      'Aimbot + FOV + AimKill + Fast Gun Switch',
      'Speed Hack',
      'ESP (Full Visibility)',
      'Anti-Ban',
      'No-Root Needed'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 1999 }
    ]
  }
];

const pcProducts: Product[] = [
  {
    id: 'emulator-bypass',
    name: 'AZRON Emulator Bypass',
    price: 1999,
    duration: '31 Days',
    category: 'pc',
    features: [
      'Anti-Ban Protection',
      'ADB Bypass',
      'Lobby Bypass',
      'Streamer Mode',
      'Internet Block/Unblock',
      '32-bit & 64-bit Support'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 1999 }
    ]
  },
  {
    id: 'external-panel',
    name: 'AZRON External',
    price: 999,
    duration: '31 Days',
    category: 'pc',
    features: [
      'Aimbot Types',
      'Sniper Settings',
      'Chams Menu',
      'RGB ESP',
      'Custom Keybinds'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 999 }
    ]
  },
  {
    id: 'combo-panel',
    name: 'AZRON Combo',
    price: 999,
    duration: '31 Days',
    category: 'pc',
    features: [
      'Aimbot',
      'ESP',
      'Speed Hack',
      'Telekill',
      'Ghost Hack',
      'Streamer Mode'
    ],
    subscriptions: [
      { duration: '7 Days', price: 399 },
      { duration: '15 Days', price: 799 },
      { duration: '31 Days', price: 1999 }
    ]
  }
];

const getIconForFeature = (feature: string) => {
  if (feature.includes('Aimbot') || feature.includes('crosshairs')) return '🎯';
  if (feature.includes('ESP') || feature.includes('eye')) return '👁';
  if (feature.includes('Speed') || feature.includes('bolt')) return '⚡';
  if (feature.includes('Anti-Ban') || feature.includes('shield')) return '🛡';
  if (feature.includes('Mobile') || feature.includes('No-Root')) return '📱';
  if (feature.includes('Ghost')) return '👻';
  if (feature.includes('Kill')) return '💀';
  if (feature.includes('Location')) return '📍';
  if (feature.includes('Streamer') || feature.includes('video')) return '📺';
  if (feature.includes('Safe') || feature.includes('Stable')) return '✅';
  if (feature.includes('ADB') || feature.includes('USB')) return '🔧';
  if (feature.includes('Lobby') || feature.includes('door')) return '🏠';
  if (feature.includes('Internet') || feature.includes('wifi')) return '🌐';
  if (feature.includes('32-bit') || feature.includes('64-bit')) return '⚙️';
  if (feature.includes('RGB') || feature.includes('rainbow')) return '🌈';
  if (feature.includes('Chams') || feature.includes('palette')) return '🎨';
  if (feature.includes('Sniper') || feature.includes('search')) return '🔭';
  if (feature.includes('Keybinds') || feature.includes('keyboard')) return '⌨️';
  if (feature.includes('Telekill') || feature.includes('magic')) return '🪄';
  return '✨';
};

function ProductCard({ product, onOpenCheckout }: { product: Product; onOpenCheckout: (name: string, price: number, duration: string, selectedSubscription?: {duration: string, price: number}) => void }) {
  return (
    <div className="electric-card p-6 h-full transform hover:scale-105 transition-all duration-300 animate-float">
      <div className="text-center mb-6">
        <div className="text-4xl mb-4">
          {product.category === 'mobile' ? '📱' : '💻'}
        </div>
        <h4 className="text-2xl font-bold text-white mb-2" data-testid={`product-name-${product.id}`}>
          {product.name}
        </h4>
        <div className="text-3xl font-bold text-electric-blue mb-4" data-testid={`product-price-${product.id}`}>
          ₹{product.price}
        </div>
        <div className="bg-electric-blue/20 text-electric-blue px-4 py-2 rounded-full text-sm font-semibold">
          {product.duration} Access
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        {product.features.map((feature, index) => (
          <div key={index} className="flex items-center text-gray-300">
            <span className="text-electric-blue mr-3 w-4 text-center">
              {getIconForFeature(feature)}
            </span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
      
      {product.subscriptions && (
        <div className="space-y-2 mb-6">
          <div className="text-sm text-gray-400 font-semibold">Subscription Options:</div>
          {product.subscriptions.map((sub, index) => (
            <div key={index} className="flex justify-between items-center text-sm p-2 bg-dark-slate/50 rounded-lg border border-electric-blue/20 hover:border-electric-blue/40 transition-colors">
              <span className="text-gray-300">{sub.duration}</span>
              <div className="flex items-center space-x-2">
                <span className="text-electric-blue font-semibold">₹{sub.price}</span>
                <button 
                  onClick={() => onOpenCheckout(product.name, sub.price, sub.duration, sub)}
                  className="bg-electric-blue hover:bg-electric-cyan text-white text-xs py-1 px-3 rounded-full transition-colors"
                  data-testid={`button-buy-sub-${product.id}-${index}`}
                >
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <button 
        onClick={() => onOpenCheckout(product.name, product.price, product.duration)}
        className="w-full bg-gradient-to-r from-electric-blue to-electric-cyan hover:from-electric-cyan hover:to-electric-blue text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
        data-testid={`button-buy-${product.id}`}
      >
        <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
        </svg>
        Buy Now (₹{product.price})
      </button>
    </div>
  );
}

export default function Products({ onOpenCheckout }: ProductsProps) {
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-dark-navy/50 to-rich-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-electric-blue animate-glow" data-testid="products-title">
            <svg className="w-10 h-10 inline mr-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"/>
            </svg>
            Premium Products
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose from our extensive collection of premium gaming cheats
          </p>
        </div>

        {/* Mobile Packs Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8 text-electric-cyan" data-testid="mobile-section-title">
            📱 Mobile Packs
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOpenCheckout={onOpenCheckout} 
              />
            ))}
          </div>
        </div>

        {/* PC Packs Section */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-8 text-electric-cyan" data-testid="pc-section-title">
            💻 PC Packs
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pcProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOpenCheckout={onOpenCheckout} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
