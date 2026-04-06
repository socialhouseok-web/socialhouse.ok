import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="contact" className="py-24 md:py-40 px-6 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-foreground text-background -z-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-black/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight"
        >
          Ready to stop losing <br className="hidden md:block"/> leads to bad design?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-background/80 mb-12 max-w-2xl mx-auto"
        >
          Let's build a website that works as hard as you do. Book a free strategy call to see if we're a fit.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <a href="mailto:hello@socialhouse.com" className="inline-flex items-center gap-2 bg-background text-foreground px-10 py-5 rounded-full text-lg font-bold hover:scale-105 transition-transform group">
            Book Your Strategy Call
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="mt-6 text-sm text-background/60 font-medium">No pressure. Just a conversation about your goals.</p>
        </motion.div>
      </div>
    </section>
  );
}
