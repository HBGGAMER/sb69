import { motion } from 'framer-motion';

const PrivacyPage = () => (
  <div className="container mx-auto px-4 py-12 max-w-3xl">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-3xl font-display font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-sm max-w-none space-y-6 text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">1. Information We Collect</h2>
          <p>We collect personal information you provide during account creation and checkout, including your name, email address, phone number, and shipping address. We also store your order history and preferences locally on your device.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">2. How We Use Your Information</h2>
          <p>Your information is used to process orders, provide customer support, send order confirmations and updates, and improve our services. We do not sell or share your personal data with third parties for marketing purposes.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">3. Data Storage</h2>
          <p>Your data is stored locally on your browser using localStorage technology. This means your data stays on your device and is not transmitted to external servers unless required for order processing.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">4. Cookies</h2>
          <p>We may use cookies and similar technologies to enhance your browsing experience. You can adjust your browser settings to decline cookies, though some features may not function properly.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">5. Data Security</h2>
          <p>We implement reasonable measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information. You can manage your account data through your profile page or by contacting us directly.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">7. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-foreground">8. Contact Us</h2>
          <p>If you have any questions about this privacy policy, please contact us at shineboutique786@gmail.com.</p>
        </section>
      </div>
    </motion.div>
  </div>
);

export default PrivacyPage;
