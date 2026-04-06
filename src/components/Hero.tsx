import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block border border-border rounded-full px-4 py-1.5 text-sm font-medium text-muted mb-6"
          >
            Premium Web Design Studio
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-8"
          >
            We build websites that <span className="text-muted italic font-serif">convert</span> visitors into clients.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted max-w-2xl mb-10 leading-relaxed"
          >
            Stop losing leads to bad design. Social House creates visually striking, high-converting digital experiences for brands ready to scale.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" className="bg-foreground text-background px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-foreground/90 transition-colors group">
              Book a Strategy Call
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#work" className="border border-border bg-transparent px-8 py-4 rounded-full font-semibold flex items-center justify-center hover:bg-border/50 transition-colors">
              View Our Work
            </a>
          </motion.div>
        </div>
      </div>

      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
    </section>
  );
}
