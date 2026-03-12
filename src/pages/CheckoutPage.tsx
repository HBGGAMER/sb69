import { useStore } from '@/context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { CustomerInfo } from '@/types';
import { MessageCircle, X } from 'lucide-react';

const CheckoutPage = () => {
  const { cart, cartTotal, cartDiscount, cartFinalTotal, appliedCoupon, placeOrder } = useStore();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod');
  const [showOnlineModal, setShowOnlineModal] = useState(false);
  const [form, setForm] = useState<CustomerInfo>({
    fullName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: '',
  });

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (field: keyof CustomerInfo, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'online') {
      setShowOnlineModal(true);
      return;
    }
    const trimmed = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v.trim()])
    ) as CustomerInfo;
    if (Object.values(trimmed).some(v => !v)) {
      toast.error('Please fill all fields');
      return;
    }
    const order = placeOrder(trimmed);
    toast.success(`Order ${order.id} placed successfully!`);
    navigate('/');
  };

  const fields: { key: keyof CustomerInfo; label: string; type?: string }[] = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'address', label: 'Street Address' },
    { key: 'city', label: 'City' },
    { key: 'state', label: 'State' },
    { key: 'zipCode', label: 'ZIP Code' },
  ];

  return (
    <>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-display font-bold mb-8">
          Checkout
        </motion.h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Shipping Information</h2>
          </div>

          {fields.map(f => (
            <div key={f.key} className={f.key === 'address' ? 'md:col-span-2' : ''}>
              <label className="text-sm font-medium text-foreground mb-1 block">{f.label}</label>
              <input
                type={f.type || 'text'}
                value={form[f.key]}
                onChange={e => handleChange(f.key, e.target.value)}
                required
                maxLength={200}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          ))}

          {/* Payment */}
          <div className="md:col-span-2 mt-4">
            <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`flex-1 p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                  paymentMethod === 'cod' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground'
                }`}
              >
                💵 Cash on Delivery
              </button>
              <button
                type="button"
                onClick={() => { setPaymentMethod('online'); setShowOnlineModal(true); }}
                className={`flex-1 p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                  paymentMethod === 'online' ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground'
                }`}
              >
                💳 Online Payment
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="md:col-span-2 gradient-card rounded-xl p-6 shadow-card mt-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹${cartTotal.toFixed(2)}</span></div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-primary"><span>Discount ({appliedCoupon?.code})</span><span>-${cartDiscount.toFixed(2)}</span></div>
              )}
              <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
                <span>Total</span><span className="text-primary">₹${cartFinalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <button type="submit" className="w-full gradient-button py-3 rounded-full font-semibold text-sm mt-2">
              Place Order
            </button>
          </div>
        </form>
      </div>

      {/* Online Payment Modal */}
      <AnimatePresence>
        {showOnlineModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4"
            onClick={() => { setShowOnlineModal(false); setPaymentMethod('cod'); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-background rounded-2xl p-8 max-w-md w-full shadow-elevated text-center"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => { setShowOnlineModal(false); setPaymentMethod('cod'); }} className="absolute top-4 right-4 text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-display font-bold mb-2">Online Payment Unavailable</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Online payments are currently not accepted. Please contact us via WhatsApp for assistance.
              </p>
              <a
                href="https://wa.me/918639013667?text=Hi%2C%20I%20need%20help%20with%20payment%20for%20my%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-button px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <button
                onClick={() => { setShowOnlineModal(false); setPaymentMethod('cod'); }}
                className="block mx-auto mt-4 text-sm text-muted-foreground hover:text-primary"
              >
                Use Cash on Delivery instead
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CheckoutPage;
