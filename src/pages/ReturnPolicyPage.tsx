import { motion } from 'framer-motion';

const ReturnPolicyPage = () => (
  <div className="container mx-auto px-4 py-12 max-w-3xl">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold mb-8">Return & Refund Policy</h1>
      <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">1. Return Window</h2>
          <p>You may return most items within 14 days of delivery for a full refund or exchange. Items must be unworn, unwashed, and in their original packaging with all tags attached.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">2. Non-Returnable Items</h2>
          <p>The following items cannot be returned: intimate apparel, earrings (for hygiene reasons), personalized/customized items, items marked as "Final Sale," and gift cards.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">3. How to Initiate a Return</h2>
          <p>To initiate a return, contact us via WhatsApp or email with your order number. Our team will provide you with return instructions and a return authorization.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">4. Refund Processing</h2>
          <p>Once we receive and inspect your returned item, we will process your refund within 5-7 business days. Refunds will be issued to the original payment method or as store credit, based on your preference.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">5. Exchanges</h2>
          <p>If you would like to exchange an item for a different size or color, please contact us. Exchanges are subject to availability.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">6. Damaged or Defective Items</h2>
          <p>If you receive a damaged or defective item, please contact us within 48 hours of delivery with photos of the damage. We will arrange a replacement or full refund at no additional cost.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">7. Return Shipping</h2>
          <p>Return shipping costs are the responsibility of the customer unless the return is due to our error (wrong item, defective product). We recommend using a trackable shipping method.</p>
        </section>
      </div>
    </motion.div>
  </div>
);

export default ReturnPolicyPage;
