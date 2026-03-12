import { motion } from 'framer-motion';

const ShippingPolicyPage = () => (
  <div className="container mx-auto px-4 py-12 max-w-3xl">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold mb-8">Shipping Policy</h1>
      <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">1. Processing Time</h2>
          <p>Orders are typically processed within 1-2 business days after confirmation. During peak seasons or sales, processing may take up to 3-4 business days.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">2. Shipping Methods & Delivery Times</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Standard Shipping:</strong> 5-7 business days — Free on all orders</li>
            <li><strong>Express Shipping:</strong> 2-3 business days — $9.99</li>
            <li><strong>Same-Day Delivery:</strong> Available in select areas — $14.99</li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">3. Order Tracking</h2>
          <p>Once your order is shipped, you can track your order status through your profile page on our website. Order statuses include: Order Confirmed, Getting Packed, On The Way, and Delivered.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">4. Shipping Areas</h2>
          <p>We currently ship nationwide. International shipping is not available at this time. We are working to expand our delivery reach.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">5. Delivery Issues</h2>
          <p>If your package is lost, delayed, or damaged during shipping, please contact us immediately. We will work with the shipping carrier to resolve the issue and ensure you receive your order.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">6. Address Accuracy</h2>
          <p>Please ensure your shipping address is accurate and complete. We are not responsible for delays or lost packages due to incorrect address information provided by the customer.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">7. Contact Us</h2>
          <p>For shipping-related inquiries, reach out via our Contact Us page or WhatsApp. We're happy to help!</p>
        </section>
      </div>
    </motion.div>
  </div>
);

export default ShippingPolicyPage;
