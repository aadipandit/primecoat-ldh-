
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Shield, Award, Users, Star } from 'lucide-react';
import ComparisonSlider from '../components/ComparisonSlider';
import QuoteGenerator from '../components/QuoteGenerator';
import { SERVICES, PROJECTS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C2C2C]/90 via-[#2C2C2C]/50 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 z-10 text-white">
          <span className="inline-block bg-[#D4AF37] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
            #1 Rated in Ludhiana
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-8 animate-fade-in-up delay-100">
            Transforming Spaces with <br/>
            <span className="italic text-[#D4AF37]">Style & Perfection</span>
          </h1>
          <p className="max-w-xl text-lg text-gray-200 mb-10 leading-relaxed animate-fade-in-up delay-200">
            From royal wall textures to premium Italian finishes, we bring luxury to your Ludhiana doorstep. Professional painters you can trust.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
            <Link to="/contact" className="bg-[#D4AF37] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-[#2C2C2C] transition-all shadow-xl">
              Get Free Quote
            </Link>
            <button className="border-2 border-white/50 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 backdrop-blur-md transition-all">
              View Our Work
            </button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#2C2C2C] mb-4">Craftsmanship Redefined</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto">Providing comprehensive interior and exterior solutions tailored for the luxury homes of Punjab.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => (
            <div key={s.id} className="group bg-white p-2 rounded-3xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform">
              <div className="aspect-square overflow-hidden rounded-2xl mb-6 relative">
                <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
              </div>
              <div className="px-4 pb-6">
                <h3 className="text-xl font-serif font-bold mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{s.description}</p>
                <div className="space-y-2 mb-6">
                  {s.benefits.slice(0, 2).map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3 h-3 text-[#D4AF37]" /> {b}
                    </div>
                  ))}
                </div>
                <Link to="/services" className="text-[#D4AF37] font-bold text-sm uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before/After Showcase */}
      <section className="bg-[#2C2C2C] py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">The Magic Transformation</h2>
              <p className="text-gray-400">Swipe to see how we turn dull walls into luxury focal points.</p>
            </div>
            <Link to="/gallery" className="bg-[#D4AF37] text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
              View Full Gallery
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {PROJECTS.map(proj => (
              <div key={proj.id} className="space-y-4">
                <ComparisonSlider before={proj.imageBefore} after={proj.imageAfter} />
                <h3 className="text-2xl font-serif font-bold">{proj.title}</h3>
                <p className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs">{proj.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="max-w-4xl mx-auto px-6">
        <QuoteGenerator />
      </section>

      {/* Testimonials */}
      <section className="bg-[#FDFBF7] py-24 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Voice of Trust</h2>
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex gap-6 italic">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div>
                  <p className="text-gray-600 mb-6 leading-relaxed">"{t.content}"</p>
                  <h4 className="font-bold text-[#2C2C2C] not-italic">{t.name}</h4>
                  <span className="text-xs text-gray-400 uppercase tracking-widest font-bold not-italic">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div className="text-center">
          <div className="w-20 h-20 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-[#D4AF37]/20">
            <Shield className="w-10 h-10 text-[#D4AF37]" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-4">Quality Guarantee</h3>
          <p className="text-sm text-gray-500">We use only premium brands like Asian Paints Royale, Berger Silk, and Italian PU finishes.</p>
        </div>
        <div className="text-center">
          <div className="w-20 h-20 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-[#D4AF37]/20">
            <Award className="w-10 h-10 text-[#D4AF37]" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-4">Certified Craftsmen</h3>
          <p className="text-sm text-gray-500">Our team consists of trained artisans specialized in textures, wooden polish, and modular finishing.</p>
        </div>
        <div className="text-center">
          <div className="w-20 h-20 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-[#D4AF37]/20">
            <Users className="w-10 h-10 text-[#D4AF37]" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-4">Timely Delivery</h3>
          <p className="text-sm text-gray-500">We respect your time. Committed completion dates for all our Ludhiana projects.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
