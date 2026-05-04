import { motion } from 'motion/react';
import { Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left Section */}
        <div className="space-y-12">
          
          {/* Heading */}
          <div className="space-y-6">
            <h1 className="text-6xl font-black italic uppercase tracking-tighter">
              Get In <span className="text-primary italic">Touch</span>
            </h1>

            <p className="text-muted-foreground text-lg max-w-md">
              Whether you're an art collector, an interior designer, or simply
              an art enthusiast, we'd love to connect with you.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">

            {/* Email */}
            <div className="flex gap-6 items-center group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Mail className="w-6 h-6 group-hover:text-background transition-colors" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                  Inquiries
                </p>

                <p className="text-lg font-bold">
                  concierge@artifystudio.in
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex gap-6 items-center group">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                <MapPin className="w-6 h-6 group-hover:text-background transition-colors" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                  Studio
                </p>

                <p className="text-lg font-bold">
                  Studio 4B, Kala Ghoda Art District, Mumbai, Maharashtra
                  400001
                </p>
              </div>
            </div>
          </div>

          {/* Status Section */}
          <div className="p-8 glass rounded-3xl border-primary/20 space-y-4">

            <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-primary">
              ATELIER STATUS
            </h4>

            <div className="flex items-center justify-between py-2 border-b border-white/5 text-sm uppercase tracking-widest">
              <span className="text-muted-foreground">
                ATELIER STATUS
              </span>

              <span className="text-primary font-bold">
                Optimal
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-white/5 text-sm uppercase tracking-widest">
              <span className="text-muted-foreground">
                Logistics
              </span>

              <span className="text-primary font-bold">
                Active
              </span>
            </div>

            <div className="flex items-center justify-between py-2 text-sm uppercase tracking-widest">
              <span className="text-muted-foreground">
                Support Response
              </span>

              <span className="text-primary font-bold">
                &lt; 12 Hours
              </span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-10 md:p-16 rounded-[3rem] border-white/10 space-y-8"
        >

          {/* Name + Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-2">
                Identity
              </label>

              <Input
                placeholder="Full Name"
                className="bg-white/5 border-white/10 h-14 rounded-2xl focus:border-primary/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-2">
                Digital Address
              </label>

              <Input
                placeholder="Email"
                className="bg-white/5 border-white/10 h-14 rounded-2xl focus:border-primary/50"
              />
            </div>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-2">
              Subject
            </label>

            <Input
              placeholder="Inquiry Type"
              className="bg-white/5 border-white/10 h-14 rounded-2xl focus:border-primary/50"
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-2">
              Manifestation
            </label>

            <Textarea
              placeholder="Share your message..."
              className="bg-white/5 border-white/10 min-h-[150px] rounded-3xl focus:border-primary/50 p-6"
            />
          </div>

          {/* Button */}
          <Button className="w-full bg-primary hover:bg-primary/80 text-background h-16 text-lg font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_20px_rgba(0,255,156,0.3)] gap-3">
            SEND MESSAGE
            <Send className="w-5 h-5" />
          </Button>

        </motion.div>
      </div>
    </div>
  );
}