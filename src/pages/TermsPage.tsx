import { motion } from 'framer-motion';

const TermsPage = () => (
  <div className="container mx-auto px-4 py-12 max-w-3xl">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold mb-8">Terms of Service</h1>
      <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p>By accessing and using Shine Boutique's website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">2. Use of Website</h2>
          <p>You agree to use this website only for lawful purposes. You must not use this website in any way that could damage, disable, or impair the website or interfere with any other party's use of the website.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">3. Product Information</h2>
          <p>We strive to provide accurate product descriptions, pricing, and images. However, we do not warrant that product descriptions or other content are accurate, complete, or current. Prices are subject to change without notice.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">4. Orders & Payment</h2>
          <p>All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order. Payment must be made through the available payment methods at checkout. Currently, we accept Cash on Delivery (COD).</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">5. Account Responsibility</h2>
          <p>If you create an account, you are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">6. Intellectual Property</h2>
          <p>All content on this website, including text, graphics, logos, images, and software, is the property of Shine Boutique and is protected by applicable copyright and trademark laws.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">7. Limitation of Liability</h2>
          <p>Shine Boutique shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of this website or products purchased through it.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">8. Changes to Terms</h2>
          <p>We reserve the right to update these terms at any time. Continued use of the website after changes constitutes acceptance of the updated terms.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">9. Contact</h2>
          <p>For questions regarding these terms, please contact us at shineboutique786@gmail.com or via our Contact Us page.</p>
        </section>
      </div>
    </motion.div>
  </div>
);

export default TermsPage;
