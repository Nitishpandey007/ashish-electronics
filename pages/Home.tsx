
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { getProductRecommendation } from '../services/geminiService';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const response = await getProductRecommendation(aiInput);
    setAiResponse(response || '');
    setIsAiLoading(false);
  };

  const categories = [
    { name: 'Televisions', icon: '📺', color: 'bg-red-100 text-red-600' },
    { name: 'Home Appliances', icon: '🏠', color: 'bg-blue-100 text-blue-600' },
    { name: 'Lighting', icon: '💡', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Gadgets', icon: '📱', color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-blue-900">
        <img 
          src="https://picsum.photos/seed/electronics-hero/1200/600" 
          alt="Electronics Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
            Reliable Electronics for Every Modern Home
          </h1>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto leading-relaxed">
            Leading Electrical and Electronics outlet in Munger, Bihar. Quality assurance, authentic products, and customer trust.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => onNavigate('products')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition transform hover:scale-105 shadow-xl"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-3 rounded-full font-bold transition transform hover:scale-105 shadow-lg"
            >
              Locate Our Store
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div 
              key={cat.name}
              className="group cursor-pointer bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all text-center"
              onClick={() => onNavigate('products')}
            >
              <div className={`w-16 h-16 ${cat.color} rounded-full flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">Quality Assurance</h4>
              <p className="text-gray-600">All our products are sourced directly from verified manufacturers with full warranty support.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">After-Sales Service</h4>
              <p className="text-gray-600">Dedicated local support in Munger for all installations and technical troubleshooting.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-2">Competitive Pricing</h4>
              <p className="text-gray-600">Premium quality doesn't have to break the bank. We offer the best market rates in Bihar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Product Assistant (Gemini Integration) */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Not sure what you need?</h3>
            <p className="text-blue-100 mb-8 text-lg">Our AI Assistant can help you choose the right electrical setup for your home.</p>
            
            <form onSubmit={handleAiConsultation} className="flex flex-col md:flex-row gap-4 mb-8">
              <input 
                type="text" 
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="e.g., I'm building a new house and need lighting advice..."
                className="flex-grow bg-white/20 backdrop-blur-md border border-white/30 rounded-xl px-6 py-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button 
                type="submit"
                disabled={isAiLoading}
                className="bg-white text-blue-800 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition shadow-lg disabled:opacity-50"
              >
                {isAiLoading ? 'Thinking...' : 'Ask AI'}
              </button>
            </form>

            {aiResponse && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 animate-fade-in">
                <p className="whitespace-pre-wrap leading-relaxed">{aiResponse}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
