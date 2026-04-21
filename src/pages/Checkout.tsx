import { useState } from 'react';
import { ArrowLeft, Menu, Plus, Minus, ArrowRight, Home, Leaf, ShoppingBasket, Receipt } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const [deliveryDay, setDeliveryDay] = useState('12th');
  const [deliveryTime, setDeliveryTime] = useState('afternoon');

  const days = [
    { id: '12th', label: 'Today', date: '12th' },
    { id: '13th', label: 'Tomorrow', date: '13th' },
    { id: '14th', label: 'Wed', date: '14th' },
    { id: '15th', label: 'Thu', date: '15th' },
  ];

  const times = [
    { id: 'morning', label: 'Morning (8am - 12pm)' },
    { id: 'afternoon', label: 'Afternoon (1pm - 5pm)' },
    { id: 'evening', label: 'Evening (5pm - 8pm)' },
  ];

  return (
    <div className="bg-surface font-body text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col pb-24 md:pb-0">
      {/* TopAppBar */}
      <header className="bg-[#d8fff0]/80 backdrop-blur-xl docked full-width top-0 z-50 sticky shadow-[0_8px_30px_rgb(0,54,42,0.04)] flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <Link to="/home" className="text-[#29664c] hover:bg-[#bffee8] transition-colors duration-300 p-2 rounded-full flex items-center justify-center block">
            <ArrowLeft className="w-6 h-6" />
          </Link>
        </div>
        <h1 className="font-headline text-lg font-extrabold tracking-tighter text-[#29664c] text-center absolute left-1/2 -translate-x-1/2">Checkout</h1>
        <div className="flex items-center gap-4 opacity-0 pointer-events-none">
          <button className="p-2 bg-transparent">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="flex-grow w-full max-w-3xl mx-auto px-4 md:px-6 py-8 flex flex-col gap-16 md:gap-20">
        
        {/* Basket Section */}
        <section className="flex flex-col gap-6">
          <h2 className="font-headline text-[1.75rem] font-bold text-on-surface tracking-tight pl-2">Your Basket</h2>
          <div className="flex flex-col gap-4">
            
            {/* Cart Item 1 */}
            <div className="bg-surface-container-highest rounded-xl p-4 flex gap-4 items-center relative overflow-hidden group">
              <div className="w-24 h-24 rounded-lg bg-surface-container-low flex-shrink-0 relative overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDohZIwy2AjkTGqd55swjml3DDxLxmZs-LM9X_xKRa84aFtdgVu3mwn5qP9VqnF_OVJXvTe6omblqFhrE57W6Oqsk20RQMiCzvWa-72aFgaOnPVBu8sTXZbv0Jatevl7iECF0ULTgKzoDyUUBw27BXApV-Tk82G3YxY563WIDLH0VjJyeaK4QdvzH0KZUqy7H_WP_dNy8zLChU6cjANJ1VeWVQS_YbJ5DwmgOgeVo4n9KJ2SaMUbvf97rSn63Wok999gOpFQJSuTIw"
                  alt="Organic Fuji Apples" 
                  className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-500 ease-out" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow flex flex-col gap-1">
                <h3 className="font-headline text-[1.375rem] font-semibold text-on-surface">Kinnaur Apples</h3>
                <p className="font-label text-[0.75rem] text-on-surface-variant font-medium">Picked 12 hours ago</p>
                <div className="font-body text-base font-bold text-primary mt-2">₹450 <span className="text-on-surface-variant font-normal text-sm">/ kg</span></div>
              </div>
              <div className="flex flex-col items-center gap-2 bg-surface-container-low rounded-full py-2 px-1">
                <button aria-label="Increase quantity" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <span className="font-body font-semibold text-sm">2</span>
                <button aria-label="Decrease quantity" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Cart Item 2 */}
            <div className="bg-surface-container-highest rounded-xl p-4 flex gap-4 items-center relative overflow-hidden group">
              <div className="w-24 h-24 rounded-lg bg-surface-container-low flex-shrink-0 relative overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmSCaj2zxr5fb-wWrEnk3V6nyZLudr4xtCq_4_s0h5lrUznvLGUMiIyWOjtH1LUYI02ZKK3hisY15H7F7lVhnVDPUu-1RwC4okdEY73RMw4D7rUoq5EAP-YbBixFRk-Glzfsv0CmFqfJVqsWrMjA_q22lCJ4wzuRJR4wK8LapqdKBfpwJ2-3XBGUT_N8W3IXm3yFcuUH7m2aVSapBMB4O8b91bYC9Qfd16ePUZF9Gaqt_Gw1SnapwTfTwCKaVkDx-hvo2vspzd9vI"
                  alt="Heirloom Lacinato Kale" 
                  className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow flex flex-col gap-1">
                <h3 className="font-headline text-[1.375rem] font-semibold text-on-surface">Nilgiri Lacinato Kale</h3>
                <p className="font-label text-[0.75rem] text-on-surface-variant font-medium">Local farm</p>
                <div className="font-body text-base font-bold text-primary mt-2">₹150 <span className="text-on-surface-variant font-normal text-sm">/ bunch</span></div>
              </div>
              <div className="flex flex-col items-center gap-2 bg-surface-container-low rounded-full py-2 px-1">
                <button aria-label="Increase quantity" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <span className="font-body font-semibold text-sm">1</span>
                <button aria-label="Decrease quantity" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* Delivery Scheduler Section */}
        <section className="flex flex-col gap-6">
          <h2 className="font-headline text-[1.75rem] font-bold text-on-surface tracking-tight pl-2">Delivery Time</h2>
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_8px_30px_rgba(0,54,42,0.05)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>
            <p className="font-body text-base text-on-surface-variant leading-relaxed mb-6">Select a fresh delivery window for your neighborhood.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {days.map((day) => (
                <label key={day.id} className="cursor-pointer group relative">
                  <input 
                    type="radio" 
                    name="delivery_day" 
                    value={day.id} 
                    checked={deliveryDay === day.id}
                    onChange={() => setDeliveryDay(day.id)}
                    className="peer sr-only" 
                  />
                  <div className={`rounded-xl border-2 p-4 text-center transition-all duration-300 flex flex-col gap-1 h-full justify-center ${
                    deliveryDay === day.id 
                      ? 'border-primary bg-primary-container' 
                      : 'border-transparent bg-surface-container-low opacity-80 hover:opacity-100'
                  }`}>
                    <span className={`font-label text-[0.75rem] text-on-surface-variant uppercase tracking-wider ${deliveryDay === day.id ? 'text-primary' : ''}`}>
                      {day.label}
                    </span>
                    <span className={`font-headline text-lg font-bold text-on-surface ${deliveryDay === day.id ? 'text-primary' : ''}`}>
                      {day.date}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {times.map((time) => (
                <label key={time.id} className="cursor-pointer">
                  <input 
                    type="radio" 
                    name="delivery_time" 
                    value={time.id}
                    checked={deliveryTime === time.id}
                    onChange={() => setDeliveryTime(time.id)}
                    className="peer sr-only" 
                  />
                  <div className={`rounded-full px-5 py-2 font-body text-sm font-medium transition-all duration-300 ${
                    deliveryTime === time.id
                      ? 'bg-secondary-container text-on-secondary-container border border-transparent'
                      : 'bg-surface border border-outline-variant/20 hover:bg-surface-container-low'
                  }`}>
                    {time.label}
                  </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Summary & Checkout Section */}
        <section className="flex flex-col gap-6">
          <h2 className="font-headline text-[1.75rem] font-bold text-on-surface tracking-tight pl-2">Summary</h2>
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_8px_30px_rgba(0,54,42,0.05)] flex flex-col gap-4 relative">
            <div className="flex justify-between items-center font-body text-base text-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-semibold text-on-surface">₹600</span>
            </div>
            <div className="flex justify-between items-center font-body text-base text-on-surface-variant">
              <span>Delivery Fee</span>
              <span className="font-semibold text-on-surface">₹50</span>
            </div>
            <div className="h-[1px] w-full bg-outline-variant/20 my-2"></div>
            <div className="flex justify-between items-center font-headline text-[1.375rem] font-bold text-on-surface">
              <span>Total</span>
              <span className="text-primary">₹650</span>
            </div>
            
            <button className="mt-6 w-full rounded-full bg-primary text-on-primary font-body text-lg font-bold py-4 px-8 hover:bg-primary-dim transition-colors duration-300 shadow-[0_8px_30px_rgba(0,54,42,0.1)] flex items-center justify-center gap-2 group relative overflow-hidden" onClick={() => alert('Order Placed!')}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-dim opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 flex items-center justify-center gap-2">
                Place Order <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <p className="text-center font-label text-[0.75rem] text-on-surface-variant mt-2">
              By placing this order, you agree to our Farm-to-Table Terms.
            </p>
          </div>
        </section>
        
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
        <Link to="/checkout" className="flex flex-col items-center bg-[#29664c] text-[#c8ffe0] rounded-full px-6 py-2.5">
          <ShoppingBasket className="w-[22px] h-[22px] mb-0.5" />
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
