import { Instagram, Facebook, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-diala-charcoal py-12 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl text-diala-cream mb-2">
              Diala
            </h3>
            <p className="text-diala-cream/50 text-sm">
              Authentic Lebanese Hospitality
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-diala-gold/30 flex items-center justify-center text-diala-gold hover:bg-diala-gold hover:text-diala-cream transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-diala-gold/30 flex items-center justify-center text-diala-gold hover:bg-diala-gold hover:text-diala-cream transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-diala-gold/30 flex items-center justify-center text-diala-gold hover:bg-diala-gold hover:text-diala-cream transition-all duration-300"
              aria-label="Location"
            >
              <MapPin size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-diala-cream/40 text-sm">
            © {new Date().getFullYear()} Diala. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
