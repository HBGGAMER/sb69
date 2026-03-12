import { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { MessageCircle, Send, Phone, Mail, MapPin } from 'lucide-react';

const ContactPage = () => {
  const { submitContactMessage } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    if (!trimmed.name || !trimmed.phone || !trimmed.email || !trimmed.message) {
      toast.error('Please fill all fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      toast.error('Please enter a valid email');
      return;
    }
    submitContactMessage(trimmed);
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">Contact Us</h1>
        <p className="text-muted-foreground text-center mb-12">We'd love to hear from you. Get in touch!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="gradient-card rounded-2xl p-6 shadow-card">
            <h2 className="text-lg font-display font-bold mb-4">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Name</label>
                <input
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  maxLength={100}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Mobile Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  maxLength={20}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="+91 8639013667"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  maxLength={255}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  maxLength={1000}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button type="submit" className="w-full gradient-button py-3 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & WhatsApp */}
          <div className="space-y-6">
            <div className="gradient-card rounded-2xl p-6 shadow-card">
              <h2 className="text-lg font-display font-bold mb-4">Get In Touch</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 8639013667</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Email</p>
                    <p className="text-sm text-muted-foreground">shineboutique786@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Address</p>
                    <p className="text-sm text-muted-foreground">123 Fashion Street, Suite 100<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/918639013667?text=Hi%2C%20I%20have%20a%20question%20about%20Shine%20Boutique"
              target="_blank"
              rel="noopener noreferrer"
              className="block gradient-card rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg group-hover:text-primary transition-colors">Chat on WhatsApp</h3>
                  <p className="text-sm text-muted-foreground">Quick responses, real-time support</p>
                </div>
              </div>
            </a>

            <div className="gradient-card rounded-2xl p-6 shadow-card">
              <h3 className="font-display font-bold mb-2">Business Hours</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Monday – Friday: 9:00 AM – 7:00 PM</p>
                <p>Saturday: 10:00 AM – 5:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
