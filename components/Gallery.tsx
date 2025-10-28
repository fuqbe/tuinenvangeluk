
import React from 'react';

const galleryImages = [
  'https://picsum.photos/seed/garden1/600/400',
  'https://picsum.photos/seed/patio2/600/400',
  'https://picsum.photos/seed/fence3/600/400',
  'https://picsum.photos/seed/design4/600/400',
  'https://picsum.photos/seed/lawn5/600/400',
  'https://picsum.photos/seed/stones6/600/400',
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold uppercase text-white">Onze <span className="text-yellow-400">Projecten</span></h2>
          <p className="text-gray-400 mt-2">Een greep uit ons recente werk.</p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg">
              <img src={src} alt={`Project ${index + 1}`} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
