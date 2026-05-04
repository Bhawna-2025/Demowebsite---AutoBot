import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Wand2, Palette, Box } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';

export default function CustomRequestPage() {
  return (
    <div className="pt-32 pb-20 space-y-20">
      <section className="container mx-auto px-6 text-center space-y-6">
        <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter">BESPOKE <span className="text-primary italic text-shadow-glow">COMMISSIONS</span></h1>
        <p className="text-muted-foreground text-xl max-w-xl mx-auto">
          Collaborate closely with our master artisans to commission a
    personalized masterpiece that reflects your unique narrative.
        </p>
      </section>

      <section className="container mx-auto px-6 max-w-4xl">
        <div className="glass p-10 md:p-20 rounded-[4rem] border-primary/20 space-y-12">
          <div className="space-y-10">
            <div className="flex items-center gap-4 text-primary">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-black">1</div>
              <h3 className="text-2xl font-black italic uppercase italic tracking-tight">The Vision Prompt</h3>
            </div>
            <Textarea 
              placeholder="Describe the essence of your piece. Focus on mood, colors, and the 'vibe' of the future..." 
              className="bg-white/5 border-white/10 min-h-[120px] rounded-[2rem] p-6 focus:border-primary/50 text-lg italic"
            />
          </div>

          <div className="space-y-10">
            <div className="flex items-center gap-4 text-primary">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-black">2</div>
              <h3 className="text-2xl font-black italic uppercase italic tracking-tight">System Parameters</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>INTRICACY LEVEL</span>
                  <span className="text-primary">85%</span>
                </div>
                <Slider defaultValue={[85]} max={100} step={1} className="[&_[role=slider]]:bg-primary" />
              </div>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>COLOR VIBRANCY</span>
                  <span className="text-primary">40%</span>
                </div>
                <Slider defaultValue={[40]} max={100} step={1} className="[&_[role=slider]]:bg-primary" />
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="flex items-center gap-4 text-primary">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-black">3</div>
              <h3 className="text-2xl font-black italic uppercase italic tracking-tight">Material Affinity</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Acrylic on Glass', 'GLAZED CERAMICS', 'PURE HANDLOOM', 'Metal Resin'].map((mat) => (
                <button 
                  key={mat}
                  className="p-6 rounded-[2rem] border border-white/5 bg-white/5 hover:border-primary hover:bg-primary/5 transition-all text-sm font-bold uppercase tracking-tight italic"
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-10">
            <Button className="w-full bg-primary hover:bg-primary/80 text-background h-20 text-2xl font-black uppercase tracking-[0.3em] rounded-3xl shadow-[0_0_40px_rgba(0,255,156,0.4)] gap-4 group">
             REQUEST CONSULTATION
              <Wand2 className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            </Button>
            <p className="text-center text-[10px] text-muted-foreground uppercase tracking-[0.5em] mt-8">
              AN
    ART CONCIERGE WILL CONTACT YOU WITHIN 24 HOURS TO CONFIRM FEASIBILITY.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
