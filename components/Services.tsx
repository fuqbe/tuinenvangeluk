
import React from 'react';

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

interface Service {
  id: string;
  name: string;
  description: string;
}

interface ServicesProps {
    services: Service[];
    navigateTo: (page: string) => void;
}

const ServiceCard: React.FC<{ service: Service; onClick: () => void }> = ({ service, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
      role="button"
      tabIndex={0}
      onKeyPress={(e) => (e.key === 'Enter' || e.key === ' ') && onClick()}
    >
      <div className="flex items-center space-x-4">
        <CheckIcon className="h-8 w-8 text-yellow-400 flex-shrink-0" />
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">{service.name}</h3>
          <p className="text-gray-400 mt-1">{service.description}</p>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC<ServicesProps> = ({ services, navigateTo }) => {
  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold uppercase text-white">Onze <span className="text-yellow-400">Diensten</span></h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} onClick={() => navigateTo(service.id)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
