import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Aura Aesthetics",
    category: "Medical Spa",
    problem: "Outdated website that felt cheap, leading to low booking rates for high-ticket treatments.",
    solution: "A complete rebrand and premium website focused on trust, luxury, and a seamless booking flow.",
    results: "+140% increase in online bookings in 60 days.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Nexus Consulting",
    category: "B2B SaaS Consulting",
    problem: "High traffic but terrible conversion rate. The value proposition was confusing.",
    solution: "A conversion-focused landing page with clear messaging, strong social proof, and a direct CTA.",
    results: "Conversion rate jumped from 1.2% to 4.8%.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Elevate Fitness",
    category: "Online Coaching",
    problem: "Relying solely on Instagram DMs for clients. No scalable system to capture leads.",
    solution: "A high-converting funnel and membership site to automate onboarding and sales.",
    results: "$40k MRR added within 3 months of launch.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000"
  }
];

export default function Portfolio() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Selected Work</h2>
            <p className="text-lg text-muted max-w-xl">We don't just build websites; we build business assets. Here are a few examples of how we've helped brands scale.</p>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 font-semibold hover:text-muted transition-colors">
            Start Your Project <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="space-y-20 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col gap-10 ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden group">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              
              <div className="w-full md:w-1/2 md:px-10">
                <div className="text-sm font-medium text-muted uppercase tracking-widest mb-4">{project.category}</div>
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-8">{project.title}</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-foreground/80">The Problem</h4>
                    <p className="text-muted">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-foreground/80">The Solution</h4>
                    <p className="text-muted">{project.solution}</p>
                  </div>
                  <div className="p-6 bg-white/[0.03] border border-border rounded-2xl mt-6">
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-foreground/80">The Result</h4>
                    <p className="text-xl font-display font-bold text-white">{project.results}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
