import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We don't guess. We start by deeply understanding your business, target audience, and goals to craft a strategy that guarantees ROI."
  },
  {
    number: "02",
    title: "Wireframing & Copy",
    description: "Before making it pretty, we make it work. We map out the user journey and write persuasive copy designed to convert."
  },
  {
    number: "03",
    title: "Visual Design",
    description: "This is where the magic happens. We design a premium, custom aesthetic that elevates your brand and builds instant trust."
  },
  {
    number: "04",
    title: "Development & Launch",
    description: "We build your site on modern tech stacks ensuring lightning-fast load times, flawless mobile responsiveness, and easy management."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">A proven process for <br/><span className="text-muted">predictable results.</span></h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">No guesswork. No endless revisions. Just a streamlined system designed to get your high-converting website live fast.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-6xl font-display font-bold text-white/[0.03] absolute -top-6 -left-4 z-0 select-none">
                {step.number}
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center font-display font-bold mb-6 bg-background">
                  {step.number}
                </div>
                <h3 className="text-xl font-display font-bold mb-4">{step.title}</h3>
                <p className="text-muted leading-relaxed">{step.description}</p>
              </div>
              
              {/* Connector Line (hidden on mobile) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-16 right-0 h-[1px] bg-border -z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
