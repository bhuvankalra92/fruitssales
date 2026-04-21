import { ArrowRight, Flower2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Onboarding() {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient Background Elements for Depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-surface-container-low rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-surface-container rounded-full blur-[120px] opacity-70 pointer-events-none"></div>
      
      <main className="relative z-10 w-full max-w-md mx-auto h-screen flex flex-col justify-between p-6 overflow-y-auto hide-scrollbar">
        {/* Top branding area */}
        <header className="flex justify-between items-center py-4 w-full">
          <div className="text-2xl font-black text-primary tracking-tighter">The Harvest</div>
          <Link to="/home" className="text-on-surface-variant text-sm font-semibold hover:text-primary transition-colors">Skip</Link>
        </header>

        {/* Main Content Area */}
        <div className="flex-grow flex flex-col items-center justify-center w-full mt-4 mb-8">
          {/* Asymmetrical Image Container */}
          <div className="relative w-full aspect-square mb-12">
            <div className="absolute inset-0 bg-surface-container-highest rounded-xl rotate-3 scale-95 opacity-50"></div>
            <div className="absolute inset-0 bg-surface-container-low rounded-xl -rotate-2 scale-100 shadow-[0_12px_40px_rgba(0,54,42,0.08)] overflow-hidden">
              <img 
                alt="Fresh mixed fruit basket" 
                className="w-full h-full object-cover rounded-xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDA18NfsnoLtZMoQp1X0POyprns6nQv3U9civdFN5D1O691IPvJmPZKS4K6wQjbxkUKUObeC3lHnEP4nRbarV6SeNXTUn-0ZgkdM8DZZwp1z11Sm7tT2fN__9-cPi7Snxov2kvs2UQTVWJCJ1CZPRT1TTxv5aVe2QFDjavyKNk4PD3yBsnCZU5OjED_t0rcid7oN-TK12r2Wa8cjBr6KBBaaioDmAUuLfVsfvMW1DYDayRntDjqf5QXPSXfie8mk2Q--RnW4jxPbY"
              />
              {/* Glassmorphism overlay element for editorial feel */}
              <div className="absolute bottom-4 left-4 right-4 bg-surface/80 backdrop-blur-[20px] rounded-lg p-3 border border-outline-variant/20 flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full text-primary flex items-center justify-center">
                  <Flower2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-headline font-bold text-sm text-on-surface">Picked Today</p>
                  <p className="font-label text-xs text-on-surface-variant">From local organic farms</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Typography & Narrative */}
          <div className="text-center space-y-4 px-2 w-full">
            <h1 className="font-headline text-[2.5rem] leading-[1.1] font-extrabold text-on-surface tracking-tight">
              Fresh from the <br/>
              <span className="text-primary relative inline-block">
                Farm to Your Door
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-30" preserveAspectRatio="none" viewBox="0 0 100 10">
                  <path d="M0,5 Q50,10 100,0" fill="none" stroke="currentColor" strokeWidth="4"></path>
                </svg>
              </span>
            </h1>
            <p className="font-body text-base leading-relaxed text-on-surface-variant mt-6 px-4">
              Experience the crunch of newly harvested produce. We curate the best seasonal fruits and deliver them straight to you, without the middleman.
            </p>
          </div>
        </div>

        {/* Call to Action Area */}
        <div className="w-full flex flex-col gap-4 pb-8">
          {/* Pagination Dots (Editorial style) */}
          <div className="flex justify-center gap-2 mb-4">
            <div className="w-8 h-1.5 rounded-full bg-primary"></div>
            <div className="w-2 h-1.5 rounded-full bg-outline-variant/40"></div>
            <div className="w-2 h-1.5 rounded-full bg-outline-variant/40"></div>
          </div>
          
          <Link to="/home" className="w-full bg-primary text-on-primary font-headline font-bold text-lg py-4 px-8 rounded-full shadow-[0_8px_30px_rgba(0,54,42,0.15)] hover:bg-primary-dim transition-colors duration-300 flex items-center justify-center gap-2 group">
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          
          <p className="text-center font-label text-xs text-on-surface-variant mt-2">
            Already have an account? <Link to="/home" className="font-bold text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
