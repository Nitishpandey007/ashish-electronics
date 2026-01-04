
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductsProps {
  onNavigate: (page: string) => void;
  addToCart: (product: Product) => void;
}

const Products: React.FC<ProductsProps> = ({ onNavigate, addToCart }) => {
  const [filter, setFilter] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const categories = ['All', 'Television', 'Home Appliance', 'Lighting', 'Electrical Accessory', 'Gadget'];
  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="max-w-xl">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm block mb-4">Our Catalog</span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">Superior Selection for Your Home</h1>
          <p className="text-gray-600 text-lg">Direct from top manufacturers to our Munger showroom.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                filter === cat 
                  ? 'bg-blue-600 text-white shadow-blue-200 shadow-lg translate-y-[-2px]' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProducts.map((product) => (
          <div key={product.id} className="group flex flex-col h-full">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200 mb-6">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <button 
                  onClick={() => setSelectedProduct(product)}
                  className="w-full bg-white text-black py-3 rounded-xl font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                  Quick View
                </button>
              </div>
              <div className="absolute top-5 left-5">
                <span className="bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {product.name}
                </h3>
              </div>
              <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mt-4 border-t pt-5">
                <span className="text-2xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200"
                  aria-label="Add to cart"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-white w-full max-w-4xl rounded-[40px] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-scale-in">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-6 right-6 z-10 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="md:w-1/2">
              <img src={selectedProduct.image} className="w-full h-full object-cover min-h-[400px]" alt={selectedProduct.name} />
            </div>
            
            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto max-h-[80vh]">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-4">{selectedProduct.category}</span>
              <h2 className="text-3xl font-black text-gray-900 mb-4">{selectedProduct.name}</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">{selectedProduct.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                {Object.entries(selectedProduct.specs).map(([key, val]) => (
                  <div key={key} className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">{key}</span>
                    <span className="text-sm font-bold text-gray-800">{val}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-6">
                <div className="flex-grow">
                  <span className="text-gray-400 text-xs font-bold block mb-1">Munger Best Price</span>
                  <span className="text-3xl font-black text-gray-900">₹{selectedProduct.price.toLocaleString()}</span>
                </div>
                <button 
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
