import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroBanner = () => (
  <section className="relative gradient-hero overflow-hidden">
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
    </div>

    <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wider uppercase">New Collection 2026</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight mb-6">
            Discover Your <span className="text-gradient">Radiant</span> Style
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Curated luxury fashion and accessories that make you shine. Explore our latest collection of elegant pieces.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop" className="gradient-button px-8 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/shop" className="px-8 py-3 rounded-full font-semibold text-sm border-2 border-primary/30 text-primary hover:bg-primary/5 transition-all inline-flex items-center gap-2">
              View Collection
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroBanner;
