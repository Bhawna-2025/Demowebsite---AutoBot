import { Instagram, Github, Facebook, Twitter, Youtube, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-[#1A222C] text-white pt-24 pb-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-black tracking-tight text-white italic leading-none">
                Artify Studio
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mt-1">
                Handmade with passion
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Bringing creativity to life through unique handmade artworks crafted with passion and precision by independent artists.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-[#1A222C] transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Shop</h4>
            <ul className="space-y-4 text-xs text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">All Paintings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Custom Art</a></li>
            </ul>
          </div>

          {/* Collections Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Collections</h4>
            <ul className="space-y-4 text-xs text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Abstract</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nature</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Portraits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Modern Art</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Company</h4>
            <ul className="space-y-4 text-xs text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Artists</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Help</h4>
            <ul className="space-y-4 text-xs text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter from Image (Simplified in footer base) */}
        <div className="flex flex-col lg:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">
            © 2024 Artify Studio. All Rights Reserved.
          </p>
          <div className="flex items-center gap-10 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
