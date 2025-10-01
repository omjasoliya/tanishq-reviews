import React, { useState, useEffect } from 'react';

const Logo: React.FC = () => (
    <div className="flex items-center text-2xl font-bold text-white tracking-wider">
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
);

const NavLink: React.FC<{ href: string; children: React.ReactNode; active?: boolean; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void; }> = ({ href, children, active = false, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className={`block md:inline-block px-4 py-2 text-sm font-medium relative transition-colors duration-300 ${
      active ? 'text-white' : 'text-gray-400 hover:text-white'
    }`}
  >
    {children}
    {active && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-blue-500 w-1/2 rounded-full hidden md:block"></div>}
  </a>
);

const Header: React.FC<{ onTryForFreeClick: () => void; }> = ({ onTryForFreeClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#benefits', label: 'Perks' },
    { href: '#how-it-works', label: 'Our Flow' },
    { href: '#pricing', label: 'Plans & Value' },
  ];
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href) as HTMLElement;
    if (targetElement) {
      const headerOffset = 90; 
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setIsMenuOpen(false);
    }
  };

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    handleScrollTo(e, href);
  };

  const handleTryForFree = () => {
    setIsMenuOpen(false);
    onTryForFreeClick();
  }

  return (
    <header className={`fixed top-0 left-0 z-40 w-full transition-all duration-300`}>
      <div className={`relative w-[95%] max-w-6xl mx-auto mt-4`}>
        <div className={`flex justify-between items-center transition-all duration-300 rounded-full p-2 bg-black/50 backdrop-blur-lg border border-gray-800`}>
            <a href="#home" onClick={(e) => handleScrollTo(e, '#home')}><Logo /></a>
            
            <nav className="hidden md:flex items-center">
                {navLinks.map(link => (
                    <NavLink 
                      key={link.href} 
                      href={link.href} 
                      active={activeSection === link.href.substring(1)} 
                      onClick={(e) => handleNavLinkClick(e, link.href)}
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>

            <div className="flex items-center">
                <button
                    onClick={handleTryForFree}
                    className="hidden md:block text-black bg-white hover:bg-gray-200 transition-colors duration-300 font-medium rounded-full text-sm px-5 py-2.5 text-center whitespace-nowrap"
                >
                    Claim Free Trial
                </button>
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)} 
                    className="md:hidden text-white p-2 z-20"
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                     {isMenuOpen ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                     ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                     )}
                </button>
            </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full mt-2 transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
          <div className="bg-black/70 backdrop-blur-lg border border-gray-800 rounded-2xl p-4">
            <nav className="flex flex-col items-center space-y-2">
                {navLinks.map(link => (
                    <NavLink 
                      key={link.href} 
                      href={link.href} 
                      active={activeSection === link.href.substring(1)} 
                      onClick={(e) => handleNavLinkClick(e, link.href)}
                    >
                        {link.label}
                    </NavLink>
                ))}
                 <button
                    onClick={handleTryForFree}
                    className="w-full mt-2 text-black bg-white hover:bg-gray-200 transition-colors duration-300 font-medium rounded-full text-sm px-5 py-2.5 text-center whitespace-nowrap"
                >
                    Claim Free Trial
                </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;