import { Menu, Store, Truck, Sparkles, Star, ArrowRight, Home, Receipt, Sprout, User, CheckCircle2, ChevronDown, Clock, Leaf, ShoppingBasket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Orders() {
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
          <Link to="/orders" className="flex items-center bg-[#9decd2] text-[#29664c] font-bold rounded-xl px-4 py-3 mx-2 transition-all duration-300 ease-out">
            <Truck className="w-6 h-6 mr-4" />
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
          <button className="text-[#29664c] hover:bg-[#bffee8] transition-all duration-300 rounded-full p-2 -ml-2 active:scale-95">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-extrabold text-[#29664c] tracking-tighter">Verdant Harvest</h1>
          <Link to="/profile" className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden block">
            <img 
              alt="User" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTrJAh7kyT8HQsKfG_t2ugk8Z1q9usalxhqQ_MK-VoclGpnLpRf_SsG2nkXWvFQE8KSJk80-3Hzo7wr1i1HqHAOKEINcEXxTRBZXB6JWq2LwQuzZxnLLnZV0QWp2o5pLtryOQxBW_ZrKabzKpxDW76ok464839KFkjsjOB6iivG2yD0PqSn7EFaXw8GjAZtzFUkChFFLPeRFQUsxCXCpgcKYd5TeT-KH-595djuXNb2Nn5iBCr4bnPfLG5wJpbQrtsHWbrrOzOMBo" 
            />
          </Link>
        </header>

        <main className="flex-1 p-6 lg:p-12 xl:p-16 max-w-5xl mx-auto w-full">
          {/* Header */}
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-[2.5rem] md:text-[3.5rem] font-extrabold leading-none font-headline tracking-tight text-primary mb-4">Your Harvests</h1>
            <p className="text-on-surface-variant text-base md:text-lg max-w-2xl">Track your recent seasonal boxes and review past deliveries.</p>
          </div>

          {/* Active Orders Section */}
          <section className="mb-16">
            <h2 className="text-[1.75rem] font-bold text-primary mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <Truck className="text-on-primary-container w-5 h-5 fill-current" />
              </div>
              Arriving Soon
            </h2>

            <div className="bg-surface-container-highest rounded-[2rem] p-6 lg:p-10 shadow-sm border border-outline-variant/10 relative overflow-hidden flex flex-col lg:flex-row gap-8 lg:gap-12 hover:shadow-xl transition-shadow duration-500">
              {/* Decorative Glow */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary-container rounded-full blur-[100px] opacity-60 -mr-20 -mt-20 pointer-events-none"></div>

              <div className="flex-1 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-primary text-on-primary text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider block !leading-none text-center">Out for Delivery</span>
                  <span className="text-on-surface-variant text-sm font-bold opacity-80 uppercase tracking-widest">Order #CH-8924</span>
                </div>
                
                <h3 className="text-3xl font-extrabold font-headline text-primary mb-3">The Monsoon Orchard Box</h3>
                <p className="text-on-surface-variant mb-10 text-lg">Expected arrival today between 2:00 PM and 4:00 PM.</p>
                
                {/* Progress Bar */}
                <div className="mb-10">
                  <div className="flex justify-between text-sm font-bold text-on-surface-variant mb-3 uppercase tracking-wider">
                    <span>Packed</span>
                    <span className="text-primary tracking-widest">En Route</span>
                    <span>Delivered</span>
                  </div>
                  <div className="h-3 w-full bg-surface-container-lowest/50 rounded-full overflow-hidden border border-outline-variant/10">
                    <div className="h-full bg-gradient-to-r from-secondary to-primary rounded-full w-[65%] relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md border-2 border-primary"></div>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-on-surface-variant mt-4 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Estimated arrival today by 4:00 PM
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:bg-primary-dim transition-colors duration-300 shadow-md">
                    Track Driver
                  </button>
                  <button className="bg-surface-container-low text-primary px-8 py-4 rounded-full font-bold hover:bg-surface-container transition-colors duration-300 border border-primary/10">
                    View Details
                  </button>
                </div>
              </div>

              {/* Images Array (Desktop/Tablet) */}
              <div className="w-full lg:w-2/5 relative z-10 flex flex-row lg:flex-col gap-4 lg:gap-6 mt-6 lg:mt-0">
                <div className="flex-1 lg:h-48 rounded-[1.5rem] overflow-hidden bg-surface-container border-2 border-surface shadow-md">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGpKDPnK0RK0586nyzyIgXRmtsNgXYV72ehM_4jaDmqmcZOvWVSBLBXj7G_arVqfd6QmfVkk5SHb-W8Bl4_PWBoolV8vuM1qWwJVnLpJE-Igp6wL6yZfkJvJ5dG9kT7lYtZvd7rdvD0V-96ALDbezCRx4ga0BS3s5rPxlTeN5YHdFgNoofAfvSR6g4KGnnMN4isRiVVEBBhu58cPdTPrNJ1wsNSe5SPppCsg_dYxvW-ZIxkv4xweaC-VclRK04zRakCgI8p_PUYUU" alt="Fresh Apples" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 lg:h-48 rounded-[1.5rem] overflow-hidden bg-surface-container border-2 border-surface shadow-md lg:ml-8 lg:-mt-8 relative hidden sm:block">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1zxSS6J1ZcA281KF79jqOckCACTPsubKZ-rHHt-fv2Ti5cu0wdBV1uSuISMw3wPGZsmqooMk1ajhEzkP4y-fZa1iHvL5JXO6GaiXN6ZiFQsubGlztXNruX393bF15IDAP3ZlpfZA6OzUGFDL2UieSy84gZ_yINqrI5IQlo8gt-GOn5bzqHhu7yktmMgDMjsshcwJcikx1J6NBdccPBBwdsoN0LQ03n_X8KGgyYtq5fMdO-kCvtLINaJQfzSfozJ0Hf6s2aVD-Rqc" alt="Fresh Pears" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* Past Orders Grid */}
          <section>
            <h2 className="text-[1.75rem] font-bold text-primary mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center">
                <Menu className="text-on-surface-variant w-5 h-5" />
              </div>
              Previous Harvests
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Order Card 1 */}
              <div className="bg-surface-container-lowest rounded-[2rem] p-6 lg:p-8 hover:bg-surface-container-low transition-all duration-300 shadow-sm border border-outline-variant/10 cursor-pointer group">
                <div className="flex gap-6">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-surface group-hover:scale-105 transition-transform">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtgZ-UzD929eWv5GP5GtZOfz6lXvd5F-l7qqNnek-0-vL7-sHiuYDj9BAl38hzU_FqV73LwBfAJxFNXQAMvLU1SwF0L9UuvYCZ_4G7iOxF1vbWSBGDCAzzl6b6a4SjsBgGSZ7fx-7dHokmi0TKdRIju9AebHB-k4_67xWnI7shmwNrXaTqq38XFeCwJkWEYMV_j4IsSsR7p_HCtgPCfiw1SO61MFgMxOidlaQQZRGnuwd6zJrLvH6j75UpmjSe69acgkVGE1gYw7M" alt="Citrus Basket" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-1 opacity-70">Delivered Oct 12</p>
                    <h4 className="text-xl font-bold font-headline text-on-surface mb-2">Citrus Zest Bundle</h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2f6555] bg-surface-container-highest px-3 py-1 rounded-md w-fit">
                      <CheckCircle2 className="w-4 h-4 fill-current text-white bg-[#2f6555] rounded-full p-[1px]" />
                      Completed
                    </span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
                    <span className="font-extrabold text-2xl text-primary">₹2,200</span>
                    <button className="text-sm font-bold text-primary group-hover:text-primary-dim flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full">
                        Reorder <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
              </div>

              {/* Order Card 2 */}
              <div className="bg-surface-container-lowest rounded-[2rem] p-6 lg:p-8 hover:bg-surface-container-low transition-all duration-300 shadow-sm border border-outline-variant/10 cursor-pointer group">
                <div className="flex gap-6">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-surface group-hover:scale-105 transition-transform">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7nnTkfTGTE8FPZiRdvGxWlJZfIiv1RlpYCCR74EwNNOucHrzTnWckG1wIaVJmxbPcynQrO2twPV8hGsqS7FTEUAZUgp2h5PAksSNqyx0zhc4QXFWcELO7IlFFwxwE8wSsLEog7qMM1OQEla1ZG7hHDH1lWjnlX-5YokHorAGBxlK0HyHpAfdYmvwie7Q_RK3h5Gti6yETX9ydXJUzy3hiJVBEg837N-PFod3OPG-0TG7GsSgmhMP4Rn2mK8Cb0evPMIp6IWQ275A" alt="Strawberries" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-1 opacity-70">Delivered Sep 28</p>
                    <h4 className="text-xl font-bold font-headline text-on-surface mb-2">Berry Morning Mix</h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2f6555] bg-surface-container-highest px-3 py-1 rounded-md w-fit">
                      <CheckCircle2 className="w-4 h-4 fill-current text-white bg-[#2f6555] rounded-full p-[1px]" />
                      Completed
                    </span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
                    <span className="font-extrabold text-2xl text-primary">₹1,850</span>
                    <button className="text-sm font-bold text-primary group-hover:text-primary-dim flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full">
                        Reorder <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
              </div>

               {/* Order Card 3 */}
               <div className="bg-surface-container-lowest rounded-[2rem] p-6 lg:p-8 hover:bg-surface-container-low transition-all duration-300 shadow-sm border border-outline-variant/10 cursor-pointer group">
                <div className="flex gap-6">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-4 border-surface group-hover:scale-105 transition-transform bg-primary-container">
                     <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMme3XZO7GGQmrVZht2LBkTXsC32OMhZkdLauCG2zNPd03YMAvS06olg85PSlLcGzef9GpDR54FcGzjloOX34hPUkoPzoBy3_Eicp8GVcPKfp-PzENQRvBGvHM-JD_IYYXNRwm5_dNtzV0YlvkIRQafCIoh5DhyVe_g95ZVlrT0Z-I6IjYvKpP2j-95heFLt4zDTABdZtG0Fn8H-df8FusjNjV6JeOKhxmiOXiS9i1ftsXoah7gZQd2_70vLoYPZNjICw2NXHAjsE" alt="Mission Figs" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <p className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-widest mb-1 opacity-70">Delivered Sep 14</p>
                    <h4 className="text-xl font-bold font-headline text-on-surface mb-2">Purandar Figs</h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2f6555] bg-surface-container-highest px-3 py-1 rounded-md w-fit">
                      <CheckCircle2 className="w-4 h-4 fill-current text-white bg-[#2f6555] rounded-full p-[1px]" />
                      Completed
                    </span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
                    <span className="font-extrabold text-2xl text-primary">₹3,400</span>
                    <button className="text-sm font-bold text-primary group-hover:text-primary-dim flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full">
                        Reorder <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
              </div>
            </div>

            <div className="mt-10 mb-8 text-center flex justify-center">
                <button className="bg-surface-container hover:bg-surface-container-high transition-colors font-bold text-primary px-8 py-3 rounded-full flex items-center gap-2">
                    Load earlier harvests
                    <ChevronDown className="w-5 h-5" />
                </button>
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
        <Link to="/seasonal" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <Leaf className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Seasonal</span>
        </Link>
        <Link to="/checkout" className="flex flex-col items-center text-[#2f6555] px-4 py-2 hover:text-[#1e4a36] transition-colors rounded-full active:scale-95">
          <ShoppingBasket className="w-5 h-5 mb-1" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Basket</span>
        </Link>
        <Link to="/orders" className="flex flex-col items-center bg-[#29664c] text-[#c8ffe0] rounded-full px-6 py-2.5 text-center">
          <Receipt className="w-[22px] h-[22px] mb-0.5" />
          <span className="text-[10px] font-bold tracking-widest uppercase">Orders</span>
        </Link>
      </nav>
    </div>
  );
}
