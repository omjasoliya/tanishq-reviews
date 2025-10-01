import React from 'react';

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const PricingCard: React.FC<{
    plan: string;
    description: string;
    price: string;
    trialInfo: string;
    blurb: string;
    features: string[];
    discountText: string;
    isFeatured?: boolean;
}> = ({ plan, description, price, trialInfo, blurb, features, discountText, isFeatured = false }) => (
    <div className={`relative p-8 rounded-2xl flex flex-col text-left ${isFeatured ? 'bg-[#0c0c0c] border-2 border-blue-500' : 'bg-[#0a0a0a] border border-gray-800'}`}>
        {isFeatured && (
            <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                Best Deal
            </div>
        )}
        
        <h3 className="text-2xl font-bold text-white mt-4">{plan}</h3>
        <p className="text-gray-400 mt-2 text-sm min-h-[40px]">{description}</p>
        
        <div className="mt-6">
            <span className="text-5xl font-extrabold text-white">${price}</span>
            <span className="text-gray-400">/mo</span>
        </div>
        <p className="text-blue-400 text-sm mt-1 font-semibold">{trialInfo}</p>
        <p className="text-gray-500 text-sm mt-4 min-h-[64px]">{blurb}</p>

        <hr className="my-6 border-gray-800" />

        <h4 className="text-white font-semibold text-left mb-4">What’s Included:</h4>
        <ul className="space-y-3 text-left flex-grow">
            {features.map((feature, index) => (
                <li key={index} className="flex items-start text-gray-300 text-sm">
                    <CheckIcon />
                    <span>{feature}</span>
                </li>
            ))}
        </ul>

        <div className="mt-8 text-center">
             <button className={`w-full py-3 text-sm font-semibold rounded-lg transition-transform duration-300 transform hover:scale-105 ${isFeatured ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-black hover:bg-gray-200'}`}>
                Choose Plan
            </button>
            <p className="text-blue-400 text-xs mt-3 font-bold">{discountText}</p>
        </div>
    </div>
);

const plans = {
    plus: {
        plan: "Reviso Plus",
        description: "Essential AI-Powered Review Generation for Individuals & Small Businesses",
        price: "15",
        trialInfo: "+ 15 Days Free Trial",
        blurb: "Start effortlessly and see results immediately. Cancel or upgrade anytime.",
        features: [
            "NFC for seamless review collection",
            "NFC-Enabled + Custom Design for your brand",
            "Advanced Reviso AI for smart, authentic reviews",
            "Chat & Call Support for guidance",
            "Monthly Performance Reports to track progress",
            "10 Keywords / 3 Selections to highlight your best features",
            "Advanced AI & Analytics for actionable insights"
        ],
        discountText: "Limited Time Offer: 50% Off!"
    },
    enterprise: {
        plan: "Reviso Enterprise",
        description: "Advanced AI Review Solution for Growing Businesses",
        price: "60",
        trialInfo: "+ 15 Days Free Trial",
        blurb: "Scale your business with powerful AI reviews tailored for growth.",
        features: [
            "5 NFC for wider reach",
            "NFC-Enabled + Custom Design to match your brand identity",
            "Reviso AI Pro Model for next-level review automation",
            "Chat, Call + Dedicated Manager for personalized support",
            "Weekly & Monthly Advanced Analytics",
            "50 Keywords / 8 Selections to optimize your reviews",
            "10 Keywords + Auto-Selection for smarter targeting"
        ],
        discountText: "50% Discount – Grab Now!"
    },
    premium: {
        plan: "Reviso Premium",
        description: "Ultimate AI Review Platform for Enterprises & Multi-Location Businesses",
        price: "120",
        trialInfo: "+ 15 Days Free Trial",
        blurb: "Experience complete automation, unlimited scale, and real-time insights.",
        features: [
            "Unlimited NFC-Enabled Devices for maximum coverage",
            "NFC-Enabled + Custom Design for fully branded experiences",
            "Reviso AI Pro Model for premium AI-powered review creation",
            "Chat, Call + Dedicated Manager for seamless support",
            "Real-Time Advanced Analytics for instant insights",
            "Unlimited Keywords / 15 Selections to showcase your best features",
            "Unlimited Keywords + Auto-Selection for effortless optimization"
        ],
        discountText: "50% Off!"
    }
};


const Pricing: React.FC = () => {
    return (
        <section id="pricing" className="py-20 md:py-32 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">Pricing at a Glance</h2>
                <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                    Dive into our Basic Plan with a 60-day risk-free trial. Seamlessly upgrade, switch, or cancel anytime freedom at your fingertips.
                </p>
                <button className="mt-8 bg-white text-black font-semibold py-2 px-6 rounded-lg hover:bg-gray-200 transition-colors">
                    Elevate Your Plan
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
                    <PricingCard {...plans.plus} />
                    <PricingCard {...plans.enterprise} isFeatured={true} />
                    <PricingCard {...plans.premium} />
                </div>
            </div>
        </section>
    );
};

export default Pricing;