import { Search, ShoppingBasket, User, Leaf, Sun, SunDim, Droplets, Sparkles, Sprout, CircleHelp, ArrowRight, Plus, Home as HomeIcon, Receipt, Menu, Store, Truck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-[#d8fff0] text-on-surface font-body min-h-screen flex antialiased">
      {/* Sidebar (Desktop) */}
      <nav className="hidden lg:flex bg-[#d8fff0] text-[#29664c] font-headline text-base font-medium shadow-[20px_0_60px_-15px_rgba(0,54,42,0.05)] h-screen w-72 rounded-r-[2.5rem] fixed left-0 top-0 z-40 flex-col p-6 border-r border-outline-variant/10">
        <div className="text-2xl font-black text-[#29664c] mb-8 px-4 tracking-tighter">
          Verdant Harvest
        </div>
        
        <div className="flex flex-col space-y-2 flex-grow">
          <Link to="/home" className="flex items-center bg-[#9decd2] text-[#29664c] font-bold rounded-xl px-4 py-3 mx-2 transition-all duration-300 ease-out">
            <Store className="w-6 h-6 mr-4" />
            Marketplace
          </Link>
          <Link to="/orders" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Truck className="w-6 h-6 mr-4 opacity-70" />
            Orders
          </Link>
          <Link to="/seasonal" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Sparkles className="w-6 h-6 mr-4 opacity-70" />
            Seasonal Picks
          </Link>
          <Link to="#" className="flex items-center text-[#2f6555] px-4 py-3 mx-2 hover:bg-[#bffee8] hover:translate-x-1 transition-all duration-300 ease-out rounded-xl">
            <Star className="w-6 h-6 mr-4 opacity-70" />
            Harvest Club
          </Link>
        </div>

        <Link to="/profile" className="mt-auto bg-[#bffee8] rounded-2xl p-4 flex items-center mt-8 hover:bg-[#aeeadc] transition-colors">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-primary-container flex-shrink-0">
            <img 
              alt="User" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTrJAh7kyT8HQsKfG_t2ugk8Z1q9usalxhqQ_MK-VoclGpnLpRf_SsG2nkXWvFQE8KSJk80-3Hzo7wr1i1HqHAOKEINcEXxTRBZXB6JWq2LwQuzZxnLLnZV0QWp2o5pLtryOQxBW_ZrKabzKpxDW76ok464839KFkjsjOB6iivG2yD0PqSn7EFaXw8GjAZtzFUkChFFLPeRFQUsxCXCpgcKYd5TeT-KH-595djuXNb2Nn5iBCr4bnPfLG5wJpbQrtsHWbrrOzOMBo"
            />
          </div>
          <div className="ml-3 overflow-hidden text-[#1e4a36]">
            <p className="font-bold text-sm truncate">Garden Member</p>
            <p className="text-xs opacity-80 truncate font-semibold">Harvest status: Gold</p>
          </div>
        </Link>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-72 flex flex-col min-h-screen pb-24 lg:pb-0 bg-[#d8fff0]">
        
        {/* Top Navbar (Mobile) */}
        <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-[#d8fff0]/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_8px_30px_rgb(0,54,42,0.04)]">
          <button className="text-[#29664c] hover:bg-[#bffee8] transition-all duration-300 rounded-full p-2 -ml-2 active:scale-95">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-extrabold text-[#29664c] tracking-tighter">Verdant Harvest</h1>
          <Link to="/profile" className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden block">
            <img 
              alt="User profile avatar" 
              className="h-full w-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjt-e6DjZW99Da0-9VJFjcxzORp4Xkw6N9ZpMPkISl4qyT6OUyIXg7E8GPePWHOPEGGqviuFApFuQMuUxY8B3q3W0f7LKwUTJK719qQ2hCBryG10apolQO4k9NEWeu0K3F3W8d8m-jOVtt9OSGG95R-Nmjzdt_NQ5U4hKGZNy329YQo91_-ZEHT1qNq6orxypWJ46uD_SO4yQT4-PjAXpmGb08T_yWcdoYZxh49E-gSLs0FfCcrA6izwpDQgp38pWf0Jr1jzB9gok" 
            />
          </Link>
        </header>

        <main className="flex-1 px-6 lg:px-16 py-6 pb-32 w-full max-w-[1920px] mx-auto">
            {/* Hero Section */}
            <section className="flex flex-col gap-6 mb-12 mt-2">
              <div className="flex flex-col gap-4 relative z-10 lg:hidden">
                <h2 className="font-headline text-[3.25rem] leading-[1.05] tracking-tight text-[#1e4a36] font-bold w-full max-w-[300px]">
                  Fresh from<br/>the soil<br/>today
                </h2>
                <p className="font-body text-[1.05rem] text-[#2f6555] max-w-sm leading-relaxed pr-4 font-medium opacity-90">
                  Discover peak-season produce, curated daily from our network of organic farms directly to your table.
                </p>
              </div>
              <h1 className="hidden lg:block font-headline text-[4rem] text-[#1e4a36] tracking-tight leading-[1.05] mb-8 font-bold max-w-2xl">
                Fresh from the<br/>soil today
              </h1>
              
              <div className="relative w-full max-w-md lg:max-w-xl group lg:hidden mt-2 mb-2">
                <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-[#1e4a36]" />
                <input 
                  type="text" 
                  placeholder="Search farm-fresh produce..." 
                  className="w-full bg-[#bffee8] text-[#1e4a36] placeholder:text-[#2f6555] rounded-full py-4 pl-14 pr-6 outline-none border-[1px] border-[#9decd2] focus:border-[#29664c] transition-all font-body text-[15px]" 
                />
              </div>

              {/* Categories (Horizontal Scroll) */}
              <div className="flex gap-4 w-full overflow-x-auto pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 hide-scrollbar snap-x">
                <button className="snap-start shrink-0 bg-[#29664c] text-[#c8ffe0] font-label text-[13px] font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-primary-dim transition-colors duration-300">All Harvest</button>
                <button className="snap-start shrink-0 bg-[#ffc96f] text-[#614100] font-label text-[13px] font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-secondary-dim hover:text-on-secondary transition-colors duration-300">Citrus</button>
                <button className="snap-start shrink-0 bg-[#aeeadc] text-[#00362a] font-label text-[13px] font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-[#8fd9c8] transition-colors duration-300">Berries</button>
                <button className="snap-start shrink-0 bg-[#aeeadc] text-[#00362a] font-label text-[13px] font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-[#8fd9c8] transition-colors duration-300">Tropical</button>
              </div>
            </section>

            {/* Category Tonal Shifts (hidden on mobile to match explicitly clean mobile feed) */}
            <section className="mb-24 hidden lg:block">
              <div className="flex items-end justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-on-surface">Curated Collections</h2>
              </div>
              <div className="grid grid-cols-2 lg:flex lg:flex-row gap-4 lg:gap-6">
                <button className="flex-1 bg-primary-container text-on-primary-container px-6 py-8 rounded-[1.5rem] font-bold flex flex-col items-start gap-4 hover:-translate-y-1 transition-all group">
                  <div className="bg-surface/50 p-3 rounded-full group-hover:scale-110 transition-transform">
                    <Sun className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-lg">Bright Citrus</span>
                </button>
                <button className="flex-1 bg-tertiary-container text-on-tertiary-container px-6 py-8 rounded-[1.5rem] font-bold flex flex-col items-start gap-4 hover:-translate-y-1 transition-all group">
                  <div className="bg-surface/50 p-3 rounded-full group-hover:scale-110 transition-transform">
                    <Droplets className="w-6 h-6 text-tertiary" />
                  </div>
                  <span className="text-lg">Ripe Berries</span>
                </button>
                <button className="flex-1 bg-secondary-container text-on-secondary-container px-6 py-8 rounded-[1.5rem] font-bold flex flex-col items-start gap-4 hover:-translate-y-1 transition-all group">
                  <div className="bg-surface/50 p-3 rounded-full group-hover:scale-110 transition-transform">
                    <SunDim className="w-6 h-6 text-secondary" />
                  </div>
                  <span className="text-lg">Stone Fruits</span>
                </button>
                <button className="flex-1 bg-surface-container-high text-on-surface px-6 py-8 rounded-[1.5rem] font-bold flex flex-col items-start gap-4 hover:-translate-y-1 transition-all group">
                  <div className="bg-surface/50 p-3 rounded-full group-hover:scale-110 transition-transform">
                    <Leaf className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-lg">Leafy Greens</span>
                </button>
              </div>
            </section>

            {/* Product Grid */}
            <section className="mb-20">
              <h2 className="font-headline text-[1.75rem] font-bold text-[#1e4a36] tracking-tight mb-20 lg:pl-2">Picked this morning</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-24 sm:gap-y-32">
                {/* Product Card 1 */}
                <Link to="/product/1" className="bg-[#aae6d5] rounded-[2rem] p-6 pt-32 flex flex-col gap-2 relative isolate hover:-translate-y-2 transition-transform duration-500 min-h-[300px]">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 drop-shadow-2xl z-20">
                    <img 
                      className="w-full h-full object-cover shadow-[0_12px_40px_rgb(0,54,42,0.15)] pointer-events-none" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCeyBGg5IjOvE4dVKdsE4pw4NQon1KMLBlzb5tFjDONnE4dICBnWC8XEReK8aTfb6C788jANA70z8OIAqAjMOphCTZFwd_wZVCBLJwgoFpjVXX0QR1566HY32-5AOFvs5YbtyoJkvAz734sTBFqV_6A1ksUSDcu1JFKBWqsjlUimnI1rBijppP6DXX22bNQauZ9gId_mXjpR5_GEfjDdaIBbYv3MFGJFKh-JNONFY1G2CB6QIyVHgyloXZFqAR5i0OfcJLD0GseZM"
                      alt="Vazhakulam Pineapple"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col gap-1 z-10 relative">
                    <span className="font-label text-[11px] text-[#2f6555] opacity-80 uppercase tracking-widest font-semibold">KERALA, INDIA</span>
                    <h4 className="font-headline text-2xl tracking-tight font-bold text-[#1e4a36]">Vazhakulam Pineapple</h4>
                  </div>
                  <p className="font-body text-[#2f6555] leading-relaxed max-w-[280px] mt-2 text-[15px] opacity-90">Incredibly sweet with low acidity. Harvested just as the sun rose over the tropical slopes.</p>
                  <div className="flex justify-between items-end mt-auto pt-6 pointer-events-auto">
                    <span className="font-headline text-xl font-bold text-[#1e4a36]">₹450 <span className="text-sm font-medium opacity-80">/ bx</span></span>
                    <button className="bg-[#29664c] text-[#c8ffe0] w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-[#1e4a36] transition-colors" onClick={e => e.preventDefault()}>
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </Link>

                {/* Product Card 2 */}
                <Link to="/product/2" className="bg-[#aae6d5] rounded-[2rem] p-6 pt-32 flex flex-col gap-2 relative isolate hover:-translate-y-2 transition-transform duration-500 min-h-[300px]">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 drop-shadow-2xl z-20">
                    <img 
                      className="w-full h-full object-cover shadow-[0_12px_40px_rgb(0,54,42,0.15)] pointer-events-none" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLF1qwdfquNsmQvfYkviix4znCmb5KKPXx4vzzeazBF-cipXVHIZHTSWKT8rUjQc3vai9PEYA-duLuOvrKIYNa7C-v_hK38rnIq-WeflSKCOFuU2pzDjKaoB7Y8Cle6zMf-0SfyluAfIifEFpIakfPRigj_9QikRnkok6pgIloA2VCtjDP61_oAlCNk76xxbX5dNsLv_Q2p5_Ku-I8LS3MwvRjiwXNQUv3okjcSjecKpMPoPps7unnUumbPkFSZx8KmBjXxmv3ew8"
                      alt="Nagpur Blood Orange"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col gap-1 z-10 relative">
                    <span className="font-label text-[11px] text-[#2f6555] opacity-80 uppercase tracking-widest font-semibold">NAGPUR, MH</span>
                    <h4 className="font-headline text-2xl tracking-tight font-bold text-[#1e4a36]">Nagpur Blood Orange</h4>
                  </div>
                  <p className="font-body text-[#2f6555] leading-relaxed max-w-[280px] mt-2 text-[15px] opacity-90">Deep ruby flesh with a distinct raspberry-like flavor profile. Perfect for fresh morning juice.</p>
                  <div className="flex justify-between items-end mt-auto pt-6 pointer-events-auto">
                    <span className="font-headline text-xl font-bold text-[#1e4a36]">₹350 <span className="text-sm font-medium opacity-80">/ kg</span></span>
                    <button className="bg-[#29664c] text-[#c8ffe0] w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-[#1e4a36] transition-colors" onClick={e => e.preventDefault()}>
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </Link>

                {/* Product Card 3 */}
                <Link to="/product/3" className="bg-[#aae6d5] rounded-[2rem] p-6 pt-32 flex flex-col gap-2 relative isolate hover:-translate-y-2 transition-transform duration-500 min-h-[300px] sm:mt-8 md:mt-0">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 drop-shadow-2xl z-20">
                    <img 
                      className="w-full h-full object-cover shadow-[0_12px_40px_rgb(0,54,42,0.15)] pointer-events-none" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXy4tkOwlp0FfP3beeuC4xHF-ZEn9khagThpll-WTHIltaRCBGKMPFbqYOSIIa_xYWNVZFWoYtOSRtkD0GBpo94cfA-lvZstEfqT-_uoUk6lzabxQSwiiQWVmv2Co9gSgTMy0U2_EhZUPb09HWuDLVC715b5nSd8jplmFzYb0SMi_ST_QnWkdd_jHrny0VPSET2MMow_k1P4kpjXz9HcrNrbKYsPUsxdOSCq0_2ipf2oXRz-0Sv0Z0NdLdocXbMJReWNORt_rGm1w"
                      alt="Nilgiri Blueberries"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col gap-1 z-10 relative">
                    <span className="font-label text-[11px] text-[#2f6555] opacity-80 uppercase tracking-widest font-semibold">OOTY, TN</span>
                    <h4 className="font-headline text-2xl tracking-tight font-bold text-[#1e4a36]">Nilgiri Blueberries</h4>
                  </div>
                  <p className="font-body text-[#2f6555] leading-relaxed max-w-[280px] mt-2 text-[15px] opacity-90">Plump, sweet, and bursting with antioxidants freshly picked from the cool hills.</p>
                  <div className="flex justify-between items-end mt-auto pt-6 pointer-events-auto">
                    <span className="font-headline text-xl font-bold text-[#1e4a36]">₹500 <span className="text-sm font-medium opacity-80">/ box</span></span>
                    <button className="bg-[#29664c] text-[#c8ffe0] w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-[#1e4a36] transition-colors" onClick={e => e.preventDefault()}>
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </Link>
                
                {/* Product Card 4 */}
                <Link to="/product/4" className="bg-[#aae6d5] rounded-[2rem] p-6 pt-32 flex flex-col gap-2 relative isolate hover:-translate-y-2 transition-transform duration-500 min-h-[300px] mt-8 md:mt-0 lg:mt-8">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 drop-shadow-2xl z-20">
                    <img 
                      className="w-full h-full object-cover shadow-[0_12px_40px_rgb(0,54,42,0.15)] pointer-events-none" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmSCaj2zxr5fb-wWrEnk3V6nyZLudr4xtCq_4_s0h5lrUznvLGUMiIyWOjtH1LUYI02ZKK3hisY15H7F7lVhnVDPUu-1RwC4okdEY73RMw4D7rUoq5EAP-YbBixFRk-Glzfsv0CmFqfJVqsWrMjA_q22lCJ4wzuRJR4wK8LapqdKBfpwJ2-3XBGUT_N8W3IXm3yFcuUH7m2aVSapBMB4O8b91bYC9Qfd16ePUZF9Gaqt_Gw1SnapwTfTwCKaVkDx-hvo2vspzd9vI"
                      alt="Nilgiri Lacinato Kale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col gap-1 z-10 relative">
                    <span className="font-label text-[11px] text-[#2f6555] opacity-80 uppercase tracking-widest font-semibold">OOTY, TN</span>
                    <h4 className="font-headline text-2xl tracking-tight font-bold text-[#1e4a36]">Nilgiri Lacinato Kale</h4>
                  </div>
                  <p className="font-body text-[#2f6555] leading-relaxed max-w-[280px] mt-2 text-[15px] opacity-90">Crisp and vibrant, perfect for robust salads and healthy morning smoothies.</p>
                  <div className="flex justify-between items-end mt-auto pt-6 pointer-events-auto">
                    <span className="font-headline text-xl font-bold text-[#1e4a36]">₹150 <span className="text-sm font-medium opacity-80">/ bnch</span></span>
                    <button className="bg-[#29664c] text-[#c8ffe0] w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-[#1e4a36] transition-colors" onClick={e => e.preventDefault()}>
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </Link>
              </div>
              
              <div className="mt-16 flex justify-center sm:hidden">
                <button className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-full font-bold w-full">
                  View Full Harvest
                </button>
              </div>
            </section>

            {/* Seasonal Picks (Feature Banner) */}
            <section className="mb-12">
              <div className="bg-secondary-container rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[240px]">
                <div className="z-10 w-2/3">
                  <span className="font-label text-on-secondary-container uppercase tracking-widest text-[10px] font-bold">Seasonal Peak</span>
                  <h2 className="font-headline text-[1.75rem] font-bold text-on-secondary-container leading-tight mt-3 mb-6">Sun-Ripened<br/>Stone Fruits</h2>
                  <Link to="/seasonal" className="bg-secondary text-on-secondary px-5 py-3 rounded-full font-label text-sm font-semibold inline-block hover:bg-secondary-dim transition-colors shadow-[0_8px_30px_rgba(0,54,42,0.05)]">
                    View Batch
                  </Link>
                </div>
                {/* Artistic overlapping image */}
                <div className="absolute right-[-48px] bottom-[-48px] md:-right-12 md:-bottom-12 w-64 h-64 md:w-96 md:h-96 opacity-90 drop-shadow-[0_20px_40px_rgba(123,84,0,0.2)]">
                  <img 
                    alt="Cluster of fresh ripe peaches" 
                    className="w-full h-full object-contain pointer-events-none" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDri2ydfQqKaqA-yOshVABUl9UYBA7IK1gVm5lAZAV6sNs1iqqGqUtgHAeaYW2mfP4t1hLft9ulZlnjxVANW12MFLDJVKl0LhCl5vv6yaH1OI-NR9PcmlbmR7-DqTH1DR3yW0a3V14cAn1lm-cNdOBHK2tvfVMTIvTn0J7X9UyABTxJyqEXSM7bI7tIfqgsyw7WzyNtpyaISSuzGB6g2qyxDC5kSvLM6yCnXVqUzpRobtd96v2aWYtpIRVBpjQDcQtjW6uveveVLf8"
                  />
                </div>
              </div>
            </section>
          </main>
        </div>

      {/* Bottom Nav (Mobile) - Floating Pill Design */}
      <nav className="fixed lg:hidden bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-sm bg-[#e8fff6]/95 backdrop-blur-2xl rounded-full shadow-[0_8px_32px_rgba(0,54,42,0.1)] z-50 flex justify-between items-center px-1.5 py-1.5 border border-white/40">
        <Link to="/home" className="flex flex-col items-center bg-[#29664c] text-[#c8ffe0] rounded-full px-6 py-2.5">
          <HomeIcon className="w-[22px] h-[22px] mb-0.5" />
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
