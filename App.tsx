
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';

// Placeholder components for pages that would be fully fleshed out
const About = () => (
  <div className="py-24 max-w-7xl mx-auto px-6">
    <h1 className="text-5xl font-serif font-bold mb-8">Our Story</h1>
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6 text-gray-600 text-lg">
        <p>Prime Coat was born out of a desire to bring a new standard of luxury and professionalism to the painting industry in Ludhiana. With over 10 years of experience, we have transformed hundreds of spaces.</p>
        <p>Our philosophy is simple: Treat every wall as a canvas. Our craftsmen are not just painters; they are artisans who understand the nuances of light, shadow, and texture.</p>
        <div className="grid grid-cols-2 gap-8 pt-8">
          <div>
            <div className="text-4xl font-serif font-bold text-[#D4AF37]">500+</div>
            <div className="text-xs uppercase font-bold tracking-widest">Projects Done</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-[#D4AF37]">100%</div>
            <div className="text-xs uppercase font-bold tracking-widest">Satisfaction</div>
          </div>
        </div>
      </div>
      <div className="rounded-[3rem] overflow-hidden shadow-2xl">
        <img src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=800" alt="Team" className="w-full h-full object-cover" />
      </div>
    </div>
  </div>
);

const Gallery = () => (
  <div className="py-24 max-w-7xl mx-auto px-6">
    <h1 className="text-5xl font-serif font-bold mb-12 text-center">Inspiration Gallery</h1>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="group rounded-3xl overflow-hidden shadow-xl aspect-square relative">
          <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=600`} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-bold uppercase tracking-widest border-2 border-white px-6 py-2">View Project</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
