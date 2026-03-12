import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { motion } from 'framer-motion';

const ProductCard = ({ product, index = 0 }: { product: Product; index?: number }) => {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="gradient-card rounded-xl overflow-hidden shadow-card hover-scale">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {hasDiscount && (
              <span className="absolute top-3 left-3 gradient-button text-xs font-bold px-2 py-1 rounded-full">
                -{discountPercent}%
              </span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="absolute top-3 right-3 bg-gold text-gold-foreground text-xs font-bold px-2 py-1 rounded-full">
                Only {product.stock} left
              </span>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-bold text-primary">₹${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-xs text-muted-foreground line-through">${product.originalPrice!.toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
