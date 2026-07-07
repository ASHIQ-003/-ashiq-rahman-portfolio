import { useState, useEffect } from "react";

export default function SplashScreen() {
  const [stage, setStage] = useState(0); 
  // 0: Initial hidden state
  // 1: Cinematic blur & scale reveal
  // 2: Exit sequence
  // 3: Unmounted

  useEffect(() => {
    // Trigger the cinematic reveal almost instantly
    const t1 = setTimeout(() => setStage(1), 50);
    
    // Hold the text for 1.8 seconds, then trigger exit
    const t2 = setTimeout(() => setStage(2), 1800);
    
    // Completely unmount after exit animation (800ms duration)
    const t3 = setTimeout(() => setStage(3), 2600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (stage === 3) return null;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      
      {/* Black Background Exit (Slides up) */}
      <div 
        className={`absolute inset-0 bg-[#050505] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          stage === 2 ? "-translate-y-full" : "translate-y-0"
        }`} 
      />

      {/* Cinematic Text Container */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <h1 
          className={`font-brutalist text-6xl sm:text-8xl md:text-[9rem] lg:text-[11rem] tracking-tight text-[#e5e5e5] uppercase leading-none text-center transition-all duration-[1200ms] ease-out ${
            stage === 0 
              ? "opacity-0 blur-[20px] scale-125" 
              : stage === 1 
                ? "opacity-100 blur-0 scale-100 drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                : "opacity-0 blur-[10px] scale-95"
          }`}
        >
          ASHIQ RAHMAN
        </h1>
      </div>
      
    </div>
  );
}
