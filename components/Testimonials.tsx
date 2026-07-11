import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

// Cafe branding constants
// const CAFE_NAME = "DERO";
// const CAFE_LOGO_URL = "https://ugc.production.linktr.ee/a9f052f6-e6ac-41d0-9fc8-765c1f4c86c3_dero-logo-jpg.jpeg?io=true&size=avatar-v3_0";
// const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJ9_OUd1at4TsR1B-V9bXiYIg";

// Cafe branding constants
const CAFE_NAME = "Tanishq Jewellery - Delhi - South Extension";
const CAFE_LOGO_URL = "https://upload.wikimedia.org/wikipedia/commons/7/71/Tanishq_Logo.svg";
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJEV_DCl3iDDkREH0rfSYLvD4";
// --- HELPER & ICON COMPONENTS ---

const LottiePlayer: React.FC<{ animationPath: string; className?: string; }> = ({ animationPath, className }) => {
    const animationContainer = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let anim: any; // Animation instance

        const loadAnimation = async () => {
            try {
                const response = await fetch(animationPath);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const animationData = await response.json();

                if (animationContainer.current && (window as any).lottie) {
                    anim = (window as any).lottie.loadAnimation({
                        container: animationContainer.current,
                        renderer: 'svg',
                        loop: true,
                        autoplay: true,
                        animationData: animationData,
                    });
                }
            } catch (error) {
                console.error('Error loading or playing animation:', error);
            }
        };

        loadAnimation();

        return () => {
            if (anim) {
                anim.destroy();
            }
        };
    }, [animationPath]);

    return <div ref={animationContainer} className={className}></div>;
};


const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const StarIcon: React.FC = () => (
    <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
);

const PhotoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);


