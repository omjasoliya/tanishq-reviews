import React, { useState, useEffect } from 'react';

const Card: React.FC<{ title: string; description: string; children: React.ReactNode; className?: string; }> = ({ title, description, children, className = '' }) => (
    <div className={`bg-[#0c0c0c] border border-gray-800 rounded-2xl p-6 flex flex-col ${className}`}>
        <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-4 flex-grow">{description}</p>
        <div className="mt-auto h-64 relative flex items-center justify-center overflow-hidden">
            {children}
        </div>
    </div>
);

const LanguageScroller: React.FC = () => {
    const phrases1 = ["Come posso aiutarla?", "Hoe kan ik u helpen?", "Can I assist you?", "Mogę ci pomóc?", "Как я могу вам помочь?"];
    const phrases2 = ["¿Cómo puedo ayudarte?", "Comment puis-je t'aider?", "Wie kann ich Ihnen behilflich sein?", "मैं आपकी कैसे मदद कर सकता हूँ?", "どういたしまして？"];
    const phrases3 = ["أيمكنني مساعدتك؟", "હું તમારી શી રીતે મદદ કરી શકું?", "আমি আপনাকে কিভাবে সাহায্য করতে পারি?", "Posso te ajudar?", "我该如何帮助你？"];

    const dynamicLanguages = [
        "21+ Languages",
        "21+ ભાષાઓ", // Gujarati
        "21+ भाषाएँ", // Hindi
        "21+ भाषांमध्ये", // Marathi
        "21+ భాషలు", // Telugu
    ];

    const [currentLanguageIndex, setCurrentLanguageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentLanguageIndex(prevIndex => (prevIndex + 1) % dynamicLanguages.length);
        }, 3000); // Change language every 3 seconds

        return () => clearInterval(interval);
    }, [dynamicLanguages.length]);


    const createRow = (phrases: string[], className: string) => (
        <div className={className}>
            <div className="flex space-x-4">
                {[...phrases, ...phrases].map((phrase, i) => (
                    <span key={i} className="text-gray-700 whitespace-nowrap px-4 py-2 rounded-lg bg-gray-900/50 border border-gray-800">{phrase}</span>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-full h-full absolute inset-0 flex flex-col justify-center space-y-4 mask-gradient">
            <div className="absolute inset-0 z-10 flex items-center justify-center">
                 <div className="relative bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-2xl shadow-lg shadow-blue-500/20 h-20 w-72 flex items-center justify-center text-center">
                    {/* Animate through languages */}
                    {dynamicLanguages.map((lang, index) => (
                         <span
                            key={index}
                            aria-hidden={index !== currentLanguageIndex}
                            className={`absolute transition-all duration-500 ease-in-out ${
                                index === currentLanguageIndex
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-5 pointer-events-none'
                            }`}
                         >
                            {lang}
                         </span>
                    ))}
                </div>
            </div>
            {createRow(phrases1, "flex animate-scroll-left")}
            {createRow(phrases2, "flex animate-scroll-right")}
            {createRow(phrases3, "flex animate-scroll-left")}
        </div>
    );
};

const AuthenticityVisual: React.FC = () => {
    const particles = Array.from({ length: 40 });

    return (
        <div className="w-full h-full flex flex-col items-center justify-center scale-[0.8] sm:scale-100">
            <div 
                className="relative w-full max-w-sm h-48 rounded-2xl p-4 border-2 border-cyan-500/10"
                style={{ animation: 'container-pulse 4s ease-in-out infinite' }}
            >
                <div className="relative w-full h-full flex items-center justify-center">
                    <svg viewBox="0 0 200 100" className="w-48 h-auto overflow-visible">
                        <defs>
                            <linearGradient id="auth-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#30ffc4">
                                    <animate attributeName="stop-color" values="#30ffc4; #29a4ff; #ff549e; #30ffc4" dur="4s" repeatCount="indefinite"></animate>
                                </stop>
                                <stop offset="100%" stopColor="#29a4ff">
                                    <animate attributeName="stop-color" values="#29a4ff; #ff549e; #30ffc4; #29a4ff" dur="4s" repeatCount="indefinite"></animate>
                                </stop>
                            </linearGradient>
                             <filter id="glow">
                                <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                                <feMerge>
                                    <feMergeNode in="coloredBlur"/>
                                    <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Human Icon */}
                        <g transform="translate(40, 0)">
                             <path 
                                d="M50 10 C 40.06 10 32 18.06 32 28 C 32 37.94 40.06 46 50 46 C 59.94 46 68 37.94 68 28 C 68 18.06 59.94 10 50 10 Z M 50 52 C 36.19 52 10 58.93 10 72.75 L 10 80 L 90 80 L 90 72.75 C 90 58.93 63.81 52 50 52 Z"
                                fill="url(#auth-gradient)"
                                stroke="url(#auth-gradient)"
                                strokeWidth="1"
                                filter="url(#glow)"
                                opacity="0.8"
                            />
                             {/* Mesh over human */}
                            <path
                                d="M50,10 L32,28 L50,46 L68,28 Z M50,52 L10,72 L50,80 L90,72 Z M32,28 L10,72 M68,28 L90,72 M50,10 L50,80"
                                stroke="white"
                                strokeWidth="0.5"
                                fill="none"
                                opacity="0.2"
                            />
                        </g>

                        {/* Robot Icon dissolving */}
                        <g transform="translate(100, 10)" className="animate-robot-dissolve">
                            <rect x="15" y="0" width="40" height="30" rx="5" fill="none" stroke="#60a5fa" strokeWidth="2" />
                            <circle cx="28" cy="15" r="3" fill="#60a5fa" />
                            <circle cx="42" cy="15" r="3" fill="#60a5fa" />
                            <rect x="25" y="35" width="20" height="5" fill="#60a5fa" />
                        </g>
                        
                        {/* Particles */}
                        <g transform="translate(130, 25)">
                            {particles.map((_, i) => {
                                const angle = Math.random() * Math.PI * 2;
                                const radius = Math.random() * 20 + 10;
                                const cx = Math.cos(angle) * radius;
                                const cy = Math.sin(angle) * radius;
                                const dx = (Math.random() - 0.5) * 80;
                                const dy = (Math.random() - 0.5) * 80;
                                const r = Math.random() * 1.5 + 0.5;
                                const delay = Math.random() * 3;
                                const dur = Math.random() * 2 + 2;

                                return (
                                    <circle
                                        key={i}
                                        cx={cx}
                                        cy={cy}
                                        r={r}
                                        fill="url(#auth-gradient)"
                                        className="animate-particle-drift"
                                        style={{
                                            '--dx': `${dx}px`,
                                            '--dy': `${dy}px`,
                                            animationDelay: `${delay}s`,
                                            animationDuration: `${dur}s`
                                        } as React.CSSProperties}
                                    />
                                );
                            })}
                        </g>

                    </svg>
                </div>
            </div>
             <p className="mt-6 text-sm font-semibold text-gray-400 tracking-widest uppercase">Automated Trust.</p>
        </div>
    );
};


// --- ICONS FOR THEME CARDS ---
const JewelryIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L4 9l8 12 8-12-8-6z M4 9h16 M12 3v18" />
    </svg>
);
const RestaurantIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 000-18h.01a9 9 0 000 18H12z" /><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a9 9 0 010-18h.01a9 9 0 010 18H7z" /></svg>;
const BarIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const BusinessIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;

