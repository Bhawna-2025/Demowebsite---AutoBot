import { motion } from 'motion/react';
import { ShoppingCart, Menu, Search, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const cart = useStore((state) => state.cart);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'landing' },
    { name: 'Shop', id: 'gallery' },
    { name: 'Collections', id: 'collections' },
    { name: 'About Us', id: 'about' },
    { name: 'Custom Art', id: 'custom' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 shadow-sm bg-white/90 backdrop-blur-md border-b border-gray-100' : 'py-6 bg-white'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate('landing')}
        >
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-black tracking-tight text-[#1A1A1A]">
              Artify Studio
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 -mt-1">
              Handmade with passion
            </span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-[13px] font-medium transition-colors relative group ${
                currentPage === item.id ? 'text-[#1A1A1A]' : 'text-gray-500 hover:text-[#1A1A1A]'
              }`}
            >
              {item.name}
              {currentPage === item.id && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#1A1A1A]" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-5">
            <button className="text-gray-600 hover:text-black">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-gray-600 hover:text-black">
              <User className="w-5 h-5" />
            </button>
            <div className="relative">
              <button className="text-gray-600 hover:text-black">
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          
          <Button 
            className="bg-[#1A1A1A] hover:bg-black text-white font-medium rounded-lg px-8 py-2 transition-all h-11"
          >
            Order Now
          </Button>
          
          <Button variant="ghost" size="icon" className="lg:hidden text-black">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
