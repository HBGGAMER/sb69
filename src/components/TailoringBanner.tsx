import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, ArrowRight } from 'lucide-react';

const TailoringBanner = () => (
  <section className="container mx-auto px-4 py-12">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl gradient-hero p-8 md:p-12"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
          <Scissors className="w-3.5 h-3.5" />
          NOW AVAILABLE
        </div>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
          Custom Tailoring & Stitching Services
        </h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          Get bespoke outfits tailored to your exact measurements. From bridal wear to everyday fashion, our expert tailors craft perfection.
        </p>
        <Link
          to="/tailoring"
          className="gradient-button px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
        >
          Explore Tailoring <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  </section>
);

export default TailoringBanner;
