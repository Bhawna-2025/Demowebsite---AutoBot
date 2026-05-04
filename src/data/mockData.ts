import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    title: 'Vibrant Monsoon',
    price: 5300,
    category: 'Abstract',
    image: 'https://shop.gaatha.com/image/catalog/Rizwan-Sidhik-Khatri/05.jpg',
    description: 'A hand-painted digital canvas exploring the intersections of light and deep space.',
    artist: 'Valeria Vance',
    featured: true,
  },
  {
    id: '2',
    title: 'Emerald Grove',
    price: 1850,
    category: 'Sculpture',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=800',
    description: 'Resin and glass sculpture that mimics biological crystal formations in zero gravity.',
    artist: 'Aris Thorne',
    featured: true,
  },
  {
    id: '3',
    title: 'Regal Woven Silk #04',
    price: 450,
    category: 'Banarasi Orchid Silk',
    image: 'https://pachaiyappas.in/cdn/shop/files/01_b3c1fe23-8e60-418a-bf87-3ea95b0e2f09_2048x2048.jpg?v=1765103215',
    description: 'Hand-woven synthetic silk with embedded fiber optics that respond to ambient sound.',
    artist: 'Luna Edge',
    featured: true,
  },
  {
    id: '4',
    title: 'Ruby Horizon',
    price: 2100,
    category: 'Acrylic on Metal',
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=800',
    description: 'A layered acrylic piece on brushed aluminum, capturing the essence of digital residue.',
    artist: 'Kenzo Wright',
    featured: false,
  },
  {
    id: '5',
    title: 'Obsidian Flow',
    price: 980,
    category: 'Ceramics',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
    description: 'High-gloss black ceramic with iridescent glaze insets.',
    artist: 'Sora Kim',
    featured: false,
  },
  {
    id: '6',
    title: 'Crimson Tapestry Heart',
    price: 3500,
    category: 'Mixed Media',
    image: 'https://jodeelunaart.com/wp-content/uploads/2012/08/love_mixed_media_heart588final.jpg',
    description: 'Intricate assembly of antique watch parts and organic clay structures.',
    artist: 'Viktor Nox',
    featured: true,
  }
];

export const chatResponses: Record<string, string> = {
  'hello': 'Greetings, art seeker. How can I assist your journey through AetherArt today?',
  'categories': 'We feature Digital Abstract, Futuristic Sculptures, Cyber Fabrics, and Biomechanical Mixed Media.',
  'custom': 'To request a custom piece, please visit our Custom Request page or type your vision here and I will relay it to our artists.',
  'price': 'Our pieces range from $400 to $5000+. Exclusive commissions are priced individually.',
  'shipping': 'We ship worldwide using specialized art couriers with full insurance and real-time tracking.',
};
