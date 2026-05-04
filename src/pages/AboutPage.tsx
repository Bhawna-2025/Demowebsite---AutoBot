import { motion } from 'motion/react';
import { Sparkles, Brain, Cpu, Workflow } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 space-y-32">
      <section className="container mx-auto px-6 text-center space-y-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-9xl font-black italic uppercase tracking-tighter"
        >
          Our <span className="text-primary italic">Origins</span>
        </motion.h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Founded in 2024, Artify Studio was born from a passion to preserve
    traditional Indian craftsmanship while embracing contemporary aesthetics.
    </p> <p> We
    believe true luxury lies in the time, care, and human touch poured into
    every piece.

        </p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black italic uppercase tracking-tight">THE ARTISAN'S JOURNEY
</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
               Our process begins in our local studios, where master
    artisans collaborate with discerning collectors to bring unique geometric
    and organic forms to life in the physical world.

            </p>
            <div className="space-y-6">
              {[
                { icon: Brain, title: "Conceptualization", desc: "Collaborative design discovery based on your spatial and emotional vision." },
                { icon: Workflow, title: "Refinement", desc: "Master craftsmen sketch, sculpt, and perfect the foundational design." },
                { icon: Cpu, title: "Materialization", desc: "Premium Indian materials meet generations of artisanal hand-finishing." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-sm">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/5 bg-secondary/30">
            <img 
              src="https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800" 
              alt="Artist Work"
              className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
