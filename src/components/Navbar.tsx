import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-display font-bold text-xl tracking-tight">
          SOCIAL HOUSE
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Services</a>
          <a href="#work" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Work</a>
          <a href="#process" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Process</a>
          <a href="#pricing" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Pricing</a>
        </nav>

        <div className="hidden md:block">
          <a href="#contact" className="bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-foreground/90 transition-colors">
            Book a Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-6"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="text-lg font-medium">Services</a>
          <a href="#work" onClick={() => setIsOpen(false)} className="text-lg font-medium">Work</a>
          <a href="#process" onClick={() => setIsOpen(false)} className="text-lg font-medium">Process</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-lg font-medium">Pricing</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="bg-foreground text-background px-5 py-3 rounded-full text-center font-semibold mt-4">
            Book a Call
          </a>
        </motion.div>
      )}
    </header>
  );
}
