import React from 'react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home"
      className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://picsum.photos/seed/gardening/1600/900')" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 px-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase text-white tracking-wider">
          Uw Droomtuin, Onze <span className="text-yellow-400">Passie & Expertise</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
          Van concept tot realisatie, wij brengen uw visie tot leven. Ontdek de perfecte balans tussen natuur en design met Tuinen van Geluk.
        </p>
        <a 
          href="#services"
          onClick={handleScroll}
          className="mt-8 inline-block bg-yellow-400 text-black font-bold uppercase tracking-wider py-4 px-10 rounded-lg text-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 shadow-lg shadow-yellow-500/30"
        >
          Ontdek Onze Diensten
        </a>
      </div>
    </section>
  );
};

export default Hero;