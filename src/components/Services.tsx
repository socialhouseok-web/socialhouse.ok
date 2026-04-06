import { motion } from 'motion/react';
import { LayoutTemplate, MousePointerClick, PenTool, Zap } from 'lucide-react';

const services = [
  {
    icon: <LayoutTemplate size={32} />,
    title: "Website Design & Dev",
    description: "Custom, high-performance websites built from scratch. We focus on aesthetics, speed, and seamless user experiences.",
    benefits: ["Bespoke design", "Lightning fast", "CMS integration"],
    for: "Brands needing a complete digital overhaul."
  },
  {
    icon: <MousePointerClick size={32} />,
    title: "High-Converting Landing Pages",
    description: "Single-purpose pages engineered to turn ad traffic into booked calls and sales. No distractions, just conversions.",
    benefits: ["Copywriting included", "A/B testing ready", "Optimized for mobile"],
    for: "Campaigns, product launches, and lead gen."
  },
  {
    icon: <PenTool size={32} />,
    title: "Brand Identity",
    description: "We don't just build websites; we build brands. From logos to typography systems that command authority.",
    benefits: ["Logo design", "Brand guidelines", "Visual strategy"],
    for: "New businesses or brands needing a refresh."
  },
  {
    icon: <Zap size={32} />,
    title: "Conversion Optimization",
    description: "Have traffic but no sales? We audit and redesign your existing site to fix leaks and maximize your ROI.",
    benefits: ["UX audits", "Friction removal", "Data-driven tweaks"],
    for: "Established sites with traffic but low conversion rates."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Services designed for <br/><span className="text-muted">growth and authority.</span></h2>
          <p className="text-lg text-muted max-w-2xl">We don't just make things look pretty. Every pixel we place is designed to guide your visitors toward a specific action.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 md:p-10 border border-border rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <div className="mb-6 text-foreground">{service.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-muted mb-8 leading-relaxed">{service.description}</p>
              
              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider mb-3">Key Benefits</h4>
                <ul className="space-y-2">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted">
                      <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-border">
                <p className="text-sm"><span className="font-semibold">Best for:</span> <span className="text-muted">{service.for}</span></p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
