
import React, { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, cartCount, onOpenCart }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Products', value: 'products' },
    { label: 'About', value: 'about' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              <div className="bg-blue-600 p-2.5 rounded-2xl mr-3 group-hover:rotate-12 transition-transform shadow-lg shadow-blue-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tighter">
                ASHISH <span className="text-blue-600">ELECTRICS</span>
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`relative px-1 py-2 text-sm font-bold transition-all ${
                  currentPage === item.value ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {item.label}
                {currentPage === item.value && (
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-blue-600 rounded-full animate-fade-in" />
                )}
              </button>
            ))}
            
            <button 
              onClick={onOpenCart}
              className="relative p-2.5 bg-gray-50 rounded-2xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => onNavigate('enquiry')}
              className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Request Quote
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={onOpenCart} className="relative p-2 text-gray-500">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
               {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full">{cartCount}</span>}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-xl bg-gray-100 text-gray-600">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-2 animate-fade-in-down">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => { onNavigate(item.value); setIsOpen(false); }}
              className={`block w-full text-left px-5 py-4 rounded-2xl text-base font-bold transition-all ${
                currentPage === item.value ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-600'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => { onNavigate('enquiry'); setIsOpen(false); }}
            className="w-full bg-slate-900 text-white px-5 py-4 rounded-2xl font-bold mt-4"
          >
            Instant Quote
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
