import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How long does a project take?",
    answer: "Landing pages typically take 2 weeks. Full websites take 4-6 weeks depending on the complexity and how quickly we receive feedback. We pride ourselves on moving fast without sacrificing quality."
  },
  {
    question: "Do you write the copy?",
    answer: "Yes. We believe design and copy are inseparable. We write conversion-focused copy for all our projects based on the strategy session we have at the start."
  },
  {
    question: "What platform do you build on?",
    answer: "We primarily build on React/Next.js for custom applications, or Webflow/Framer for marketing sites. We choose the right tool based on your specific needs for performance and scalability."
  },
  {
    question: "Do you offer revisions?",
    answer: "Yes, every package includes 2 rounds of revisions. However, because our process is highly collaborative and strategy-first, we rarely need more than minor tweaks."
  },
  {
    question: "Who is Social House NOT for?",
    answer: "We are not for businesses looking for the cheapest option, or those who just want a 'pretty' site without caring about business metrics. We work with brands that view their website as an investment."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 px-6 bg-white/[0.02] border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-border rounded-2xl overflow-hidden bg-background"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-display font-bold text-lg">{faq.question}</span>
                <span className="text-muted shrink-0 ml-4">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
