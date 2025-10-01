import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Pricing from './components/Pricing';
import Benefits from './components/Benefits';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="bg-[#050505] text-gray-300 antialiased">
      <Header onTryForFreeClick={handleOpenModal} />
      <main>
        <Hero onTryForFreeClick={handleOpenModal} />
        <Benefits />
        <HowItWorks />
        <Pricing />
      </main>
      <Footer />
      <Testimonials isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default App;