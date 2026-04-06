import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const packages = [
  {
    name: "Landing Page",
    description: "Perfect for campaigns, product launches, or single-offer businesses.",
    price: "$2,500",
    features: [
      "Custom high-converting design",
      "Persuasive copywriting",
      "Mobile optimization",
      "Lead capture integration",
      "2 rounds of revisions",
      "2-week delivery"
    ],
    popular: false
  },
  {
    name: "Full Website",
    description: "A complete digital presence designed to establish authority and scale.",
    price: "$5,000",
    features: [
      "Up to 5 custom pages",
      "Complete copywriting",
      "CMS setup (Webflow/Framer)",
      "Basic SEO optimization",
      "Custom animations",
      "4-week delivery"
    ],
    popular: true
  },
  {
    name: "Brand + Web",
    description: "The ultimate package for new businesses or complete overhauls.",
    price: "$8,500",
    features: [
      "Everything in Full Website",
      "Logo & Brand Identity",
      "Typography & Color System",
      "Brand Guidelines Document",
      "Social Media Assets",
      "6-week delivery"
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Transparent pricing. <br/><span className="text-muted">Exceptional value.</span></h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">We don't hide our prices. Choose the package that fits your current stage of growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${pkg.popular ? 'border-foreground bg-white/[0.02]' : 'border-border bg-background'} flex flex-col`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-display font-bold mb-2">{pkg.name}</h3>
                <p className="text-muted text-sm h-10">{pkg.description}</p>
              </div>
              
              <div className="mb-8">
                <div className="text-4xl font-display font-bold mb-1">Starting at {pkg.price}</div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Check size={18} className="text-foreground shrink-0 mt-0.5" />
                    <span className="text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contact" 
                className={`w-full py-4 rounded-full font-semibold text-center transition-colors ${pkg.popular ? 'bg-foreground text-background hover:bg-foreground/90' : 'border border-border hover:bg-border/50'}`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
