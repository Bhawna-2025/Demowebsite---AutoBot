import { motion } from 'motion/react';
import { products } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { ArrowLeft, ShoppingCart, ShieldCheck, Heart, Share2, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string, params?: any) => void;
}

export default function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const product = products.find(p => p.id === productId);
  const addToCart = useStore((state) => state.addToCart);

  if (!product) return <div>Not Found</div>;

  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <Button 
          variant="ghost" 
          onClick={() => onNavigate('gallery')}
          className="group text-muted-foreground hover:text-primary -ml-4 mb-12"
        >
          <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Catalog
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5 relative group"
          >
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute top-6 right-6">
              <Button size="icon" variant="ghost" className="rounded-full bg-background/50 backdrop-blur-md hover:bg-primary hover:text-background">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>

          {/* Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full space-y-10"
          >
            <div className="space-y-4">
              <div className="flex gap-3">
                <Badge className="bg-primary/10 text-primary border-primary/20 uppercase tracking-widest text-[10px] font-bold">Available</Badge>
                <Badge variant="outline" className="border-white/10 text-muted-foreground uppercase tracking-widest text-[10px] font-bold">{product.category}</Badge>
              </div>
              <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-tight">
                {product.title}
              </h1>
              <p className="text-2xl font-bold tracking-widest text-primary italic">₹{product.price}</p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-lg">
                {product.description}
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-black text-primary">
                  {product.artist.charAt(0)}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Artist</p>
                  <p className="text-lg font-bold italic tracking-tight">{product.artist}</p>
                </div>
              </div>
            </div>

            <Separator className="bg-white/5" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-white/5">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-widest mb-1">Authentic</h4>
                  <p className="text-xs text-muted-foreground">Certified on-chain origin</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-white/5">
                  <Info className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-xs tracking-widest mb-1">Care Guide</h4>
                  <p className="text-xs text-muted-foreground">Premium handling kit included</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-8">
              <Button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary hover:bg-primary/80 text-background h-16 text-lg font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_20px_rgba(0,255,156,0.3)] transition-all"
              >
                Acquire Fragment
                <ShoppingCart className="ml-3 w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="w-16 h-16 border-white/10 hover:border-primary hover:text-primary rounded-2xl bg-white/5"
              >
                <Heart className="w-6 h-6" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
