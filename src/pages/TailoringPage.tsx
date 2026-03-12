import { motion } from 'framer-motion';
import { Scissors, MessageCircle, CheckCircle, Star } from 'lucide-react';

const TailoringPage = () => {
  const services = [
    { title: 'Custom Dress Stitching', desc: 'Get your dream dress tailored to your exact measurements and design preferences.' },
    { title: 'Alterations & Fitting', desc: 'Perfect fit guaranteed. We alter existing garments to fit you like a glove.' },
    { title: 'Bridal & Occasion Wear', desc: 'Bespoke bridal gowns and special occasion outfits crafted with love and precision.' },
    { title: 'Traditional & Ethnic Wear', desc: 'Custom-stitched traditional outfits with intricate embroidery and detailing.' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Scissors className="w-4 h-4" /> Premium Tailoring Services
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Custom <span className="text-gradient">Tailoring</span> & Stitching
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience the art of bespoke fashion. Our expert tailors bring your vision to life with precision, quality fabrics, and impeccable craftsmanship.
          </p>
        </div>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="gradient-card rounded-xl p-6 shadow-card"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="gradient-card rounded-2xl p-8 shadow-card mb-12">
          <h2 className="text-2xl font-display font-bold mb-6 text-center">Why Choose Our Tailoring?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Star className="w-5 h-5" />, title: 'Expert Craftsmanship', desc: '15+ years of tailoring experience' },
              { icon: <Scissors className="w-5 h-5" />, title: 'Premium Fabrics', desc: 'Finest materials sourced globally' },
              { icon: <CheckCircle className="w-5 h-5" />, title: 'Perfect Fit', desc: 'Guaranteed satisfaction with every stitch' },
            ].map(item => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
                  {item.icon}
                </div>
                <h4 className="font-semibold mb-1">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold mb-3">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6">Contact us on WhatsApp to discuss your custom tailoring needs, share your design ideas, and get a personalized quote.</p>
          <a
            href="https://wa.me/918639013667?text=Hi%2C%20I'm%20interested%20in%20your%20tailoring%20and%20stitching%20services.%20Can%20I%20get%20more%20details%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-button px-8 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp for Details
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default TailoringPage;
