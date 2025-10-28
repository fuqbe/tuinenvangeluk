
import React from 'react';

const LawnmowerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.783 13.473l-1.331-2.406a1.2 1.2 0 00-1.039-.611H13.6V9.6h1.6a1.2 1.2 0 000-2.4H4.8a1.2 1.2 0 000 2.4h1.6v1.2H4.8a2.4 2.4 0 00-2.4 2.4v.8a2.4 2.4 0 002.4 2.4h.4a2.802 2.802 0 105.195 0h6.01a2.802 2.802 0 105.194 0h.184a1.2 1.2 0 001.2-1.2v-1.156a1.2 1.2 0 00-.704-1.071zM7.6 18a.4.4 0 110-.8.4.4 0 010 .8zm10.8 0a.4.4 0 110-.8.4.4 0 010 .8z"/>
    </svg>
);


const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-6 py-8 text-center text-gray-400">
        <div className="flex justify-center items-center space-x-3 mb-4">
            <LawnmowerIcon className="h-6 w-6 text-yellow-400" />
            <span className="text-lg font-bold text-white uppercase">Tuinen van Geluk Company</span>
        </div>
        <p>&copy; {currentYear} Tuinen van Geluk Company. Alle rechten voorbehouden.</p>
      </div>
    </footer>
  );
};

export default Footer;
