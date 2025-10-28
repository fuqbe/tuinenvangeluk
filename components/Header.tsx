
import React from 'react';

const LawnmowerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.783 13.473l-1.331-2.406a1.2 1.2 0 00-1.039-.611H13.6V9.6h1.6a1.2 1.2 0 000-2.4H4.8a1.2 1.2 0 000 2.4h1.6v1.2H4.8a2.4 2.4 0 00-2.4 2.4v.8a2.4 2.4 0 002.4 2.4h.4a2.802 2.802 0 105.195 0h6.01a2.802 2.802 0 105.194 0h.184a1.2 1.2 0 001.2-1.2v-1.156a1.2 1.2 0 00-.704-1.071zM7.6 18a.4.4 0 110-.8.4.4 0 010 .8zm10.8 0a.4.4 0 110-.8.4.4 0 010 .8z"/>
    </svg>
);

interface HeaderProps {
    navigateTo: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ navigateTo }) => {
  return (
    <header className="bg-black/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-yellow-500/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          onClick={() => navigateTo('home')} 
          className="flex items-center space-x-3 cursor-pointer group"
          aria-label="Terug naar hoofdpagina"
          role="button"
        >
            <LawnmowerIcon className="h-8 w-8 text-yellow-400 group-hover:animate-pulse" />
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white uppercase group-hover:text-yellow-300 transition-colors">Tuinen van Geluk</span>
        </div>
        <a 
          href="tel:+32465882601"
          className="hidden md:inline-flex items-center bg-yellow-400 text-black font-bold py-2 px-6 rounded-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105"
        >
          Bel ons: +32 465 88 26 01
        </a>
         <a 
          href="tel:+32465882601" 
          className="md:hidden inline-flex items-center bg-yellow-400 text-black font-bold p-3 rounded-full hover:bg-yellow-300 transition-colors duration-300"
          aria-label="Bel ons"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
        </a>
      </div>
    </header>
  );
};

export default Header;
