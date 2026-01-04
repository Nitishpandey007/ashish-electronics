
import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// --- SIMULATED MONGODB & NODE.JS BACKEND LAYER ---
const db = {
  products: [
    { id: "1", name: "Ultra HD Smart TV 55\"", category: "Television", price: 45999, description: "4K resolution with HDR10+ support.", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800", specs: { Panel: "IPS", Refresh: "60Hz" } },
    { id: "2", name: "Inverter Refrigerator", category: "Appliance", price: 32500, description: "Convertible freezer with energy saving motor.", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800", specs: { Capacity: "300L", Rating: "5 Star" } },
    { id: "3", name: "Smart RGB Strip Light", category: "Lighting", price: 1200, description: "Wi-Fi enabled ambient lighting.", image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?q=80&w=800", specs: { Length: "5m", Colors: "16M" } },
    { id: "4", name: "Turbo Ceiling Fan", category: "Electrical", price: 3800, description: "High speed aerodynamic blades.", image: "https://images.unsplash.com/photo-1554181466-2679634e9411?q=80&w=800", specs: { RPM: "400", Sweep: "1200mm" } },
    { id: "5", name: "Home Theater 2.1", category: "Gadget", price: 7500, description: "Crystal clear sound with heavy bass.", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=800", specs: { Power: "80W", Input: "Bluetooth/Aux" } },
    { id: "6", name: "Front Load Washer", category: "Appliance", price: 29900, description: "Steam wash technology for deep cleaning.", image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800", specs: { Load: "7kg", Speed: "1200 RPM" } }
  ],
  saveEnquiry: async (enquiryData: any) => {
    // Simulate a PHP/Node.js post request
    return new Promise((resolve) => {
      setTimeout(() => {
        const enquiries = JSON.parse(localStorage.getItem('enquiries') || '[]');
        enquiries.push({ ...enquiryData, id: Date.now(), timestamp: new Date() });
        localStorage.setItem('enquiries', JSON.stringify(enquiries));
        resolve({ success: true, message: "Enquiry stored in simulated DB" });
      }, 800);
    });
  }
};

// --- COMPONENTS ---

// Fixed Navbar props typing to avoid inference issues in TSX
const Navbar: React.FC<{ cartCount: number; onNavigate: (page: string) => void; onOpenCart: () => void; currentPage: string }> = ({ cartCount, onNavigate, onOpenCart, currentPage }) => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-20 flex items-center">
    <div className="max-w-7xl mx-auto px-4 w-full flex justify-between items-center">
      <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
        <div className="bg-blue-600 p-2 rounded-xl mr-3 shadow-lg group-hover:rotate-12 transition-transform">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tighter uppercase">Ashish <span className="text-blue-600">Electrics</span></span>
      </div>
      
      <div className="hidden md:flex items-center space-x-8">
        {['home', 'products', 'about', 'contact'].map(page => (
          <button 
            key={page} 
            onClick={() => onNavigate(page)}
            className={`text-sm font-bold capitalize ${currentPage === page ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
          >
            {page}
          </button>
        ))}
        <button onClick={onOpenCart} className="relative p-2 bg-slate-100 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{cartCount}</span>}
        </button>
        <button onClick={() => onNavigate('enquiry')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-xl shadow-blue-100 hover:bg-blue-700">Request Quote</button>
      </div>
    </div>
  </nav>
);

// Fixed Home props typing
const Home: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;
    setLoading(true);
    try {
      // Initialize Gemini AI client right before use
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an expert electrical consultant for Ashish Electronics in Munger, Bihar. Give brief advice on: ${aiInput}`
      });
      // Correctly access the .text property of GenerateContentResponse
      setAiResponse(response.text || "No response received.");
    } catch (err) {
      setAiResponse("I'm connecting my wires! Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      <section className="relative h-[600px] flex items-center px-4 overflow-hidden bg-slate-900">
        <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="Background" />
        <div className="relative max-w-7xl mx-auto w-full z-10 text-white">
          <span className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4 block">Trusted in Munger since 2012</span>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight max-w-3xl">Smart Solutions for <span className="text-blue-500">Modern Living.</span></h1>
          <p className="text-xl text-slate-300 max-w-xl mb-10 leading-relaxed">High-standard electrical goods and cutting-edge electronics. We bring technology to your doorstep in Bihar.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => onNavigate('products')} className="bg-blue-600 px-8 py-4 rounded-2xl font-black text-lg shadow-2xl shadow-blue-500/20 hover:scale-105 transition-transform">View Catalog</button>
            <button onClick={() => onNavigate('contact')} className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all">Locate Store</button>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-br from-blue-700 to-indigo-900 rounded-[40px] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <h2 className="text-3xl font-black mb-4">Smart Consultation</h2>
          <p className="text-blue-100 mb-8">Ask our AI for advice on wiring, energy saving, or choosing the right appliance.</p>
          <form onSubmit={askAi} className="flex gap-4">
            <input 
              value={aiInput}
              onChange={e => setAiInput(e.target.value)}
              className="flex-grow bg-white/10 border border-white/20 rounded-2xl px-6 py-4 outline-none focus:bg-white/20 transition-all placeholder:text-blue-200"
              placeholder="Ex: How to choose an inverter for a 3BHK flat?"
            />
            <button disabled={loading} className="bg-white text-blue-900 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-colors">
              {loading ? "..." : "Ask"}
            </button>
          </form>
          {aiResponse && (
            <div className="mt-8 p-6 bg-white/10 rounded-2xl border border-white/10 animate-fade-in leading-relaxed text-sm">
              {aiResponse}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// Fixed ProductCard props typing to resolve "Property 'key' does not exist" error in TSX
const ProductCard: React.FC<{ product: any; onAddToCart: (product: any) => void }> = ({ product, onAddToCart }) => (
  <div className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
    <div className="relative aspect-[4/3] overflow-hidden">
      <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">{product.category}</span>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-900 mb-2">{product.name}</h3>
      <p className="text-slate-500 text-sm mb-6 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <span className="text-2xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
        <button onClick={() => onAddToCart(product)} className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
        </button>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  const onAddToCart = (product: any) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleEnquiry = async (e: any) => {
    e.preventDefault();
    const data = { name: e.target.name.value, email: e.target.email.value, items: cart };
    await db.saveEnquiry(data);
    setEnquirySuccess(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col font-['Plus_Jakarta_Sans'] bg-slate-50">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        cartCount={cart.reduce((a, c) => a + c.qty, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
      />

      <main className="flex-grow">
        {currentPage === 'home' && <Home onNavigate={setCurrentPage} />}
        
        {currentPage === 'products' && (
          <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
            <h1 className="text-5xl font-black mb-12">Our Selection</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {db.products.map(p => <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />)}
            </div>
          </div>
        )}

        {currentPage === 'enquiry' && (
          <div className="max-w-4xl mx-auto px-4 py-20">
            {enquirySuccess ? (
              <div className="text-center bg-white p-12 rounded-[40px] shadow-xl">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                   <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="text-4xl font-black mb-4">Request Received!</h2>
                <p className="text-slate-500 mb-8">Ashish will contact you on your number shortly to finalize pricing and availability.</p>
                <button onClick={() => { setEnquirySuccess(false); setCurrentPage('home'); }} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold">Back Home</button>
              </div>
            ) : (
              <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl border border-slate-50">
                <h2 className="text-4xl font-black mb-6">Quote Request</h2>
                <p className="text-slate-500 mb-10">Fill in your details and we will send a formal quote for your selected items.</p>
                <form onSubmit={handleEnquiry} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <input name="name" required className="w-full bg-slate-50 border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Your Name" />
                    <input name="email" required type="email" className="w-full bg-slate-50 border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Email" />
                  </div>
                  <textarea rows={4} className="w-full bg-slate-50 border-none rounded-2xl p-5 outline-none focus:ring-2 focus:ring-blue-600" placeholder="Specific requirements or address in Munger?" />
                  <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-100 transform active:scale-95 transition-transform">Submit Request</button>
                </form>
              </div>
            )}
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 py-20 animate-fade-in grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-black mb-8">Get In Touch</h1>
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Our Showroom</h4>
                    <p className="text-slate-500">Shyampur Near Durgaasthan, Basudeopur, Munger, Bihar – 811202</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="bg-green-100 p-4 rounded-2xl text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Call Us</h4>
                    <p className="text-slate-500">+91 9709268339</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[40px] h-[500px] overflow-hidden shadow-2xl border-8 border-white grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115200!2d86.4!3d25.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE4JzAwLjAiTiA4Niw0MCcwMC4wIkU!5e0!3m2!1sen!2sin!4v1634567890123" 
                className="w-full h-full border-0" allowFullScreen loading="lazy" />
            </div>
          </div>
        )}
      </main>

      {/* CART DRAWER */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 ${isCartOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity ${isCartOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsCartOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-8 border-b flex justify-between items-center bg-blue-600 text-white">
              <h2 className="text-2xl font-black">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/20 rounded-full"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            <div className="flex-grow overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? <p className="text-center text-slate-400 mt-20 font-bold">Your list is empty</p> : cart.map(item => (
                <div key={item.id} className="flex gap-4 p-4 bg-slate-50 rounded-2xl">
                  <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-grow">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-blue-600 font-bold">₹{item.price.toLocaleString()}</p>
                    <span className="text-xs text-slate-400">Quantity: {item.qty}</span>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-8 border-t bg-slate-50 space-y-4">
                <button onClick={() => { setIsCartOpen(false); setCurrentPage('enquiry'); }} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black shadow-xl shadow-blue-200">Proceed to Enquiry</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-slate-900 text-slate-400 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white font-black text-xl mb-4 tracking-tighter uppercase">Ashish Electrics</p>
          <p className="text-sm max-w-md mx-auto mb-8 opacity-60">Providing the Munger region with authentic electrical components and top-tier consumer electronics since 2012.</p>
          <div className="flex justify-center gap-6 text-xs font-bold mb-8">
             <button onClick={() => setCurrentPage('home')}>Home</button>
             <button onClick={() => setCurrentPage('products')}>Catalog</button>
             <button onClick={() => setCurrentPage('enquiry')}>Enquiry</button>
          </div>
          <p className="text-[10px] opacity-30">&copy; {new Date().getFullYear()} Ashish Electronics & Electricals. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);