const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => {
    const steps = [1, 2, 3];
    return (
        <div className="flex items-center justify-center w-full max-w-xs mx-auto mb-12">
            {steps.map((step, index) => (
                <React.Fragment key={step}>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-md transition-all duration-500 border-2 ${currentStep >= step ? 'bg-purple-600 border-purple-600' : 'bg-transparent border-gray-700'}`}>
                        {currentStep > step ? <CheckIcon className="w-5 h-5 text-white" /> : <span className={`font-bold ${currentStep === step ? 'text-white' : 'text-gray-500'}`}>{step}</span>}
                    </div>
                    {index < steps.length - 1 && <div className={`flex-1 h-0.5 transition-colors duration-500 ${currentStep > step ? 'bg-purple-600' : 'bg-gray-700'}`}></div>}
                </React.Fragment>
            ))}
        </div>
    );
};

// --- FLOW STEP COMPONENTS ---

const ExperienceChoice: React.FC<{ onGreat: () => void; onConcern: () => void; }> = ({ onGreat, onConcern }) => (
    <div className="max-w-md mx-auto">
        <Stepper currentStep={1} />
        <div className="w-48 h-48 bg-white border-2 border-purple-700/50 rounded-full flex flex-col items-center justify-center text-white p-4 shadow-lg mx-auto mb-10 overflow-hidden">
             <img src={CAFE_LOGO_URL} alt={`${CAFE_NAME} Logo`} className="w-full h-full object-contain rounded-full" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Share Your <br /><span className="animate-text-shimmer">Amazing</span> <span className="text-purple-400">Moments</span></h1>
        <p className="text-gray-400 mb-8">We’d love to hear how your time at {CAFE_NAME} felt. Your feedback matters</p>
        <div className="flex flex-col space-y-3">
            <button onClick={onGreat} className="bg-purple-600 text-white font-bold py-4 px-6 rounded-full hover:bg-purple-700 transition-all duration-300 transform hover:scale-105">
                I Enjoyed My Visit
            </button>
            <button onClick={onConcern} className="bg-transparent border border-gray-700 text-gray-300 font-bold py-4 px-6 rounded-full hover:bg-gray-800/50 transition-colors">
                I Need Help
            </button>
        </div>
        <div className="mt-12 flex items-center justify-center space-x-2 text-gray-400">
            <span className="text-base font-medium">Powered by</span>
            <div className="flex items-center text-base font-bold text-white tracking-wider">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M8 4H4v4" />
                        <path d="M4 16v4h4" />
                        <path d="M16 20h4v-4" />
                        <path d="M20 8V4h-4" />
                    </g>
                    <g fill="currentColor">
                        <path d="M9 7h6v1.2H9z M9 9.2h2v1.2H9z M13 9.2h2v1.2h-2z M9 11.4h6v1.2H9z M9 13.6h2v1.2H9z M11.5 13.6h2v1.2h-2z M9 15.8h2v1.2H9z M13.5 15.8h2v1.2h-2z" />
                    </g>
                </svg>
                <span>Reviso</span>
            </div>
        </div>
    </div>
);

const FeedbackMethod: React.FC<{ onPrivate: () => void; onPublic: () => void; }> = ({ onPrivate, onPublic }) => (
    <div className="max-w-md mx-auto">
        <Stepper currentStep={2} />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Your Feedback, <span className="text-purple-400">Your Way</span></h1>
        <p className="text-gray-400 mb-8 text-sm max-w-sm mx-auto">We apologize for any inconvenience. Share your experience in the way that feels right for you.</p>
        <LottiePlayer animationPath="./feedback-animation.json" className="w-64 h-64 mx-auto mb-8" />
        <div className="flex flex-col space-y-3">
             <button onClick={onPublic} className="bg-purple-600 text-white font-bold py-4 px-6 rounded-full hover:bg-purple-700 transition-all duration-300 transform hover:scale-105">
                Share Publicly
            </button>
            <button onClick={onPrivate} className="bg-transparent border border-gray-700 text-gray-300 font-bold py-4 px-6 rounded-full hover:bg-gray-800/50 transition-colors">
                Resolve Privately
            </button>
        </div>
    </div>
);

const PrivateFeedbackForm: React.FC<{ onSubmit: () => void }> = ({ onSubmit }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <div className="max-w-md mx-auto">
            <Stepper currentStep={3} />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">We’re Here to <span className="text-purple-400">Listen</span></h1>
            <p className="text-gray-400 mb-8 text-sm max-w-sm mx-auto">Thank you for sharing your feedback privately. Your thoughts help us get better. If you’re comfortable, please leave your contact info so we can reach out and assist you directly.</p>
            <LottiePlayer animationPath="./badfeedback-animation.json" className="w-64 h-64 mx-auto mb-8" />
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
                    <input type="text" id="name" required className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">Your Contact No</label>
                    <input type="tel" id="phone" required pattern="[6-9]\d{9}" maxLength={10} title="Please enter a valid 10-digit Indian mobile number." className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Your Email</label>
                    <input type="email" id="email" required className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" />
                </div>
                <div>
                    <label htmlFor="feedback" className="block text-sm font-medium text-gray-300 mb-1">Your Feedback</label>
                    <textarea id="feedback" required className="w-full bg-gray-900/50 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" rows={4}></textarea>
                </div>
                <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors">
                    Submit Feedback
                </button>
            </form>
        </div>
    );
};

const SubmissionSuccess: React.FC = () => (
    <div className="max-w-md mx-auto">
        <Stepper currentStep={4} />
         <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckIcon className="w-20 h-20 text-green-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Thank You!</h1>
        <p className="text-gray-400">Your feedback has been submitted successfully. We appreciate you taking the time to help us improve.</p>
    </div>
);

// --- MODAL COMPONENTS ---

const TermsModal: React.FC<{ onClose: () => void; }> = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60] p-4" onClick={onClose}>
        <div className="bg-[#1c1c1e] border border-gray-700 rounded-2xl p-8 max-w-md w-full relative text-center animate-fadeInUp" onClick={e => e.stopPropagation()}>
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                <CloseIcon />
            </button>
            <h3 className="text-2xl font-bold text-purple-400 mb-4">Our Terms</h3>
            <p className="text-gray-300 text-left">
                By sharing your review, you acknowledge that our AI-assisted content is crafted to simplify the review process while authentically capturing your perspectives and sentiments regarding the establishment.
            </p>
        </div>
    </div>
);

// --- POSITIVE FLOW (AI REVIEW GENERATION) ---

const KeywordSelector: React.FC<{
    onGenerate: (keywords: string[]) => void;
    error: string | null;
    disabled: boolean;
}> = ({ onGenerate, error, disabled }) => {
    // const allKeywords = [
    //     { display: "Helpful Staff", value: "Helpful Staff" },
    //     { display: "Polite service", value: "Polite service" },
    //     { display: "Good atmosphere", value: "Good atmosphere" },
    //     { display: "Cozy ambience", value: "Cozy ambience" },
    //     { display: "Hot Chocolate", value: "Hot Chocolate" },
    //     { display: "પાસ્તા મસ્ત હતા", value: "Pasta mast hata" },
    //     { display: "બહુ જ સરસ", value: "Bahuj saras" },
    //     { display: "Value for money", value: "Value for money" },
    //     { display: "મજા આવી ગઈ", value: "Maja aavi gai" },
    //     { display: "Highly recommend", value: "Highly recommend" },
    //     { display: "Friendly Barista", value: "Friendly Barista" },
    // ];
    const allKeywords = [
        { display: "Exquisite Designs", value: "Exquisite Designs" },
        { display: "Helpful Staff", value: "Helpful Staff" },
        { display: "Polite service", value: "Polite service" },
        { display: "Beautiful Showroom", value: "Beautiful Showroom" },
        { display: "Gold & Diamonds", value: "Gold & Diamonds" },
        { display: "બહુ જ સરસ ડિઝાઇન", value: "Bahuj saras design" },
        { display: "शानदार कलेक्शन", value: "Shandar collection" },
        { display: "Hallmark Certified", value: "Hallmark Certified" },
        { display: "मजा आ गया शॉपिंग करके", value: "Maja aa gaya shopping karke" },
        { display: "Highly recommend", value: "Highly recommend" },
        { display: "Bridal Jewellery", value: "Bridal Jewellery" },
    ];
    const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

    const toggleKeyword = (keywordValue: string) => {
        setSelectedKeywords(prev =>
            prev.includes(keywordValue) ? prev.filter(k => k !== keywordValue) : [...prev, keywordValue]
        );
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Stepper currentStep={2} />
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-2">Create Your Review</h2>
            <h3 className="text-base sm:text-lg text-white mb-6">Select keywords that match your experience:</h3>
            
            <div className="bg-black/30 border border-gray-800 rounded-xl p-6 w-full shadow-inner mb-8">
                <div className="flex flex-wrap gap-3 justify-center">
                    {allKeywords.map(keyword => {
                        const isSelected = selectedKeywords.includes(keyword.value);
                        return (
                            <button 
                                key={keyword.value} 
                                onClick={() => toggleKeyword(keyword.value)} 
                                className={`text-sm font-medium px-4 py-2 rounded-md transition-colors duration-300 ${
                                isSelected 
                                ? 'bg-blue-600 text-white' 
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}>
                                {keyword.display}
                            </button>
                        );
                    })}
                </div>
            </div>

            {error && <p className="bg-red-900/30 border border-red-500/50 text-red-300 p-3 rounded-lg mb-4 text-sm">There was an unexpected error. Finish what you were doing.</p>}
            
            <button onClick={() => onGenerate(selectedKeywords)} disabled={selectedKeywords.length === 0 || disabled} className="w-full bg-purple-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-purple-700 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed">
                {disabled ? 'Generating...' : 'Generate Review'}
            </button>
        </div>
    );
};

