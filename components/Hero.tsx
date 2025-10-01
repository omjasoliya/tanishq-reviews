import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState(2000);
  const target = 2701;

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prevCount => {
        if (prevCount < target) {
          const increment = Math.ceil((target - prevCount) / 20);
          return Math.min(target, prevCount + increment);
        }
        clearInterval(interval);
        return target;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-6xl sm:text-7xl md:text-9xl font-bold text-white tracking-tighter" aria-live="polite">
      {count.toLocaleString()}
    </div>
  );
};

const Hero: React.FC<{ onTryForFreeClick: () => void; }> = ({ onTryForFreeClick }) => {
  const heroRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      const x = (clientX - left) / width * 100;
      const y = (clientY - top) / height * 100;
      heroRef.current.style.setProperty('--mouse-x', `${x}%`);
      heroRef.current.style.setProperty('--mouse-y', `${y}%`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative text-center pt-48 pb-32 min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black hero-aurora">
      
      <div className="relative z-10 flex flex-col items-center px-4">
        <p className="text-lg text-gray-400 mb-4 tracking-wide animate-fadeInUp" style={{ animationDelay: '0.2s', opacity: 0 }}>Every Visit Matters - Scan Yours Today!</p>
        
        <Counter />

        <div className="w-full max-w-xl h-[2px] bg-blue-500 mt-8 relative">
          <div className="absolute inset-0 bg-blue-500 blur-lg"></div>
          <div className="absolute inset-0 bg-blue-500"></div>
        </div>

        <div className="relative mt-20 md:mt-24">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight animate-fadeInUp" style={{ animationDelay: '0.4s', opacity: 0 }}>
                Elevate Your Rankings with SEO Optimized,<br/>
                <span className="animate-text-shimmer">
                    AI-Powered
                </span> Reviews
            </h1>
        </div>

        <p className="text-lg text-gray-400 max-w-xl mx-auto mt-8 md:mt-12 animate-fadeInUp" style={{ animationDelay: '0.6s', opacity: 0 }}>
            Transform Customer Delight into Organic Growth with AI-Powered, Personalized Reviews Crafted for Your Local Audience.
        </p>

        <div className="mt-12 animate-fadeInUp" style={{ animationDelay: '0.8s', opacity: 0 }}>
            <button
                onClick={onTryForFreeClick}
                type="button"
                className="relative p-[2px] rounded-lg font-semibold transition-transform transform hover:scale-105 group bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-move"
            >
                <span className="block bg-[#050505] text-white px-8 py-3 rounded-[6px] group-hover:bg-opacity-80 transition-all duration-300">
                     Try it Now
                </span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;