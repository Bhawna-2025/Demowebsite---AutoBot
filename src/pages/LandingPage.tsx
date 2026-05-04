import { motion } from 'motion/react';
import { products } from '@/data/mockData';
import ArtCard from '@/components/art/ArtCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, Truck, CheckCircle2, Palette, HeadphonesIcon } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const featured = products.filter(p => p.featured);

  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-24 pb-12 overflow-hidden bg-[#FAF9F6]">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="space-y-4">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 block"
              >
               CURATE. INSPIRE. ELEVATE.
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-6xl font-serif font-black tracking-tight leading-[1.1] text-[#1A1A1A]"
              >
            Discover Premium 
 <br/> Handcrafted Art
              </motion.h1>
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-gray-600 max-w-sm leading-relaxed"
            >
               Exclusive, handcrafted masterpieces by India's finest
    independent artists. Elevate your living spaces with authentic, soulful
    creations.

            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button 
                onClick={() => onNavigate('gallery')}
                className="bg-[#1A1A1A] hover:bg-black text-white px-8 py-6 text-xs font-bold uppercase tracking-widest rounded transition-transform hover:scale-105"
              >
                Explore Collection <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button 
                onClick={() => onNavigate('custom')}
                variant="outline"
                className="border-[#D1B894] text-[#8B7355] px-8 py-6 text-xs font-bold uppercase tracking-widest rounded hover:bg-[#F3F1ED] transition-all bg-transparent"
              >
                Custom Artwork
              </Button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-8 relative"
          >
            <div className="relative border-[12px] border-white shadow-2xl rounded-sm overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2000&auto=format&fit=crop" 
                alt="Artful Interior" 
                className="w-full h-[65vh] object-cover"
              />
            </div>
            
            {/* Carousel navigation indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              <div className="w-2 h-2 rounded-full bg-white opacity-100" />
              <div className="w-2 h-2 rounded-full bg-white opacity-40" />
              <div className="w-2 h-2 rounded-full bg-white opacity-40" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection Section */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-xl md:text-2xl font-serif font-black uppercase tracking-[0.2em] text-[#1A1A1A]">
              Featured Collection
            </h2>
            <div className="flex items-center gap-2 mt-4 w-48">
              <div className="h-px bg-[#E5D3B3] flex-grow" />
              <div className="w-1.5 h-1.5 rotate-45 border border-[#E5D3B3]" />
              <div className="h-px bg-[#E5D3B3] flex-grow" />
            </div>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {}
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featured.map((p, idx) => (
              <ArtCard 
                key={p.id} 
                product={p} 
                index={idx}
                onClick={(id) => onNavigate('detail', { id })} 
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features/Info Bar */}
      <section className="py-16 border-y border-gray-100 bg-[#FCFAF7]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] group-hover:text-white transition-all duration-300">
                <Truck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">Worldwide Delivery</h4>
                <p className="text-xs text-gray-500">Fast & secure shipping worldwide</p>
              </div>
            </div>
            <div className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] group-hover:text-white transition-all duration-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">100% Original Art</h4>
                <p className="text-xs text-gray-500">Authentic handmade artworks</p>
              </div>
            </div>
            <div className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] group-hover:text-white transition-all duration-300">
                <Palette className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">Custom Artwork</h4>
                <p className="text-xs text-gray-500">Personalized art made for you</p>
              </div>
            </div>
            <div className="flex items-center gap-5 group">
              <div className="w-14 h-14 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:border-[#1A1A1A] group-hover:text-white transition-all duration-300">
                <HeadphonesIcon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">24/7 Support</h4>
                <p className="text-xs text-gray-500">We're here to help you anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section Teaser */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop" 
              alt="Artist at work" 
              className="rounded-2xl shadow-xl w-full"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-2xl bg-[#E5D3B3] -z-10" />
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-black text-[#1A1A1A] leading-tight">
              Bringing Creativity to Life through <br/> <span className="italic">Unique Handmade Artworks</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At Artify Studio, we believe that art should speak to the soul. Our curated collection brings together the finest handmade pieces from independent artists around the globe, each telling a distinct story of passion and craftsmanship.
            </p>
            <Button 
              variant="outline" 
              className="px-8 py-6 rounded-lg font-bold border-black hover:bg-black hover:text-white transition-all"
              onClick={() => onNavigate('about')}
            >
              Our Story
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
