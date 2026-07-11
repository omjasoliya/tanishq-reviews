import React, { useState, useEffect, useRef } from 'react';

// Visual Components (kept within this file for locality)

const QrCodeVisual: React.FC = () => (
    <div className="relative aspect-[4/3] w-full bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 flex items-center justify-center p-8 shadow-2xl shadow-blue-500/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black to-black opacity-50"></div>
        <div className="absolute inset-x-0 top-0 h-1/2 bg-black/50 blur-2xl"></div>
        <div className="relative w-40 h-40 md:w-48 md:h-48 bg-white p-3 md:p-4 rounded-lg shadow-2xl shimmering-qr">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=Reviso&bgcolor=ffffff&color=000000&qzone=1" alt="QR Code" className="w-full h-full" />
        </div>
    </div>
);

const KeywordsVisual: React.FC = () => {
    // Define keyword sets, including multi-language examples
    const keywordSets = [
      {
        id: 'jewelry-en',
        keywords: ["Amazing designs", "Elegant showroom", "great service", "perfectly crafted", "Pure gold", "Premium jewelry", "Bridal collection", "Diamonds", "Hallmarked", "Jewellery expert", "Polite staff", "Necklace", "Bangles", "Rings"],
      },
      {
        id: 'jewelry-multi',
        keywords: ["saras design hati", "great service", "trusted place", "value for money", "mujhhe designs achi lagi", "nice ambience", "best for weddings", "quick billing", "પૈસા વસૂલ", "સરસ સ્ટોર", "Helpful Staff"],
      },
      {
        id: 'service-en',
        keywords: ["Helpful Staff", "Polite service", "Fast checkout", "Knowledgeable", "Went above and beyond", "Clean store", "Great deals", "Easy to find", "Highly recommend", "Friendly Executive", "Gemologist Expert"],
      }
    ];

    const [currentSetIndex, setCurrentSetIndex] = useState(0);
    const [highlighted, setHighlighted] = useState<string[]>([]);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        // Interval to change the highlighted keywords
        const highlightInterval = setInterval(() => {
            const currentKeywords = keywordSets[currentSetIndex].keywords;
            const shuffled = [...currentKeywords].sort(() => 0.5 - Math.random());
            const numToHighlight = Math.floor(Math.random() * (currentKeywords.length / 2)) + 3; // Highlight between 3 and half of the keywords
            setHighlighted(shuffled.slice(0, numToHighlight));
        }, 2000);

        // Interval to change the entire set of keywords
        const setChangeInterval = setInterval(() => {
            setIsFading(true);
            setTimeout(() => {
                setCurrentSetIndex(prevIndex => (prevIndex + 1) % keywordSets.length);
                setIsFading(false);
            }, 500); // Corresponds to fade out duration
        }, 6000); // Change set every 6 seconds

        return () => {
            clearInterval(highlightInterval);
            clearInterval(setChangeInterval);
        };
    }, [currentSetIndex, keywordSets.length]);

    const currentKeywords = keywordSets[currentSetIndex].keywords;

    return (
        <div className="relative aspect-[4/3] w-full bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 p-6 shadow-2xl shadow-blue-500/10 flex items-center justify-center">
            <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-gray-800/30 via-transparent to-transparent"></div>
            <div className={`bg-black/80 border border-gray-700/50 rounded-lg p-4 w-full max-w-sm shadow-inner transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
                <div className="flex flex-wrap gap-2 justify-center">
                    {currentKeywords.map(keyword => {
                        const isHighlighted = highlighted.includes(keyword);
                        return (
                            <span 
                                key={keyword} 
                                className={`text-xs font-medium px-3 py-1.5 rounded-md transition-all duration-300 ease-in-out transform ${
                                isHighlighted 
                                ? 'bg-blue-500 text-white scale-105' 
                                : 'bg-gray-700 text-gray-300 scale-100'
                            }`}>
                                {keyword}
                            </span>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const AiCraftsVisual: React.FC = () => (
    <div className="relative aspect-[4/3] w-full bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 p-6 shadow-2xl shadow-blue-500/10 flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1200&auto=format&fit=crop" alt="Jewelry showcase" className="absolute inset-0 w-full h-full object-cover opacity-20" />
        <div className="relative w-full max-w-xs bg-black/70 backdrop-blur-sm border border-gray-700/50 rounded-lg p-4 shadow-lg">
            <p className="text-sm text-gray-300 italic">
                "The best jewelry store in South Extension, offering an elegant showroom, exceptional service, and gorgeous designs! The gold necklace was perfectly crafted. A must-visit store in Delhi! ✨"
            </p>
        </div>
    </div>
);

const PublishVisual: React.FC = () => (
    <div className="relative aspect-[4/3] w-full bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 p-6 shadow-2xl shadow-blue-500/10 flex items-center justify-center">
        <div className="w-full max-w-xs bg-black/80 border border-gray-700/50 rounded-lg p-4 shadow-lg text-center">
            <div className="flex justify-center text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
            </div>
            <p className="text-sm text-gray-300 mb-4">
                Amazing jewelry store with an elegant showroom, great service, and beautiful designs! Loved the bridal gold collection - perfectly crafted. A must-visit spot! 🙌
            </p>
            <button className="w-full bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20">
                Post Review
            </button>
        </div>
    </div>
);

const steps = [
    {
        num: "1.",
        title: "Gently Scan the QR Code",
        description: "Effortlessly scan the QR code at your location to begin your journey.",
        visual: <QrCodeVisual />,
    },
    {
        num: "2.",
        title: "Select Your Essence",
        description: "Choose from curated keywords that truly reflect your experience.",
        visual: <KeywordsVisual />,
    },
    {
        num: "3.",
        title: "Let AI Weave Your Review",
        description: "Sit back as our AI gracefully shapes a personalized and authentic review just for you.",
        visual: <AiCraftsVisual />,
    },
    {
        num: "4.",
        title: "Share Your Story",
        description: "With a single click, seamlessly share your beautifully crafted review on your favorite platform.",
        visual: <PublishVisual />,
    },
];

// Main HowItWorks component
const HowItWorks: React.FC = () => {
    const [activeStep, setActiveStep] = useState(0);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.getAttribute('data-step-index') || '0', 10);
                        setActiveStep(index);
                    }
                });
            },
            {
                rootMargin: '-50% 0px -50% 0px', // Trigger when element is in the vertical center of the viewport
                threshold: 0
            }
        );

        const refs = stepRefs.current;
        refs.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => {
            refs.forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <section id="how-it-works" className="py-20 md:py-32 relative px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 md:mb-24">
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                        Reviso – Experience It in Action
                    </h2>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                    {/* --- Mobile & Tablet Layout (Interleaved) --- */}
                    <div className="md:hidden space-y-16">
                        {steps.map((step, index) => (
                            <div key={index}>
                                <div className="mb-6 text-center">
                                    <span className="block text-6xl font-extrabold text-gray-200">{step.num}</span>
                                    <h3 className="text-2xl font-bold mt-2 mb-3 text-white">{step.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed max-w-md mx-auto">{step.description}</p>
                                </div>
                                {step.visual}
                            </div>
                        ))}
                    </div>

                    {/* --- Desktop Layout (Two Columns) --- */}
                    <div className="hidden md:block md:w-1/2">
                        <div className="space-y-32">
                            {steps.map((step, index) => (
                                <div 
                                    key={index}
                                    ref={el => { stepRefs.current[index] = el; }}
                                    data-step-index={index}
                                    style={{minHeight: '250px'}}
                                >
                                    <span className={`block text-7xl font-extrabold transition-all duration-500 ease-in-out ${activeStep === index ? 'text-gray-200 opacity-100 translate-y-0' : 'text-gray-800 opacity-40 translate-y-3'}`}>{step.num}</span>
                                    <h3 className={`text-3xl font-bold mt-2 mb-4 transition-all duration-500 ease-in-out delay-100 ${activeStep === index ? 'text-white opacity-100 translate-y-0' : 'text-gray-500 opacity-40 translate-y-3'}`}>{step.title}</h3>
                                    <p className={`text-gray-400 text-lg leading-relaxed transition-all duration-500 ease-in-out delay-200 ${activeStep === index ? 'opacity-100 translate-y-0' : 'text-gray-400 opacity-40 translate-y-3'}`}>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="hidden md:block md:w-1/2">
                        <div className="sticky top-1/4">
                             <div className="relative w-full aspect-[4/3]">
                                {steps.map((step, index) => (
                                    <div 
                                        key={index} 
                                        className={`absolute inset-0 transition-all duration-500 ease-in-out transform-gpu ${
                                            activeStep === index ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-sm'
                                        }`}
                                        style={{ pointerEvents: activeStep === index ? 'auto' : 'none' }}
                                    >
                                        {step.visual}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;