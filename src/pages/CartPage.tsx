import { useStore } from '@/context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';

const CartPage = () => {
  const { cart, removeFromCart, updateCartQty, cartTotal, cartDiscount, cartFinalTotal, appliedCoupon, applyCoupon, removeCoupon } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = () => {
    if (applyCoupon(couponInput)) {
      toast.success('Coupon applied!');
      setCouponInput('');
    } else {
      toast.error('Invalid or inactive coupon code');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
        <h1 className="text-2xl font-display mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Add some beautiful items to get started.</p>
        <Link to="/shop" className="gradient-button px-8 py-3 rounded-full text-sm font-semibold inline-block">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-display font-bold mb-8">
        Shopping Cart
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, i) => (
            <motion.div
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="gradient-card rounded-xl p-4 shadow-card flex gap-4"
            >
              <Link to={`/product/${item.product.id}`} className="w-20 h-24 rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-foreground truncate">{item.product.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{item.selectedSize} · {item.selectedColor}</p>
                <p className="text-sm font-bold text-primary mt-1">₹${item.product.price.toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center bg-muted rounded-lg">
                    <button onClick={() => updateCartQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="p-1.5">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateCartQty(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="p-1.5">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <span className="font-bold text-foreground">₹${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="gradient-card rounded-xl p-6 shadow-card h-fit sticky top-20">
          <h2 className="text-lg font-display font-bold mb-4">Order Summary</h2>

          {/* Coupon */}
          <div className="mb-4">
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-primary/10 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">{appliedCoupon.code} (-{appliedCoupon.discountPercent}%)</span>
                </div>
                <button onClick={removeCoupon} className="text-xs text-destructive">Remove</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  placeholder="Coupon code"
                  className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button onClick={handleApplyCoupon} className="gradient-button px-4 py-2 rounded-lg text-xs font-semibold">Apply</button>
              </div>
            )}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">₹${cartTotal.toFixed(2)}</span>
            </div>
            {cartDiscount > 0 && (
              <div className="flex justify-between text-primary">
                <span>Discount</span>
                <span>-${cartDiscount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">₹${cartFinalTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full gradient-button mt-6 py-3 rounded-full font-semibold text-sm"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
