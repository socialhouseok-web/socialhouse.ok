import { motion } from 'motion/react';

const logos = [
  "Acme Corp", "GlobalTech", "Nexus", "Quantum", "Starlight", "Vanguard"
];

export default function SocialProof() {
  return (
    <section className="py-12 border-y border-border bg-background/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium text-muted uppercase tracking-widest">Trusted by fast-growing brands</p>
      </div>
      
      {/* Infinite Scroll Logos */}
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-32 py-4">
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <span key={i} className="text-2xl md:text-3xl font-display font-bold text-muted/40">
              {logo}
            </span>
          ))}
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 md:gap-32 py-4">
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <span key={i} className="text-2xl md:text-3xl font-display font-bold text-muted/40">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
