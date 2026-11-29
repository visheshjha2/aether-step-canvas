const Footer = () => (
  <footer className="bg-aether-charcoal border-t border-border">
    <div className="container mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <span className="text-xl font-display font-semibold text-foreground">
        Aether<span className="text-accent">Step</span>
      </span>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Aether Step. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
