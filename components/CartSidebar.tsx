
import React from 'react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove, onUpdateQty, onCheckout }) => {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className={`fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex items-center justify-between bg-blue-600 text-white">
            <h2 className="text-xl font-bold">Inquiry Cart ({items.length})</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                <p className="text-lg">Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <img src={item.image} className="w-20 h-20 object-cover rounded-xl" alt={item.name} />
                  <div className="flex-grow">
                    <h3 className="font-bold text-gray-900 leading-tight">{item.name}</h3>
                    <p className="text-blue-600 font-bold mb-2">₹{item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border rounded-lg bg-white">
                        <button onClick={() => onUpdateQty(item.id, -1)} className="px-3 py-1 hover:bg-gray-100">-</button>
                        <span className="px-3 py-1 font-medium">{item.quantity}</span>
                        <button onClick={() => onUpdateQty(item.id, 1)} className="px-3 py-1 hover:bg-gray-100">+</button>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-red-500 text-sm hover:underline">Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t bg-gray-50 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Total Est. Value:</span>
                <span className="font-bold text-gray-900">₹{total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500">Note: Final pricing depends on current stock and local availability in Munger.</p>
              <button 
                onClick={onCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:-translate-y-1"
              >
                Send Bulk Enquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