const GeneratingView: React.FC = () => {
    return (
        <div className="max-w-2xl mx-auto">
            <Stepper currentStep={3} />
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-8">Crafting Your Perfect Review...</h2>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8">
                <div className="flex flex-col items-center justify-center">
                    <LottiePlayer animationPath='./generating-animation.json' className="w-[32rem] h-[32rem] max-w-full mx-auto mb-4" />
                    <p className="text-gray-400 animate-pulse-text text-lg">Our AI is brewing something special!</p>
                </div>
            </div>
        </div>
    );
};

const ReviewDisplay: React.FC<{ review: string; onRegenerate: () => void; onCopyAndContinue: () => void; onShowTerms: () => void; }> = ({ review, onRegenerate, onCopyAndContinue, onShowTerms }) => {
    const [isCopied, setIsCopied] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(review);
        setIsCopied(true);
        onCopyAndContinue();
        setTimeout(() => setIsCopied(false), 3000);
    };
    
    return (
        <div className="max-w-2xl mx-auto">
            <Stepper currentStep={3} />
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-8">Let Us See Your Review</h2>
            <div className="relative p-px bg-gradient-to-br from-purple-500/50 via-transparent to-transparent rounded-2xl mb-4">
                <div className="bg-gray-900 rounded-2xl p-8">
                    <p className="text-white whitespace-pre-wrap">{review}</p>
                </div>
            </div>
             <p className="text-sm text-gray-500 mb-8 px-4">
                If our expressed impressions resonate with you, please proceed. For further details,{' '}
                <button onClick={onShowTerms} className="text-purple-400 hover:text-purple-300 underline focus:outline-none">
                    explore here
                </button>.
            </p>
             <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button onClick={handleCopy} className="flex-1 bg-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors">
                    {isCopied ? 'Copied!' : 'Continue'}
                </button>
                <button onClick={onRegenerate} className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors">
                    Try again
                </button>
            </div>
        </div>
    );
};

