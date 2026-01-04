
import React, { useState } from 'react';
import { CartItem } from '../types';

interface EnquiryPageProps {
  cart: CartItem[];
  clearCart: () => void;
}

const EnquiryPage: React.FC<EnquiryPageProps> = ({ cart, clearCart }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-4xl font-black mb-4 text-gray-900">Enquiry Sent!</h2>
        <p className="text-gray-500 mb-10 text-xl leading-relaxed">
          We've received your request for {cart.length || "products"}. <br/>
          Ashish will call you personally on your number shortly.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
        >
          Explore More Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row gap-16">
      <div className="lg:w-1/2 space-y-10">
        <div>
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Bulk Quote & Availability</span>
          <h1 className="text-5xl font-black text-gray-900 mb-6 leading-tight">Complete Your Request</h1>
          <p className="text-gray-500 text-lg">We offer special discounts for bundle purchases and complete home electrical installations in Munger.</p>
        </div>

        {cart.length > 0 && (
          <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-xl shadow-slate-200/50">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Inquiry Summary</h3>
            <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="bg-blue-50 text-blue-600 text-xs font-black px-2 py-1 rounded-md">{item.quantity}x</span>
                    <span className="text-gray-700 font-medium truncate max-w-[200px]">{item.name}</span>
                  </div>
                  <span className="text-gray-400 font-bold text-sm">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-4 border-t-2 border-dashed">
              <span className="font-bold text-gray-500">Approx. Estimate:</span>
              <span className="text-2xl font-black text-blue-600">₹{cart.reduce((a,b) => a + (b.price * b.quantity), 0).toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      <div className="lg:w-1/2">
        <div className="bg-white rounded-[40px] p-10 md:p-12 shadow-2xl border border-gray-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 -mr-16 -mt-16 rounded-full opacity-50" />
          
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Full Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium"
                placeholder="Enter your name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium"
                  placeholder="name@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium"
                  placeholder="+91"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Additional Notes</label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-2 border-transparent focus:border-blue-600 focus:bg-white outline-none transition-all font-medium resize-none"
                placeholder="Any specific models or installation requirements?"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-black py-5 rounded-[24px] hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 transform hover:-translate-y-1 active:scale-95"
            >
              Get My Final Quote
            </button>
            <p className="text-center text-gray-400 text-xs font-medium">Safe and Secure Data Handling &bull; Munger local warranty assured</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnquiryPage;
