
import React, { useState } from 'react';

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const MailIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);


const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // In a real app, you would send this data to a server.
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold uppercase text-white">Klaar voor de <span className="text-yellow-400">Volgende Stap?</span></h2>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Laat uw gegevens achter voor een vrijblijvend gesprek of een offerte op maat. We reageren doorgaans binnen 24 uur.</p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Directe Informatie</h3>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-yellow-400/10 rounded-full">
                <PhoneIcon className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <p className="font-semibold">Telefoon</p>
                <a href="tel:+32465882601" className="text-gray-300 hover:text-yellow-400 transition-colors">+32 465 88 26 01</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-yellow-400/10 rounded-full">
                <MailIcon className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:info@tuinenvangeluk.be" className="text-gray-300 hover:text-yellow-400 transition-colors">info@tuinenvangeluk.be</a>
              </div>
            </div>
            <p className="text-gray-400 pt-4">Neem gerust direct contact op of vul het formulier in. We staan klaar om uw vragen te beantwoorden.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Naam</label>
              <input id="name" type="text" name="name" placeholder="Uw Naam" value={formData.name} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors" />
            </div>
            <div>
               <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" type="email" name="email" placeholder="Uw Email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Bericht</label>
              <textarea id="message" name="message" placeholder="Vertel ons over uw project..." value={formData.message} onChange={handleChange} required rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-colors"></textarea>
            </div>
            <button type="submit" className="w-full bg-yellow-400 text-black font-bold uppercase py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105">
              Verstuur Bericht
            </button>
            {submitted && <p className="text-center text-green-400 mt-4">Bedankt! Uw bericht is succesvol verzonden.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