// --- Main Testimonials Component ---

type FlowStep = 'experience' | 'feedbackMethod' | 'privateFeedback' | 'submissionSuccess' | 'keywords' | 'generating' | 'review';

const Testimonials: React.FC<{ isOpen: boolean; onClose: () => void; }> = ({ isOpen, onClose }) => {
    const [step, setStep] = useState<FlowStep>('experience');
    const [generatedReview, setGeneratedReview] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showTerms, setShowTerms] = useState(false);
    
    const apiKey = process.env.API_KEY || "";
    const ai = apiKey ? new GoogleGenAI({apiKey}) : null;
    
    useEffect(() => {
        if (isOpen) {
            // Reset state when modal opens
            setStep('experience');
            setGeneratedReview('');
            setIsGenerating(false);
            setError(null);
        }
    }, [isOpen]);

    const handleGenerateReview = async (keywords: string[]) => {
        if (keywords.length === 0) {
            setError('Please select at least one keyword.');
            return;
        }

        if (!ai) {
            setError('Gemini API key is missing. Please set GEMINI_API_KEY in your .env.local file.');
            setIsGenerating(false);
            setStep('keywords');
            return;
        }

        setError(null);
        setIsGenerating(true);
        setStep('generating');
        
        try {
            const prompt = `Write a positive, authentic-sounding Google review for a premium jewelry store named "${CAFE_NAME}". The review should be enthusiastic, around 40-60 words long, and incorporate the following themes: ${keywords.join(', ')}. The review must be a natural mix of English and Hindi or Gujarati languages (in the style of Hinglish or Gujlish, depending on the language of the chosen themes). For the English words, please introduce some common, natural-sounding spelling mistakes to make it sound more like a real, casual customer review. For example, 'designs' could be 'desins', 'amazing' could be 'amazin', 'collection' could be 'colecshn'. Keep the tone natural, celebratory, and personal. Do not include any special characters like asterisks (*) or emojis for decoration.`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });

            setGeneratedReview(response.text);
            setStep('review');
        } catch (e) {
            console.error(e);
            setError('Sorry, something went wrong while generating the review. Please try again.');
            setStep('keywords'); // Go back to keyword selection on error
        } finally {
            setIsGenerating(false);
        }
    };

    const handleRegenerate = () => {
        setStep('keywords');
    };

    const handleCopyAndContinue = (review: string) => {
        const newWindow = window.open('', '_blank');
        if (newWindow) {
            const pageContent = `
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Post Your Review</title>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <style>
                        body { font-family: 'Inter', sans-serif; background-color: #050505; }
                        @keyframes fadeInUp {
                            from { opacity: 0; transform: translateY(20px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
                    </style>
                    <link rel="preconnect" href="https://fonts.googleapis.com">
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
                </head>
                <body class="text-gray-300 flex items-center justify-center min-h-screen p-4">
                    <div class="bg-[#121212] border border-gray-800 rounded-2xl p-6 sm:p-8 max-w-md w-full relative text-center animate-fadeInUp">
                        <h3 class="text-xl sm:text-2xl font-bold text-white mb-4">Post Review</h3>
                        <p class="text-gray-400 mb-6 text-sm text-left">
                            ${review.replace(/`/g, '\\`')}
                        </p>
                        
                        <div class="bg-black/30 border border-gray-700 rounded-lg p-4 mb-6">
                            <div class="flex justify-center text-yellow-400 mb-4 space-x-1">
                                ${'<svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>'.repeat(5)}
                            </div>
                            <textarea class="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition resize-none" rows="3" placeholder="Share details of your own experience at this place"></textarea>
                            <button class="w-full mt-4 bg-gray-700 text-white font-medium py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                                Add photos and videos
                            </button>
                        </div>

                        <button id="continueBtn" class="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-full transition-colors">
                            Continue (5s)
                        </button>
                    </div>
                    <script>
                        let countdown = 5;
                        const continueBtn = document.getElementById('continueBtn');
                        const googleReviewUrl = "${GOOGLE_REVIEW_URL}";

                        const redirect = () => {
                            window.location.href = googleReviewUrl;
                        };

                        const intervalId = setInterval(() => {
                            countdown--;
                            if (continueBtn) {
                                continueBtn.innerText = 'Continue (' + countdown + 's)';
                            }
                            if (countdown <= 0) {
                                clearInterval(intervalId);
                                redirect();
                            }
                        }, 1000);

                        if (continueBtn) {
                            continueBtn.onclick = () => {
                                clearInterval(intervalId);
                                redirect();
                            };
                        }
                    </script>
                </body>
                </html>
            `;
            newWindow.document.write(pageContent);
            newWindow.document.close();
            onClose();
        } else {
            alert("Pop-up blocked! Please allow pop-ups for this site to be redirected.");
        }
    };

    if (!isOpen) return null;

    const renderStep = () => {
        switch (step) {
            case 'experience':
                return <ExperienceChoice onGreat={() => setStep('keywords')} onConcern={() => setStep('feedbackMethod')} />;
            case 'feedbackMethod':
                return <FeedbackMethod onPrivate={() => setStep('privateFeedback')} onPublic={() => setStep('keywords')} />;
            case 'privateFeedback':
                return <PrivateFeedbackForm onSubmit={() => setStep('submissionSuccess')} />;
            case 'submissionSuccess':
                return <SubmissionSuccess />;
            case 'keywords':
                return <KeywordSelector onGenerate={handleGenerateReview} error={error} disabled={isGenerating} />;
            case 'generating':
                return <GeneratingView />;
            case 'review':
                return <ReviewDisplay review={generatedReview} onRegenerate={handleRegenerate} onCopyAndContinue={() => handleCopyAndContinue(generatedReview)} onShowTerms={() => setShowTerms(true)} />;
            default:
                return null;
        }
    };
    
    return (
        <>
            <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
                <div 
                    className="relative bg-[#121212] text-white rounded-2xl w-full max-w-3xl text-center border border-gray-800 shadow-2xl shadow-purple-500/10 transition-all duration-500 ease-in-out transform animate-fadeInUp flex flex-col max-h-[90vh]"
                    onClick={e => e.stopPropagation()}
                >
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10">
                        <CloseIcon />
                    </button>
                    <div className="overflow-y-auto p-6 sm:p-10">
                        {renderStep()}
                    </div>
                </div>
            </div>
            {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
        </>
    );
};

export default Testimonials;
