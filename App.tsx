
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

// --- Data & Types ---
interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string[];
}

const servicesData: Service[] = [
  {
    id: 'tuinonderhoud',
    name: 'Tuinonderhoud',
    description: 'Periodiek en eenmalig onderhoud om uw tuin het hele jaar door in topconditie te houden.',
    longDescription: [
      'Een prachtige tuin vraagt om aandacht en expertise. Met onze professionele onderhoudsdiensten zorgen wij ervoor dat uw tuin er het hele jaar door verzorgd en levendig uitziet, zodat u zorgeloos kunt genieten.',
      'Onze diensten omvatten seizoensgebonden snoeiwerk, gazonverzorging (maaien, verticuteren, bemesten), onkruidbestrijding, en het algemeen netjes houden van uw buitenruimte. Wij werken met een vast schema of op afroep, volledig afgestemd op uw wensen en de behoeften van uw tuin.',
      'Kies voor Tuinen van Geluk en ervaar het gemak van een perfect onderhouden tuin, zonder dat u er zelf omkijken naar heeft. Wij gebruiken professioneel gereedschap en duurzame methoden om de gezondheid en schoonheid van uw planten en gazon te garanderen.'
    ],
  },
  {
    id: 'tuinontwerp',
    name: 'Tuinontwerp',
    description: 'Creatieve en functionele ontwerpen die perfect aansluiten bij uw wensen en de omgeving.',
    longDescription: [
      'Uw tuin is een verlengstuk van uw woning, een persoonlijk paradijs. Ons ontwerpproces begint met uw visie. We luisteren aandachtig naar uw wensen, ideeën en de gewenste sfeer.',
      'Vervolgens creëren onze ontwerpers een uniek en functioneel plan dat rekening houdt met de ligging, bodemsoort en uw levensstijl. We combineren beplanting, bestrating, waterpartijen en verlichting tot een harmonieus geheel. U ontvangt een gedetailleerd 3D-ontwerp, zodat u een realistische impressie krijgt van het eindresultaat.',
      'Samen transformeren we uw buitenruimte tot een droomtuin die niet alleen prachtig is, maar ook praktisch en duurzaam. Een plek waar u jarenlang van zult genieten.'
    ],
  },
  {
    id: 'buitenruimtes-schutting',
    name: 'Buitenruimtes & Schutting',
    description: "Aanleg van terrassen, pergola's en professionele plaatsing van alle soorten schuttingen.",
    longDescription: [
      'Creëer meer leefruimte en privacy met onze vakkundige oplossingen voor buitenruimtes. Wij zijn gespecialiseerd in het plaatsen van schuttingen, het aanleggen van terrassen en het bouwen van pergola’s die uw tuin transformeren.',
      'Een goede schutting biedt niet alleen privacy en veiligheid, maar bepaalt ook de sfeer van uw tuin. Wij adviseren u over de beste materialen (hout, composiet, beton) en stijlen die passen bij uw woning. Onze installatie is altijd stevig en duurzaam.',
      'Daarnaast realiseren we sfeervolle terrassen en pergola’s die uitnodigen tot ontspanning. Wij zorgen voor een perfecte afwerking en gebruiken hoogwaardige materialen die bestand zijn tegen alle weersomstandigheden, zodat u een waardevolle en functionele buitenkamer creëert.'
    ],
  },
  {
    id: 'bestrating-sierstenen',
    name: 'Bestrating & Sierstenen',
    description: 'Vakkundige aanleg van opritten, paden en terrassen met hoogwaardige materialen.',
    longDescription: [
      'Sierbestrating is de basis voor een verzorgde en stijlvolle tuin. Het bepaalt de structuur en de uitstraling van uw oprit, terras of tuinpaden. Wij bieden vakmanschap in het aanleggen van alle soorten bestrating, van moderne grote tegels tot klassieke klinkers.',
      'Ons team zorgt voor een solide en stabiele ondergrond, wat essentieel is om verzakkingen te voorkomen en een lange levensduur te garanderen. We adviseren u graag over de verschillende materialen, kleuren en legpatronen die de uitstraling van uw woning versterken.',
      'Met oog voor detail en precisie leggen wij bestrating die niet alleen functioneel en duurzaam is, maar ook de esthetische waarde van uw eigendom aanzienlijk verhoogt.'
    ],
  },
];

// --- Components ---

const BackIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const ServicePage: React.FC<{ service: Service; navigateTo: (page: string) => void }> = ({ service, navigateTo }) => {
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateTo('home');
    setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 50); // Small delay to ensure the DOM is updated
  };
    
  return (
    <div className="animate-fade-in">
      <section className="bg-black py-10 md:py-20">
        <div className="container mx-auto px-6">
          <button onClick={() => navigateTo('home')} className="inline-flex items-center space-x-2 text-yellow-400 hover:text-yellow-300 transition-colors mb-8 group">
            <BackIcon className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            <span>Terug naar overzicht</span>
          </button>
          <h1 className="text-4xl md:text-6xl font-black uppercase text-white tracking-wider mb-4">
            {service.name}
          </h1>
          <div className="w-24 h-1 bg-yellow-400 mb-8"></div>
          
          <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-4">
            {service.longDescription.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Klaar om uw tuin te transformeren?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">Neem contact op voor een vrijblijvend gesprek en ontdek wat wij voor u kunnen betekenen.</p>
            <a 
                href="#contact" 
                onClick={handleCtaClick}
                className="inline-block bg-yellow-400 text-black font-bold uppercase tracking-wider py-4 px-10 rounded-lg text-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 shadow-lg shadow-yellow-500/30"
            >
                Vraag een vrijblijvende offerte aan
            </a>
        </div>
      </section>
    </div>
  );
};


const App: React.FC = () => {
  const [activePage, setActivePage] = useState('home');

  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  const currentService = servicesData.find(s => s.id === activePage);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Header navigateTo={handleNavigate} />
      <main>
        {activePage === 'home' ? (
          <div className="animate-fade-in">
            <Hero />
            <Services services={servicesData} navigateTo={handleNavigate} />
            <Gallery />
            <Contact />
          </div>
        ) : currentService ? (
          <ServicePage service={currentService} navigateTo={handleNavigate} />
        ) : (
          // Fallback for unknown page
          <div className="text-center py-20">
            <h1 className="text-4xl">Pagina niet gevonden</h1>
            <button onClick={() => handleNavigate('home')} className="mt-8 text-yellow-400">Terug naar home</button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
