
import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate WhatsApp auto-reply / redirect
    setTimeout(() => {
      window.open('https://wa.me/919682524865?text=Hi Prime Coat, I just filled your website form for an inquiry.', '_blank');
    }, 2000);
  };

  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="bg-[#FDFBF7] py-24 px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-[#2C2C2C]">Let's Start Your <span className="text-[#D4AF37]">Transformation</span></h1>
          <p className="text-gray-500 max-w-xl mx-auto">Get a professional consultation and transparent pricing for your property in Ludhiana.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-12 grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-bl-full"></div>
          
          {submitted ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Request Received!</h3>
              <p className="text-gray-500 mb-8">Redirecting you to WhatsApp for instant assistance...</p>
              <button onClick={() => setSubmitted(false)} className="text-[#D4AF37] font-bold hover:underline">Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                  <input required type="text" className="w-full p-4 bg-gray-50 rounded-2xl border border-transparent focus:border-[#D4AF37] focus:bg-white transition-all outline-none" placeholder="Amit Singh" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Phone Number</label>
                  <input required type="tel" className="w-full p-4 bg-gray-50 rounded-2xl border border-transparent focus:border-[#D4AF37] focus:bg-white transition-all outline-none" placeholder="+91 98XXX XXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Service Required</label>
                <select className="w-full p-4 bg-gray-50 rounded-2xl border border-transparent focus:border-[#D4AF37] focus:bg-white transition-all outline-none">
                  <option>Interior Painting</option>
                  <option>Exterior Texture</option>
                  <option>Wooden Polish</option>
                  <option>Waterproofing</option>
                  <option>Modular Kitchen</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Message (Optional)</label>
                <textarea className="w-full p-4 bg-gray-50 rounded-2xl border border-transparent focus:border-[#D4AF37] focus:bg-white transition-all outline-none h-32" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-[#2C2C2C] text-white rounded-2xl font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-3 group shadow-xl shadow-[#2C2C2C]/10">
                Book Free Site Visit <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          )}
        </div>

        {/* Info & Map */}
        <div className="space-y-12">
          <div className="bg-[#2C2C2C] p-12 rounded-[3rem] text-white space-y-8">
            <h3 className="text-3xl font-serif font-bold">Connect with us</h3>
            <div className="space-y-6">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Call / WhatsApp</p>
                  <p className="text-xl font-bold">+91 9682524865</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Email</p>
                  <p className="text-xl font-bold">hello@primecoat.in</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold mb-1">Location</p>
                  <p className="text-lg">Ludhiana, Punjab. Serving Pan-Ludhiana areas.</p>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/10">
              <a href="https://wa.me/919682524865" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-[#25D366] font-bold text-lg hover:underline">
                <MessageCircle /> Instant Response on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[300px] border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109482.36054707255!2d75.75344317130635!3d30.900466548766157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a7d%3A0x681102348ec60610!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
