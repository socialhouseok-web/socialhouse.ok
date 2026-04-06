export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display font-bold text-xl tracking-tight">
          SOCIAL HOUSE
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-muted">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Twitter</a>
        </div>
        
        <div className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Social House. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
