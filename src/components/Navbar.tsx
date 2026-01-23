import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Cuisine', href: '#cuisine' },
    { name: 'Hospitality', href: '#hospitality' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4"
      >
        {/* Top bar with contact info - hidden on scroll */}
        <AnimatePresence>
          {!isScrolled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="hidden md:flex justify-center gap-8 mb-3 text-diala-cream/70 text-xs tracking-wider"
            >
              <div className="flex items-center gap-2">
                <MapPin size={12} />
                <span>Dubai, UAE</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={12} />
                <span>Walk-ins Welcome</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main navbar */}
        <nav
          className={`transition-all duration-500 rounded-2xl ${
            isScrolled
              ? 'bg-diala-cream/95 backdrop-blur-md shadow-lg py-3 px-6'
              : 'bg-diala-green/80 backdrop-blur-sm py-4 px-8'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Left - Nav Links (Desktop) */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.slice(0, 2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`nav-link text-xs ${
                    isScrolled
                      ? 'text-diala-green hover:text-diala-gold'
                      : 'text-diala-cream/90 hover:text-diala-gold'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Center - Logo */}
            <a href="#" className="relative z-50 flex-shrink-0">
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <h1
                  className={`font-display text-2xl md:text-3xl font-medium tracking-wider transition-colors ${
                    isScrolled ? 'text-diala-green' : 'text-diala-cream'
                  }`}
                >
                  Diala
                </h1>
                <p
                  className={`text-[10px] tracking-[0.3em] uppercase transition-colors ${
                    isScrolled ? 'text-diala-gold' : 'text-diala-gold/80'
                  }`}
                >
                  Lebanese
                </p>
              </motion.div>
            </a>

            {/* Right - Nav Links + CTA (Desktop) */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.slice(2).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`nav-link text-xs ${
                    isScrolled
                      ? 'text-diala-green hover:text-diala-gold'
                      : 'text-diala-cream/90 hover:text-diala-gold'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#visit"
                className={`text-xs py-2.5 px-5 rounded-full font-medium tracking-wider uppercase transition-all duration-300 ${
                  isScrolled
                    ? 'bg-diala-green text-diala-cream hover:bg-diala-gold'
                    : 'bg-diala-gold text-diala-cream hover:bg-diala-cream hover:text-diala-green'
                }`}
              >
                Visit
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden relative z-50 p-2 rounded-xl transition-colors ${
                isMobileMenuOpen
                  ? 'text-diala-cream'
                  : isScrolled
                  ? 'text-diala-green'
                  : 'text-diala-cream'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-diala-green lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6 px-8"
            >
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-3xl text-diala-cream hover:text-diala-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#visit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 bg-diala-gold text-diala-cream py-4 px-10 rounded-full font-medium tracking-wider uppercase"
              >
                Visit Diala
              </motion.a>

              {/* Contact info in mobile menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-10 flex flex-col items-center gap-3 text-diala-cream/60 text-sm"
              >
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span>Dubai, UAE</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} />
                  <span>Walk-ins Welcome</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
