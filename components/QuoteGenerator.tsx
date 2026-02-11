
import React, { useState } from 'react';
import { Calculator, CheckCircle } from 'lucide-react';

const QuoteGenerator: React.FC = () => {
  const [sqft, setSqft] = useState<number>(0);
  const [service, setService] = useState('interior');
  const [quality, setQuality] = useState('standard');
  const [result, setResult] = useState<{ min: number; max: number } | null>(null);

  const calculate = () => {
    let rate = 18;
    if (service === 'interior') rate = quality === 'premium' ? 35 : 18;
    else if (service === 'exterior') rate = quality === 'premium' ? 30 : 15;
    else if (service === 'texture') rate = quality === 'premium' ? 150 : 60;
    else if (service === 'polish') rate = quality === 'premium' ? 220 : 90;

    const base = sqft * rate;
    setResult({ min: Math.round(base * 0.9), max: Math.round(base * 1.1) });
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-8 h-8 text-[#D4AF37]" />
        <h3 className="text-2xl font-serif font-bold text-[#2C2C2C]">Smart Quote Generator</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Service Type</label>
            <select 
              className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-[#D4AF37]"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="interior">Interior Painting</option>
              <option value="exterior">Exterior Painting</option>
              <option value="texture">Wall Textures</option>
              <option value="polish">Wooden Polish</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Finish Quality</label>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setQuality('standard')}
                className={`py-2 px-4 rounded-xl border transition-all ${quality === 'standard' ? 'bg-[#2C2C2C] text-white border-[#2C2C2C]' : 'border-gray-200 hover:border-[#D4AF37]'}`}
              >
                Standard
              </button>
              <button 
                onClick={() => setQuality('premium')}
                className={`py-2 px-4 rounded-xl border transition-all ${quality === 'premium' ? 'bg-[#D4AF37] text-white border-[#D4AF37]' : 'border-gray-200 hover:border-[#D4AF37]'}`}
              >
                Premium Luxury
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Rough Carpet Area (Sq.Ft)</label>
            <input 
              type="number" 
              placeholder="e.g. 1500"
              className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-[#D4AF37]"
              value={sqft || ''}
              onChange={(e) => setSqft(Number(e.target.value))}
            />
          </div>
          <button 
            onClick={calculate}
            className="w-full py-4 bg-[#D4AF37] text-white font-bold rounded-xl hover:bg-[#B38728] transition-colors shadow-lg shadow-[#D4AF37]/20"
          >
            Calculate Estimate
          </button>
        </div>

        <div className="flex flex-col justify-center items-center bg-[#FDFBF7] rounded-3xl p-8 border border-dashed border-[#D4AF37]/40">
          {result ? (
            <div className="text-center animate-fade-in">
              <span className="text-gray-500 uppercase tracking-widest text-xs font-bold">Estimated Range</span>
              <div className="text-4xl font-serif font-bold text-[#2C2C2C] my-2">
                ₹{result.min.toLocaleString()} - ₹{result.max.toLocaleString()}
              </div>
              <p className="text-sm text-gray-500 mb-6">Includes labor, premium materials, and taxes for basic prep.</p>
              <div className="flex flex-col gap-2">
                <button className="flex items-center justify-center gap-2 text-[#D4AF37] font-bold hover:underline">
                  <CheckCircle className="w-4 h-4" /> Book Site Visit for Exact Quote
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400">
              <Calculator className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Enter your details to get an instant budget estimate</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteGenerator;
