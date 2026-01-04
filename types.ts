
export interface Product {
  id: string;
  name: string;
  category: 'Television' | 'Home Appliance' | 'Lighting' | 'Electrical Accessory' | 'Gadget';
  price: number;
  description: string;
  image: string;
  highlights: string[];
  specs: Record<string, string>;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Enquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  items: CartItem[];
  message: string;
  date: string;
  status: 'pending' | 'contacted' | 'resolved';
}

export interface BusinessInfo {
  ownerName: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
}
