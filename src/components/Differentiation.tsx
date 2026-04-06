import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function Differentiation() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white/[0.02] border-y border-border">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Why most websites <span className="text-muted italic">fail</span>.</h2>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            Most agencies focus on making things look pretty. They build digital brochures that sit there and do nothing. We build digital sales machines.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="mt-1 text-red-500/80">✕</div>
              <div>
                <h4 className="font-semibold mb-1">The Old Way</h4>
                <p className="text-muted text-sm">Generic templates, confusing navigation, slow load times, and zero focus on getting the user to take action.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1 text-foreground"><CheckCircle2 size={20} /></div>
              <div>
                <h4 className="font-semibold mb-1">The Social House Way</h4>
                <p className="text-muted text-sm">Strategy-first design, persuasive copywriting, lightning-fast performance, and a clear path to conversion.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 bg-background border border-border rounded-3xl aspect-square flex flex-col justify-center"
            >
              <div className="text-4xl font-display font-bold mb-2">Strategy</div>
              <div className="text-muted text-sm">First approach</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-foreground text-background rounded-3xl aspect-square flex flex-col justify-center"
            >
              <div className="text-4xl font-display font-bold mb-2">ROI</div>
              <div className="text-background/80 text-sm">Focused design</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-background border border-border rounded-3xl aspect-square flex flex-col justify-center"
            >
              <div className="text-4xl font-display font-bold mb-2">Fast</div>
              <div className="text-muted text-sm">Turnaround times</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-background border border-border rounded-3xl aspect-square flex flex-col justify-center"
            >
              <div className="text-4xl font-display font-bold mb-2">Premium</div>
              <div className="text-muted text-sm">Visual quality</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
