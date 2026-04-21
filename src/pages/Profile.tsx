import { useState } from 'react';
import { Menu, Bell, BadgeCheck, ChevronRight, User, Lock, Heart, Leaf, MapPin, CreditCard, LogOut, Receipt, Sprout, Camera, ShoppingBasket, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('info');

  return (
    <div className="bg-[#d8fff0] text-on-surface antialiased min-h-screen pt-16 pb-24 flex flex-col items-center">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#d8fff0]/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,54,42,0.04)] flex items-center justify-between px-6 h-[72px] max-w-[1920px] mx-auto">
        <button className="text-[#29664c] hover:bg-[#bffee8] transition-colors duration-300 active:scale-95 p-2 -ml-2 rounded-full flex items-center justify-center">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="font-headline tracking-tighter text-xl font-extrabold text-[#29664c]">Verdant Harvest</h1>
        <button className="text-[#29664c] hover:bg-[#bffee8] transition-colors duration-300 active:scale-95 p-2 rounded-full flex items-center justify-center">
          <Bell className="w-6 h-6" />
        </button>
      </header>

      <main className="px-6 py-8 w-full max-w-5xl flex flex-col md:flex-row gap-12">
        {/* Left Column: User Summary & Navigation (Mobile list, Desktop Sidebar) */}
        <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-6">
          {/* User Header */}
          <section className="flex flex-col items-center md:items-start text-center md:text-left mb-6 md:mb-0">
            <div className="relative mb-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArbZnR6JqZ_Hfek6fxD6zQHP3ZR0FtDQ4ha0-7TQgRPg0LSr1BvPIXzfzLltRMj529Q5JwBB9t-ggOYKT0gs3he5Lp2jPJOpuq8fQECTYN4E5B-tZY5xvC6VxJ9NRkpW9_wReqwOWg0ykvdv1h90ppQIvX8dmGpuNCYk9OlRnDz4mazdjnn9hWYLpT7cjQP4aMVXKEPNbdrimWY6yjBqbNfH7KzF_N6clGWVjZF7oJe09gma8YJGNEObz0Wcs1ryP3oL7Sgt0L4w4"
                alt="Sarah Jenkins" 
                className="w-24 h-24 md:w-20 md:h-20 rounded-full object-cover shadow-[0_8px_32px_rgba(0,54,42,0.08)] border-4 border-surface-container-highest"
              />
              <div className="absolute bottom-0 right-0 bg-secondary-container text-on-secondary-container rounded-full p-1 shadow-md flex items-center justify-center">
                <BadgeCheck className="w-4 h-4" />
              </div>
            </div>
            <h2 className="text-[1.75rem] md:text-xl font-bold text-primary font-headline tracking-tight leading-tight">Sarah Jenkins</h2>
            <p className="text-[0.75rem] text-secondary font-semibold uppercase tracking-widest mt-1 bg-secondary-container px-3 py-1 md:px-0 md:bg-transparent rounded-full truncate">Gold Member</p>
          </section>

          {/* Settings Groups */}
          <div className="space-y-6 flex-1">
            {/* Account Settings */}
            <section className="bg-surface-container-highest rounded-xl p-1 overflow-hidden">
              <div className="px-5 py-4">
                <h3 className="text-lg font-bold text-primary font-headline mb-4">Account Settings</h3>
                <ul className="space-y-2">
                  <li>
                    <button onClick={() => setActiveTab('info')} className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors duration-300 ${activeTab === 'info' ? 'bg-primary/10' : 'bg-surface-container-low hover:bg-surface-container'}`}>
                      <div className="flex items-center gap-4 text-on-surface">
                        <User className="w-5 h-5 text-primary-dim" />
                        <span className="font-semibold text-sm font-body">Personal Info</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </button>
                  </li>
                  <li>
                    <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors duration-300">
                      <div className="flex items-center gap-4 text-on-surface">
                        <Lock className="w-5 h-5 text-primary-dim" />
                        <span className="font-semibold text-sm font-body">Password</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </button>
                  </li>
                </ul>
              </div>
            </section>

            {/* Harvest Preferences */}
            <section className="bg-surface-container-highest rounded-xl p-1 overflow-hidden">
              <div className="px-5 py-4">
                <h3 className="text-lg font-bold text-primary font-headline mb-4">Harvest Preferences</h3>
                <ul className="space-y-2">
                  <li>
                    <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors duration-300">
                      <div className="flex items-center gap-4 text-on-surface">
                        <Heart className="w-5 h-5 text-secondary" />
                        <span className="font-semibold text-sm font-body">Favorite Fruits</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </button>
                  </li>
                  <li>
                    <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors duration-300">
                      <div className="flex items-center gap-4 text-on-surface">
                        <Leaf className="w-5 h-5 text-primary-dim" />
                        <span className="font-semibold text-sm font-body">Seasonal Notifications</span>
                      </div>
                      <div className="w-10 h-6 bg-primary rounded-full relative shadow-inner">
                        <div className="w-4 h-4 bg-surface absolute right-1 top-1 rounded-full shadow-sm"></div>
                      </div>
                    </button>
                  </li>
                </ul>
              </div>
            </section>

            {/* Addresses & Payments */}
            <section className="bg-surface-container-highest rounded-xl p-1 overflow-hidden">
              <div className="px-5 py-4">
                <ul className="space-y-2">
                  <li>
                    <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors duration-300">
                      <div className="flex items-center gap-4 text-on-surface">
                        <MapPin className="w-5 h-5 text-primary-dim" />
                        <span className="font-semibold text-sm font-body">Saved Addresses</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </button>
                  </li>
                  <li>
                    <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-colors duration-300">
                      <div className="flex items-center gap-4 text-on-surface">
                        <CreditCard className="w-5 h-5 text-primary-dim" />
                        <span className="font-semibold text-sm font-body">Payment Methods</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </button>
                  </li>
                </ul>
              </div>
            </section>
          </div>

          {/* Log Out Button (Mobile Only) */}
          <div className="mt-8 flex justify-center pb-6 md:hidden">
            <button className="bg-surface-container-highest text-tertiary font-bold py-4 px-8 rounded-full shadow-[0_8px_32px_rgba(0,54,42,0.05)] hover:bg-surface-container-low transition-colors duration-300 w-full flex justify-center items-center gap-2">
              <LogOut className="w-5 h-5" />
              Log Out
            </button>
          </div>
        </div>

        {/* Right Column: Active View (e.g., Personal Info Form for Desktop / App deeper view) */}
        <div className="flex-1 hidden md:block">
          <div className="mb-12">
            <h1 className="text-[1.75rem] text-primary mb-2 tracking-tight font-extrabold">Personal Information</h1>
            <p className="text-on-surface-variant text-base">Manage your details to keep your digital greenhouse flourishing.</p>
          </div>

          <div className="bg-surface-container-highest rounded-xl p-8 lg:p-12">
            {/* Profile Picture Upload */}
            <div className="flex items-center gap-8 mb-12">
              <div className="relative group cursor-pointer flex-shrink-0">
                <img 
                  alt="Current profile picture" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-surface" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT9UXrBQfKGZ5OhXOPPaeMB_emruRNrfZyDxo6ooDfrgLCWMqxOHkwB6s1iCyhJ8Da4UNctxdAd-JXQA34CdVIR4F_DlDFurbAevAN80EueTqiMMRRDO-Xp_RamnIyLaK8JpvGgIl0PCy4Q6WuNDNgDG-D9aXS0q-V2fs-rkUp4h19IMz_Uc1kJPlCs6dvI9cKD3g_qX9GRa-QU_Aa1uGIveY32Km-MWTSBDaLer5XPbrIAK2PGuibojIR9pm8dXYcPQBTEb44lUI"
                />
                <div className="absolute inset-0 bg-primary/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                  <Camera className="w-8 h-8 text-on-primary" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h3 className="font-headline font-bold text-lg text-primary mb-1">Profile Photo</h3>
                <p className="text-sm text-on-surface-variant mb-4 max-w-sm">We recommend an image of at least 400x400px. Organic, natural lighting preferred.</p>
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-primary-dim transition-colors">Upload New</button>
                  <button className="px-6 py-2 bg-transparent text-primary hover:bg-surface-container-low rounded-full text-sm font-medium transition-colors border border-primary/20">Remove</button>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-primary font-headline" htmlFor="firstName">First Name</label>
                  <input className="w-full bg-surface-container-low border-none rounded-md px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-colors outline-none" id="firstName" type="text" defaultValue="Sarah" />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-primary font-headline" htmlFor="lastName">Last Name</label>
                  <input className="w-full bg-surface-container-low border-none rounded-md px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-colors outline-none" id="lastName" type="text" defaultValue="Jenkins" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-bold text-primary font-headline" htmlFor="email">Email Address</label>
                <input className="w-full bg-surface-container-low border-none rounded-md px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-colors outline-none" id="email" type="email" defaultValue="sarah.j@example.com" />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-bold text-primary font-headline" htmlFor="phone">Phone Number</label>
                <input className="w-full bg-surface-container-low border-none rounded-md px-4 py-3 text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-colors outline-none" id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
              </div>

              <div className="pt-8 flex justify-end gap-4 border-t border-surface/50">
                <button className="px-8 py-3 bg-surface-container-low text-primary font-bold hover:bg-surface-container rounded-full transition-colors" type="button">Cancel</button>
                <button className="px-8 py-3 bg-primary text-on-primary rounded-full font-bold hover:bg-primary-dim transition-colors shadow-[0_8px_30px_rgb(0,54,42,0.1)]" type="submit">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* Bottom Nav (Mobile) - Floating Pill Design */}
      <nav className="fixed lg:hidden bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-sm bg-[#e8fff6]/95 backdrop-blur-2xl rounded-full shadow-[0_8px_32px_rgba(0,54,42,0.1)] z-50 flex justify-between items-center px-1.5 py-1.5 border border-white/40">
        <Link to="/home" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <Home className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Home</span>
        </Link>
        <Link to="/seasonal" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <Leaf className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Seasonal</span>
        </Link>
        <Link to="/checkout" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <ShoppingBasket className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Basket</span>
        </Link>
        <Link to="/orders" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95 text-center">
          <Receipt className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Orders</span>
        </Link>
      </nav>
    </div>
  );
}
