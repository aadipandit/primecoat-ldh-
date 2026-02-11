
import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-[#2C2C2C] text-white py-24 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Expert Solutions</h1>
        <p className="text-gray-400 max-w-2xl mx-auto uppercase tracking-[0.3em] text-xs font-bold">Comprehensive interior and exterior services for your luxury space</p>
      </section>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 space-y-12">
        {SERVICES.map((s, idx) => (
          <div 
            key={s.id} 
            className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all group`}
          >
            <div className="md:w-1/2 relative overflow-hidden h-[400px]">
              <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <span className="bg-[#D4AF37] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">{s.category}</span>
              </div>
            </div>
            
            <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{s.title}</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg italic">
                {s.description}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {s.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#D4AF37]" /> {b}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t pt-8">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Starts From</span>
                  <div className="text-2xl font-serif font-bold text-[#2C2C2C]">{s.priceRange}</div>
                </div>
                <Link to="/contact" className="bg-[#2C2C2C] text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#D4AF37] transition-all">
                  Book Visit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Specialized Services Addon */}
      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="bg-[#D4AF37] rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="relative z-10 flex-1">
            <h2 className="text-4xl font-serif font-bold mb-6">Need something bespoke?</h2>
            <p className="text-white/80 mb-10 text-lg">We offer premium modular kitchen finishing, designer wallpaper installation, and advanced waterproofing solutions with up to 10 years of warranty.</p>
            <div className="flex gap-4">
              <Link to="/contact" className="bg-white text-[#D4AF37] px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                Consult with Designer
              </Link>
            </div>
          </div>
          <div className="flex-1 hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" 
              alt="Kitchen Finishing" 
              className="rounded-3xl shadow-2xl rotate-3"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
