import React, { useState } from 'react';

// Social Icons
const TwitterIcon: React.FC = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
    </svg>
);

const LinkedInIcon: React.FC = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
);

const MailIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const Footer: React.FC = () => {
    const [companyName, setCompanyName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const recipient = 'revisoteam@gmail.com';
        const subject = `${companyName} - I want to purchase`;
        const body = `Hello Reviso Team\n\n${message}\n\nThanks`;

        const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.open(mailtoLink);
    };

    return (
        <footer id="contact" className="py-20 px-4 bg-[#050505] border-t border-gray-800">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1">
                         <div className="flex items-center text-2xl font-bold text-white tracking-wider mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 mr-3" viewBox="0 0 24 24">
                                <g fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M8 4H4v4" />
                                    <path d="M4 16v4h4" />
                                    <path d="M16 20h4v-4" />
                                    <path d="M20 8V4h-4" />
                                </g>
                                <g fill="white">
                                    <path d="M9 7h6v1.2H9z M9 9.2h2v1.2H9z M13 9.2h2v1.2h-2z M9 11.4h6v1.2H9z M9 13.6h2v1.2H9z M11.5 13.6h2v1.2h-2z M9 15.8h2v1.2H9z M13.5 15.8h2v1.2h-2z" />
                                </g>
                            </svg>
                            <span>Reviso</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            AI-powered customer feedback analysis to help you build better products.
                        </p>
                        <div className="mt-4 flex items-center text-gray-400">
                           <MailIcon />
                            <a href="mailto:revisoteam@gmail.com" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                                revisoteam@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-1 lg:col-span-2">
                         <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input 
                                    type="text" 
                                    placeholder="Company Name" 
                                    required
                                    aria-label="Company Name"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                />
                                <input 
                                    type="email" 
                                    placeholder="Email" 
                                    required
                                    aria-label="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                                />
                            </div>
                            <textarea 
                                placeholder="Message" 
                                required
                                aria-label="Message"
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                            ></textarea>
                            <div className="text-center">
                                <button 
                                    type="submit"
                                    className="inline-flex items-center justify-center text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 bg-cyan-500/20 hover:bg-cyan-500/30 backdrop-blur-md border border-cyan-400/30 shadow-lg transform hover:scale-105 shadow-cyan-500/20"
                                >
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <hr className="my-8 border-gray-800" />

                <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
                    <p className="text-gray-500 mb-4 sm:mb-0">&copy; 2025 Reviso, Inc. All rights reserved.</p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><TwitterIcon /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><LinkedInIcon /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;