import { useState } from 'react';
import { ArrowLeft, User, Clock, Minus, Plus, ChevronDown, ShoppingBasket, ArrowRight, Apple, Tractor, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-surface text-on-background min-h-screen flex flex-col antialiased">
      {/* TopAppBar */}
      <header className="bg-[#d8fff0]/80 backdrop-blur-xl text-primary font-headline text-lg font-bold tracking-tight docked full-width top-0 z-50 sticky shadow-[#00362a]/5">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <Link to="/home" aria-label="Back" className="text-primary hover:bg-surface-container-low transition-colors duration-300 rounded-full p-2 block">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="text-2xl font-black text-[#29664c] tracking-tighter">The Harvest</div>
          <button aria-label="User Profile" className="text-primary hover:bg-surface-container-low transition-colors duration-300 rounded-full p-2">
            <User className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main Content - Canvas */}
      <main className="flex-grow pb-32">
        {/* Hero Section with Asymmetry */}
        <section className="relative w-full max-w-7xl mx-auto px-4 md:px-8 mt-8 mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Image Container - Pop-out effect */}
            <div className="w-full md:w-1/2 relative">
              <div className="absolute inset-0 bg-surface-container-low rounded-xl -z-10 translate-x-4 translate-y-4"></div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnKHAvfR46lBARrQdGbO4kn3W3d3jsXEwvNGznR_DWDZ-Zezc5RonORqgle-Qw20NW_uqWx5VuBqDOaOuBO6rZahDMWJAiblXaqiCGGIDalltPuTDuwb1jmR3bWhRHQC2wNR6NsMpDxLDJQyxcd6rJdGqQNOwgCMVlxkkUwV6SCDewSUbW6BLXPd8JVRWufsq68PP7KcFBUmfgI0dkbFOwWK-YbXTaVzIgZynBJHGt6D2IAv7CKD0kiW4wOpV4f9eKQ990Sm63eg0"
                alt="Organic Strawberries"
                className="w-full h-auto object-cover rounded-xl shadow-[0_12px_40px_rgba(0,54,42,0.05)] aspect-[4/5] md:aspect-square z-10 relative"
                referrerPolicy="no-referrer"
              />
              {/* Farm-to-Table Label Floating */}
              <div className="absolute top-4 left-4 z-20 bg-surface/80 backdrop-blur-[20px] px-4 py-2 rounded-full flex items-center gap-2 shadow-[0_8px_30px_rgba(0,54,42,0.05)]">
                <Clock className="w-4 h-4 text-secondary" />
                <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Picked 4 Hours Ago</span>
              </div>
            </div>

            {/* Product Narrative */}
            <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-12 pl-0 md:pl-8">
              <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2">Sunrise Farm, Mahabaleshwar</span>
              <h1 className="text-[3.5rem] leading-[1.1] font-bold text-on-background tracking-tight mb-4">Mahabaleshwar Strawberries</h1>
              
              <div className="flex items-end gap-4 mb-8">
                <span className="text-[2rem] font-bold text-primary">₹500</span>
                <span className="text-sm text-on-surface-variant pb-2">/ punnet</span>
              </div>
              
              <p className="text-base leading-relaxed text-on-background mb-10 opacity-90 max-w-md">
                Sun-ripened and hand-picked at peak sweetness. These Albion strawberries are grown without synthetic pesticides, offering a rich, jammy flavor perfect for snacking or preserving.
              </p>

              {/* Selectors Bento Grid */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {/* Quantity */}
                <div className="bg-surface-container-highest rounded-xl p-4 flex flex-col gap-3">
                  <span className="text-sm font-semibold text-on-surface">Quantity</span>
                  <div className="flex items-center justify-between bg-surface-container-low rounded-full p-1 border border-outline-variant/20">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-8 h-8 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-[0_4px_10px_rgba(0,54,42,0.05)]"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-on-background">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-8 h-8 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-[0_4px_10px_rgba(0,54,42,0.05)]"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Weight/Size */}
                <div className="bg-surface-container-highest rounded-xl p-4 flex flex-col gap-3">
                  <span className="text-sm font-semibold text-on-surface">Size</span>
                  <div className="relative">
                    <select className="w-full appearance-none bg-surface-container-low text-on-background font-semibold rounded-full px-4 py-2 pr-10 border border-outline-variant/20 focus:border-primary focus:ring-0 outline-none transition-colors shadow-sm">
                      <option>500g Punnet</option>
                      <option>1kg Box</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Add to Basket CTA */}
              <Link to="/checkout" className="w-full bg-primary text-on-primary rounded-full py-4 text-lg font-bold hover:bg-primary-dim transition-all duration-300 ease-in-out flex items-center justify-center gap-3 shadow-[0_12px_30px_rgba(0,54,42,0.1)] hover:translate-y-[-2px] block text-center">
                <span className="flex items-center justify-center gap-3 w-full">
                  <ShoppingBasket className="w-6 h-6" />
                  Add to Basket
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Nutritional & Farm Info Section (Layered Cards) */}
        <section className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-20">
          <h2 className="text-[1.75rem] font-bold text-on-background mb-8 px-4">The Harvest Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Nutrition Card */}
            <div className="bg-surface-container-low rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Apple className="w-24 h-24 text-primary" />
              </div>
              <h3 className="text-[1.375rem] font-bold text-on-background mb-4 relative z-10">Nutrition</h3>
              <ul className="space-y-3 text-sm text-on-surface-variant relative z-10">
                <li className="flex justify-between border-b border-surface-variant/30 pb-2">
                  <span>Calories</span> <span className="font-semibold text-on-surface">49 kcal</span>
                </li>
                <li className="flex justify-between border-b border-surface-variant/30 pb-2">
                  <span>Vitamin C</span> <span className="font-semibold text-on-surface">149% DV</span>
                </li>
                <li className="flex justify-between border-b border-surface-variant/30 pb-2">
                  <span>Fiber</span> <span className="font-semibold text-on-surface">3g</span>
                </li>
                <li className="flex justify-between">
                  <span>Sugar</span> <span className="font-semibold text-on-surface">7g</span>
                </li>
              </ul>
            </div>

            {/* Farm Info Card */}
            <div className="bg-surface-container-low rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Tractor className="w-24 h-24 text-secondary" />
              </div>
              <h3 className="text-[1.375rem] font-bold text-on-background mb-4 relative z-10">The Farm</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed relative z-10 mb-4">
                Sunrise Farm is a 3rd generation family-run operation dedicated to regenerative agriculture. No synthetic fertilizers or pesticides are ever used.
              </p>
              <a href="#" className="text-primary font-semibold text-sm hover:underline flex items-center gap-1 relative z-10">
                Meet the Farmers <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            {/* Freshness Guarantee Card */}
            <div className="bg-secondary-container rounded-xl p-6 flex flex-col justify-center items-start">
              <div className="bg-surface-container-lowest w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm">
                <BadgeCheck className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-[1.375rem] font-bold text-on-secondary-container mb-2">Peak Freshness</h3>
              <p className="text-sm text-on-secondary-container/80 leading-relaxed">
                We guarantee these strawberries will arrive at your door within 24 hours of being picked from the field.
              </p>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
