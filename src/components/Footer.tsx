import { Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-muted/50 border-t border-border mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-lg font-display font-bold text-gradient">Shine Boutique</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Curated luxury fashion & accessories for the modern woman.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <Link to="/shop" className="hover:text-primary transition-colors">Shop All</Link>
            <Link to="/tailoring" className="hover:text-primary transition-colors">Tailoring Services</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
            <Link to="/cart" className="hover:text-primary transition-colors">Cart</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Policies</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/return-policy" className="hover:text-primary transition-colors">Return & Refund Policy</Link>
            <Link to="/shipping-policy" className="hover:text-primary transition-colors">Shipping Policy</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-foreground">Contact</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>shineboutique786@gmail.com</p>
            <p>+91 8639013667</p>
            <a
              href="https://wa.me/918639013667"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-primary hover:underline"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
        Made with <Heart className="w-3 h-3 text-primary fill-primary" /> by Shine Boutique
      </div>
    </div>
  </footer>
);

export default Footer;
