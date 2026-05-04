import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '@/data/mockData';
import ArtCard from '@/components/art/ArtCard';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface GalleryPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                         p.artist.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-20 space-y-16">
      <div className="container mx-auto px-6 space-y-12">
        <div className="space-y-6">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('landing')}
            className="group text-muted-foreground hover:text-primary -ml-4"
          >
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Interface
          </Button>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h1 className="text-6xl font-black italic uppercase tracking-tighter">The Full <span className="text-primary italic">Grid</span></h1>
              <p className="text-muted-foreground uppercase tracking-[0.3em] font-bold text-xs">CURATED MASTERPIECES FROM OUR ATELIER
</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search metadata..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 rounded-full focus-visible:ring-primary/50"
                />
              </div>
              <Button variant="outline" className="rounded-full border-white/10 bg-white/5 gap-2 w-full sm:w-auto">
                <SlidersHorizontal className="w-4 h-4" />
                Filter
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="All" className="w-full">
          <ScrollX className="pb-4">
            <TabsList className="bg-transparent h-auto p-0 flex gap-4">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest transition-all data-[state=active]:bg-primary data-[state=active]:text-background data-[state=active]:border-primary hover:border-primary/50`}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </ScrollX>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ArtCard product={p} onClick={(id) => onNavigate('detail', { id })} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="py-40 text-center space-y-4">
            <p className="text-4xl font-black text-muted-foreground/20 italic uppercase">No Signal Detected</p>
            <p className="text-muted-foreground">The query returned no artifacts. Try adjusting the scope.</p>
            <Button variant="link" onClick={() => {setSearch(''); setActiveCategory('All');}} className="text-primary uppercase font-bold text-xs tracking-widest">
              Reset Grid
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ScrollX({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <div className={`overflow-x-auto no-scrollbar ${className}`}>
      {children}
    </div>
  );
}
