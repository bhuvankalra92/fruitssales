import { Menu, Store, Truck, Sparkles, Star, Plus, Heart, Clock, Bell, Check, ArrowRight, Home, Receipt, Sprout, User, Leaf, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Seasonal() {
  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex antialiased">
      {/* Sidebar (Desktop) */}
      <nav className="hidden lg:flex bg-[#d8fff0] text-[#29664c] font-headline text-base font-medium shadow-[20px_0_60px_-15px_rgba(0,54,42,0.05)] h-screen w-72 rounded-r-[2.5rem] fixed left-0 top-0 z-40 flex-col p-6 border-r border-outline-variant/10">
        <div className="text-2xl font-black text-[#29664c] mb-8 px-4 tracking-tighter">
          Verdant Harvest
        </div>
        
        <div className="flex flex-col space-y-2 flex-grow">
          <Link to="/home" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Store className="w-6 h-6 mr-4 opacity-70" />
            Marketplace
          </Link>
          <Link to="/orders" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Truck className="w-6 h-6 mr-4 opacity-70" />
            Orders
          </Link>
          <Link to="/seasonal" className="flex items-center bg-[#9decd2] text-[#29664c] font-bold rounded-xl px-4 py-3 mx-2 transition-all duration-300 ease-out">
            <Sparkles className="w-6 h-6 mr-4" />
            Seasonal Picks
          </Link>
          <Link to="#" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Star className="w-6 h-6 mr-4 opacity-70" />
            Harvest Club
          </Link>
        </div>

        <div className="mt-auto bg-[#bffee8] rounded-2xl p-4 flex items-center mt-8">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-container flex-shrink-0">
            <img 
              alt="User" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTrJAh7kyT8HQsKfG_t2ugk8Z1q9usalxhqQ_MK-VoclGpnLpRf_SsG2nkXWvFQE8KSJk80-3Hzo7wr1i1HqHAOKEINcEXxTRBZXB6JWq2LwQuzZxnLLnZV0QWp2o5pLtryOQxBW_ZrKabzKpxDW76ok464839KFkjsjOB6iivG2yD0PqSn7EFaXw8GjAZtzFUkChFFLPeRFQUsxCXCpgcKYd5TeT-KH-595djuXNb2Nn5iBCr4bnPfLG5wJpbQrtsHWbrrOzOMBo"
            />
          </div>
          <div className="ml-3 overflow-hidden">
            <p className="font-bold text-sm truncate">Garden Member</p>
            <p className="text-xs text-on-surface-variant truncate">Harvest status: Gold</p>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen pb-24 lg:pb-0">
        
        {/* Top Navbar (Mobile) */}
        <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-[#d8fff0]/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_8px_30px_rgb(0,54,42,0.04)]">
          <button className="text-primary hover:bg-surface-container transition-all duration-300 rounded-full p-2 -ml-2 active:scale-95">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-extrabold text-[#29664c] tracking-tighter">Verdant Harvest</h1>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden">
            <img 
              alt="User profile avatar" 
              className="h-full w-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjt-e6DjZW99Da0-9VJFjcxzORp4Xkw6N9ZpMPkISl4qyT6OUyIXg7E8GPePWHOPEGGqviuFApFuQMuUxY8B3q3W0f7LKwUTJK719qQ2hCBryG10apolQO4k9NEWeu0K3F3W8d8m-jOVtt9OSGG95R-Nmjzdt_NQ5U4hKGZNy329YQo91_-ZEHT1qNq6orxypWJ46uD_SO4yQT4-PjAXpmGb08T_yWcdoYZxh49E-gSLs0FfCcrA6izwpDQgp38pWf0Jr1jzB9gok" 
            />
          </div>
        </header>

        <main className="flex-1 w-full max-w-md mx-auto md:max-w-4xl px-4 md:px-8 py-8 flex flex-col gap-[64px]">
          {/* Hero Header */}
          <section className="flex flex-col gap-4 mt-4">
            <h2 className="text-[3.5rem] leading-[1.1] font-extrabold tracking-tight text-primary">Peak<br/>Season</h2>
            <p className="text-base text-on-surface-variant leading-relaxed max-w-sm">Curated selections from our local orchards, perfectly ripe and ready for your table.</p>
          </section>

          {/* Featured Seasonal Item - Asymmetrical Card */}
          <section className="relative">
            <div className="bg-surface-container-highest rounded-xl p-6 pt-32 mt-20 relative">
              {/* Overlapping Image */}
              <div className="absolute -top-24 right-4 w-48 h-56 rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,54,42,0.15)] z-10 rotate-3">
                <img 
                  alt="Peaches" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAod2Kdl1VLMdNL_aHJm_GnrDGiz8Jw3kX92hnLaazsimv0MBTblA6wnNEIdlp_9uJVn2B0jKUb5H_TEsCVXpvmYe3bYSRqqzoYHt-qO_MpPlHn_MVeXkwbaprQDmaEedDONJ_4utx-2v0yLI_exzS2GLJK0Nm20ivqGk6hKm53gzPZdkm5eCoQ9LNw5x5pdhVXs2mNWn3aH21tituSUGxbYi1Yhgd_mOT6onYgfEVU8U5oww6BwPqN3tQQkaVls_uoMbjn-LyrH7E"
                />
              </div>
              <div className="flex flex-col gap-2 relative z-20 w-3/4">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">Just Arrived</span>
                <h3 className="text-[1.75rem] font-bold text-primary leading-tight">Shimla Peaches</h3>
                <p className="text-sm text-on-surface-variant mt-2">Grown in the cool valleys of Himachal, these peaches have reached peak sweetness. Ideal for immediate snacking or rustic galettes.</p>
                <div className="flex items-center gap-4 mt-6">
                  <button className="bg-primary text-on-primary rounded-full px-6 py-3 font-semibold text-sm hover:bg-primary-dim transition-colors duration-300 shadow-[0_8px_20px_rgba(41,102,76,0.2)]">Add to Box</button>
                  <span className="text-lg font-bold text-primary">₹350/kg</span>
                </div>
              </div>
            </div>
          </section>

          {/* Secondary Highlights - Bento Style */}
          <section className="grid grid-cols-2 gap-4">
            {/* Bento Item 1 */}
            <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-3 relative overflow-hidden group min-h-[200px]">
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest/80 to-transparent z-10"></div>
              <img 
                alt="Heirloom Tomatoes" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQk-QKi9vM8lIfTU7AbZ6WlwQO1AymOaNQkwF6Ws2JTFBiJax1YJmoxvx8ciiQ3AXz-quk14ceC9BP7gwI2nOqFMo19iHSQfpYhKBXk6W3FOYb1huedeIllaXzhxbTy8-t4VCvSUCcXT2VnDipCWP4agJsRie_0J02MMqOgUC3IT-6sPIcwq7jdtTXrvCdiI5k71rKPzesf7sgHqLGH8FoPJOcSkPj2O0c6D2E1C2JQiRG98a-tH8Wk8wUPHxJA61gHNd1SPukJiA"
              />
              <div className="relative z-20 mt-auto pt-24">
                <h4 className="text-lg font-bold text-primary">Pune Heirloom Tomatoes</h4>
                <p className="text-xs text-on-surface-variant font-medium mt-1">Valley Farms, MH</p>
              </div>
            </div>

            {/* Bento Item 2 */}
            <div className="bg-secondary-container rounded-xl p-4 flex flex-col justify-between">
              <div>
                <Leaf className="text-secondary w-8 h-8 mb-2" />
                <h4 className="text-lg font-bold text-on-secondary-container leading-tight">Why Eat Seasonal?</h4>
              </div>
              <p className="text-xs text-on-secondary-container/80 mt-4 font-medium leading-relaxed">Produce picked at its peak contains more nutrients and superior flavor profiles.</p>
            </div>

            {/* Bento Item 3 (Full Width) */}
            <div className="col-span-2 bg-surface-container-lowest rounded-xl p-5 flex items-center gap-4 border border-outline-variant/20 shadow-[0_12px_30px_rgba(0,54,42,0.03)]">
              <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 bg-surface-container-low">
                <img 
                  alt="Figs" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMme3XZO7GGQmrVZht2LBkTXsC32OMhZkdLauCG2zNPd03YMAvS06olg85PSlLcGzef9GpDR54FcGzjloOX34hPUkoPzoBy3_Eicp8GVcPKfp-PzENQRvBGvHM-JD_IYYXNRwm5_dNtzV0YlvkIRQafCIoh5DhyVe_g95ZVlrT0Z-I6IjYvKpP2j-95heFLt4zDTABdZtG0Fn8H-df8FusjNjV6JeOKhxmiOXiS9i1ftsXoah7gZQd2_70vLoYPZNjICw2NXHAjsE"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-tertiary uppercase tracking-wider mb-1">Ending Soon</span>
                <h4 className="text-base font-bold text-primary">Purandar Figs</h4>
                <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">Only 2 weeks left for these delicate, honey-sweet Maharashtra figs.</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Bottom Nav (Mobile) - Floating Pill Design */}
      <nav className="fixed lg:hidden bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-sm bg-[#e8fff6]/95 backdrop-blur-2xl rounded-full shadow-[0_8px_32px_rgba(0,54,42,0.1)] z-50 flex justify-between items-center px-1.5 py-1.5 border border-white/40">
        <Link to="/home" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <Home className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Home</span>
        </Link>
        <Link to="/seasonal" className="flex flex-col items-center bg-[#29664c] text-[#c8ffe0] rounded-full px-6 py-2.5">
          <Leaf className="w-[22px] h-[22px] mb-0.5" />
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