const AIPersonalizationVisual: React.FC = () => {
    const themes = [
        { name: 'Tanishq South Ext.', icon: JewelryIcon, color: 'text-amber-400', borderColor: 'border-amber-500/50', glowColor: 'shadow-amber-500/20', buttonColor: 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/30', placeholder: 'Beautiful showroom in South Extension! The staff was incredibly helpful, and the gold bridal collection designs were absolutely stunning. Highly recommend this store!' },
        { name: 'Spice Villa', icon: RestaurantIcon, color: 'text-rose-400', borderColor: 'border-rose-500/50', glowColor: 'shadow-rose-500/20', buttonColor: 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-400/30', placeholder: 'An exquisite experience. The flavors were rich, and the service was impeccable. Highly recommended for a special night out.' },
        { name: 'The Public House', icon: BarIcon, color: 'text-amber-400', borderColor: 'border-amber-500/50', glowColor: 'shadow-amber-500/20', buttonColor: 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-400/30', placeholder: 'Great vibes and even better drinks. The bartenders know their stuff. A perfect place to unwind after a long week.' },
        { name: 'Business Service', icon: BusinessIcon, color: 'text-blue-400', borderColor: 'border-blue-500/50', glowColor: 'shadow-blue-500/20', buttonColor: 'bg-blue-500/20 hover:bg-blue-500/30 border-blue-400/30', placeholder: 'Professional, efficient, and incredibly knowledgeable. They went above and beyond our expectations and were a pleasure to work with from start to finish.' },
    ];

    const [activeThemeIndex, setActiveThemeIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveThemeIndex(prevIndex => (prevIndex + 1) % themes.length);
        }, 5000); // Change theme every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const activeTheme = themes[activeThemeIndex];
    const Icon = activeTheme.icon;

    return (
        <div key={activeThemeIndex} className="w-full h-full flex items-center justify-center animate-theme-fade-in scale-[0.8] sm:scale-100">
            <div className={`w-full max-w-sm bg-black/30 backdrop-blur-md border ${activeTheme.borderColor} rounded-2xl p-6 shadow-2xl ${activeTheme.glowColor}`}>
                <div className="flex items-center mb-4">
                    <Icon className={activeTheme.color} />
                    <h4 className={`ml-3 font-bold text-lg ${activeTheme.color}`}>{activeTheme.name}</h4>
                </div>
                <p className={`text-sm text-gray-300 mb-4 h-24 overflow-hidden relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-1/2 after:w-full after:bg-gradient-to-t after:from-black/50`}>
                  <span className="whitespace-pre-wrap font-mono text-sm leading-relaxed tracking-wider overflow-hidden inline-block animate-typing w-full h-full">{activeTheme.placeholder}</span>
                </p>
                <div className="flex justify-center text-yellow-400 mb-4 space-x-1">
                    {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-6 h-6 animate-pulse-stars`} style={{ animationDelay: `${i * 100}ms` }} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                </div>
                <button 
                  className={`w-full font-semibold py-3 px-6 rounded-lg transition-all duration-300 ${activeTheme.buttonColor} shadow-lg transform hover:scale-105 animate-button-glow`}
                  style={{'--glow-color': activeTheme.glowColor} as React.CSSProperties}
                >
                    Generate Review
                </button>
            </div>
        </div>
    );
};

// --- ICONS FOR INTEGRATION VISUAL ---
const GoogleIcon: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg style={style} width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M48 24C48 22.042 47.822 20.128 47.484 18.274H24.488V28.902H37.942C37.336 32.322 35.636 35.132 32.962 36.986V43.14H41.02C45.546 39.046 48 32.144 48 24Z" fill="#4285F4"/>
    <path d="M24.488 48C30.938 48 36.434 45.836 41.02 42.14L32.962 36.986C30.798 38.442 27.942 39.336 24.488 39.336C18.184 39.336 12.83 35.346 11.034 29.81H2.748V35.132C7.274 42.924 15.334 48 24.488 48Z" fill="#34A853"/>
    <path d="M11.034 29.81C10.518 28.354 10.24 26.792 10.24 25.19C10.24 23.588 10.518 22.026 11.034 20.57L2.748 15.248C0.998 18.668 0 21.944 0 25.19C0 28.436 0.998 31.712 2.748 35.132L11.034 29.81Z" fill="#FBBC05"/>
    <path d="M24.488 8.664C28.246 8.664 31.332 9.944 33.916 12.338L41.242 5.012C36.434 1.926 30.938 0 24.488 0C15.334 0 7.274 5.076 2.748 12.868L11.034 18.19C12.83 12.654 18.184 8.664 24.488 8.664Z" fill="#EA4335"/>
  </svg>
);
const YelpIcon: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg style={style} width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M36.14 18.44L29.3 22.4L25.22 15.68L20.24 22.4L13.4 18.44L22.64 27.2L18.02 34.64L25.22 29.9L32.42 34.64L27.8 27.2L36.14 18.44Z" fill="#D32323"/>
  </svg>
);
const TripAdvisorIcon: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg style={style} width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="24" fill="#34E0A1"/>
    <path d="M24 13C17.925 13 13 17.925 13 24C13 30.075 17.925 35 24 35C30.075 35 35 30.075 35 24C35 17.925 30.075 13 24 13ZM20.5 28C19.672 28 19 27.328 19 26.5C19 25.672 19.672 25 20.5 25C21.328 25 22 25.672 22 26.5C22 27.328 21.328 28 20.5 28ZM27.5 28C26.672 28 26 27.328 26 26.5C26 25.672 26.672 25 27.5 25C28.328 25 29 25.672 29 26.5C29 27.328 28.328 28 27.5 28ZM29.283 20.518L24.88 23.473C24.363 23.799 23.637 23.799 23.12 23.473L18.717 20.518C18.1 20.125 18.232 19.201 18.898 19.018L23.535 17.584C23.824 17.492 24.176 17.492 24.465 17.584L29.102 19.018C29.768 19.201 29.9 20.125 29.283 20.518Z" fill="white"/>
  </svg>
);
{/* Fix: Added className to props to allow styling via tailwind classes. */}
const CheckmarkIcon: React.FC<{ style?: React.CSSProperties; className?: string }> = ({ style, className }) => (
  <svg style={style} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const ChevronRightIcon: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg style={style} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const IntegrationVisual: React.FC = () => {
    const platforms = [
        { name: 'Google', Icon: GoogleIcon, delay: '0s' },
        { name: 'Yelp', Icon: YelpIcon, delay: '3.3s' },
        { name: 'TripAdvisor', Icon: TripAdvisorIcon, delay: '6.6s' }
    ];

    return (
        <div className="w-full h-full flex flex-col items-center justify-center scale-[0.8] sm:scale-100">
            <div 
              className="relative w-full max-w-lg rounded-2xl p-6 border-2 border-cyan-500/10"
              style={{ animation: 'container-pulse 10s ease-in-out infinite' }}
            >
                <div className="flex items-center justify-around space-x-2">
                    {platforms.map((platform, index) => (
                        <React.Fragment key={platform.name}>
                            <div 
                              className="relative w-24 h-32 bg-gray-900/30 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center p-2 transform -skew-y-3"
                              style={{ animation: `card-glow 10s ease-in-out infinite ${platform.delay}` }}
                            >
                                <div className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-sky-300/20"></div>
                                <div className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-sky-300/20"></div>
                                <platform.Icon />
                                <div 
                                  className="absolute bottom-[-10px] w-8 h-8 rounded-full flex items-center justify-center"
                                  style={{ animation: `checkmark-pop 10s ease-in-out infinite ${platform.delay}` }}
                                >
                                    <CheckmarkIcon className="text-sky-300" />
                                </div>
                            </div>
                            {index < platforms.length - 1 && (
                               <ChevronRightIcon style={{ animation: `chevron-glow 10s ease-in-out infinite ${platform.delay}` }}/>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
             <p className="mt-8 text-sm font-semibold text-gray-400 tracking-widest uppercase">Automated Trust.</p>
        </div>
    );
};


const Benefits: React.FC = () => {
    return (
        <section id="benefits" className="py-20 md:py-32 px-4 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                        Revolutionize Your Review Game
                    </h2>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        Unlock unparalleled growth with AI-driven tools designed for authenticity and impact.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <Card
                        title="100% Genuine"
                        description="Free from Bots, Powered by Intelligent Automation for Real Voices. Every review resonates with authenticity and a human touch."
                        className="lg:col-span-1"
                    >
                        <AuthenticityVisual />
                    </Card>
                    <Card
                        title="AI Personalization"
                        description="Generate reviews that match your business's unique vibe. From elegant jewelry boutiques to professional services, our AI adapts to your brand."
                        className="lg:col-span-2"
                    >
                        <AIPersonalizationVisual />
                    </Card>
                    <Card
                        title="Multi-Language Support"
                        description="Break language barriers. Our AI generates reviews in over 40 languages, helping you connect with a global customer base effortlessly."
                        className="lg:col-span-2"
                    >
                        <LanguageScroller />
                    </Card>
                     <Card
                        title="Seamless Integration"
                        description="Effortlessly connect with major review platforms like Google, TripAdvisor, and Yelp to publish reviews with a single click."
                        className="lg:col-span-1"
                    >
                        <IntegrationVisual />
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default Benefits;