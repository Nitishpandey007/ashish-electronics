
import { Product, BusinessInfo } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  ownerName: "Ashish Kumar",
  address: "Shyampur Near Durgaasthan, Basudeopur, Munger, Bihar – 811202",
  phone: "+91 9709268339",
  email: "ashishelectronics@gmail.com",
  workingHours: "Mon-Sat: 9AM-8PM, Sun: 10AM-2PM"
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Ultra HD Smart LED TV 55\"",
    category: "Television",
    price: 45999,
    description: "Experience cinema-quality visuals with our latest 4K Ultra HD Smart TV featuring HDR10+.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800",
    highlights: ["4K Resolution", "Smart OS", "Voice Control"],
    specs: { "Panel": "IPS", "Refresh Rate": "60Hz", "HDMI": "3 Ports" },
    inStock: true
  },
  {
    id: "2",
    name: "Frost-Free Double Door Fridge",
    category: "Home Appliance",
    price: 32500,
    description: "Energy-efficient cooling with advanced inverter technology for long-lasting freshness.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    highlights: ["5-Star Rating", "Inverter Linear", "300L Capacity"],
    specs: { "Voltage": "220V", "Type": "Double Door", "Warranty": "10 Years Inverter" },
    inStock: true
  },
  {
    id: "3",
    name: "Designer Ceiling Fan (Remote)",
    category: "Electrical Accessory",
    price: 4200,
    description: "High-speed aerodynamic blades with a sleek metallic finish to complement interiors.",
    image: "https://images.unsplash.com/photo-1554181466-2679634e9411?auto=format&fit=crop&q=80&w=800",
    highlights: ["Silent Operation", "Remote Control", "Anti-Dust"],
    specs: { "RPM": "400", "Sweep": "1200mm", "Blades": "3" },
    inStock: true
  },
  {
    id: "4",
    name: "Smart RGB Ambient Strip",
    category: "Lighting",
    price: 1800,
    description: "Transform your room with 16M colors, synced to music and smart home devices.",
    image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&q=80&w=800",
    highlights: ["App Controlled", "Music Sync", "5 Meters"],
    specs: { "LED Type": "5050 RGB", "Power": "12V DC", "Length": "5m" },
    inStock: true
  },
  {
    id: "5",
    name: "Premium Soundbar 120W",
    category: "Gadget",
    price: 8999,
    description: "Immersive surround sound experience with a dedicated subwoofer for deep bass.",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800",
    highlights: ["Bluetooth 5.0", "HDMI ARC", "Built-in EQ"],
    specs: { "Channels": "2.1", "Output": "120W RMS", "Connectivity": "Opt, Aux, BT" },
    inStock: true
  },
  {
    id: "6",
    name: "Automatic Front Load Washer",
    category: "Home Appliance",
    price: 28900,
    description: "Advanced steam wash technology that removes 99.9% of allergens and bacteria.",
    image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&q=80&w=800",
    highlights: ["Steam Wash", "Inverter Motor", "7kg Capacity"],
    specs: { "Speed": "1200 RPM", "Programs": "14", "Rating": "5 Star" },
    inStock: true
  }
];
