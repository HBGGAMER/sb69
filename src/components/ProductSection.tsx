import { useStore } from '@/context/StoreContext';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

const ProductSection = ({ title, subtitle, category }: { title: string; subtitle: string; category: string }) => {
  const { products } = useStore();
  const filtered = category === 'featured'
    ? products.filter(p => p.featured)
    : products.filter(p => p.category === category);

  if (filtered.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground mt-2">{subtitle}</p>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {filtered.slice(0, 4).map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
