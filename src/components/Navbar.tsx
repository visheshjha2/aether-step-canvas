import { motion } from 'framer-motion';

const Navbar = () => (
  <motion.header
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="fixed top-0 left-0 right-0 z-50 bg-transparent py-6"
  >
    <nav className="container mx-auto px-6 flex items-center justify-between" aria-label="Brand">
      <span className="text-2xl font-display font-semibold text-foreground">
        Aether<span className="text-accent">Step</span>
      </span>
    </nav>
  </motion.header>
);

export default Navbar;