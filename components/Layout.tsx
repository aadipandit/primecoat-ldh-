
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import AIChatbot from './AIChatbot';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-[#2C2C2C] text-white py-2 px-6 flex justify-between items-center text-xs sm:text-sm">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#D4AF37]" /> Ludhiana, PB</span>
          <span className="hidden sm:flex items-center gap-1"><Phone className="w-3 h-3 text-[#D4AF37]" /> +91 9682524865</span>
        </div>
        <div className="flex items-center gap-3">
          <Instagram className="w-4 h-4 cursor-pointer hover:text-[#D4AF37]" />
          <Facebook className="w-4 h-4 cursor-pointer hover:text-[#D4AF37]" />
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'glass-nav shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-serif font-black tracking-tighter text-[#2C2C2C]">PRIME COAT</span>
            <span className="text-[10px] tracking-[0.3em] font-bold text-[#D4AF37] -mt-1 uppercase">Luxury Decor & Paint</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                  location.pathname === link.path ? 'text-[#D4AF37]' : 'text-gray-600 hover:text-[#2C2C2C]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="bg-[#2C2C2C] text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors">
              Get Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t p-6 flex flex-col gap-6 animate-slide-down">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path}
                className="text-lg font-serif font-bold text-[#2C2C2C]"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="w-full bg-[#D4AF37] text-white py-4 rounded-xl text-center font-bold">
              FREE SITE VISIT
            </Link>
          </div>
        )}
      </nav>

      <main className="flex-1">{children}</main>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919682524865" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      <AIChatbot />

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
          <div className="col-span-2">
            <span className="text-3xl font-serif font-black tracking-tighter">PRIME COAT</span>
            <p className="mt-4 text-gray-400 max-w-sm">
              Ludhiana's premier choice for luxury interior decoration and professional painting services. 
              We transform ordinary houses into extraordinary homes.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-[#D4AF37]">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Interior Painting</li>
              <li className="hover:text-white cursor-pointer transition-colors">Exterior Texture</li>
              <li className="hover:text-white cursor-pointer transition-colors">Wooden Polishing</li>
              <li className="hover:text-white cursor-pointer transition-colors">Waterproofing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-[#D4AF37]">Location</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Serving Sarabha Nagar, BRS Nagar, Civil Lines, and all Ludhiana regions.<br/><br/>
              Phone: +91 9682524865<br/>
              Email: hello@primecoat.in
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 Prime Coat Ludhiana. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
