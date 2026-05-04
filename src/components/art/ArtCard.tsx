import { motion } from 'motion/react';
import { Eye, ShoppingCart, Share2, Heart } from 'lucide-react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';

interface ArtCardProps {
  product: Product;
  onClick: (id: string) => void;
  index?: number;
}

export default function ArtCard({ product, onClick }: ArtCardProps) {
  const addToCart = useStore((state) => state.addToCart);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
      }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
      onClick={() => onClick(product.id)}
    >
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-[#F3F1ED]">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-[#FAF9F6] text-[#1A1A1A] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm border border-gray-100">
          {product.category}
        </div>
      </div>

      <div className="flex justify-between items-end mt-2">
        <div className="space-y-0.5">
          <h3 className="text-sm font-serif font-bold text-[#1A1A1A] group-hover:text-gray-600 transition-colors">
            {product.title}
          </h3>
          <p className="text-xs font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </p>
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); addToCart(product); }}
          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:border-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-all duration-300"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
