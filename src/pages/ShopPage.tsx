import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';
import { useState } from 'react';

const ShopPage = () => {
  const { products, categories } = useStore();
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <div className="container mx-auto px-4 py-10">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-display font-bold text-center mb-8"
      >
        Shop All
      </motion.h1>

      <div className="flex justify-center gap-2 mb-10 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === 'all' ? 'gradient-button' : 'bg-muted text-muted-foreground hover:bg-accent'
          }`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.slug)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === cat.slug ? 'gradient-button' : 'bg-muted text-muted-foreground hover:bg-accent'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-20">No products found in this category.</p>
      )}
    </div>
  );
};

export default ShopPage;
