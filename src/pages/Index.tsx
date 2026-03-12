import HeroBanner from '@/components/HeroBanner';
import ProductSection from '@/components/ProductSection';
import TailoringBanner from '@/components/TailoringBanner';

const Index = () => (
  <div>
    <HeroBanner />
    <ProductSection title="✨ Featured Collection" subtitle="Handpicked pieces you'll love" category="featured" />
    <ProductSection title="New Arrivals" subtitle="Fresh styles just landed" category="new-arrivals" />
    <TailoringBanner />
    <ProductSection title="Bestsellers" subtitle="Our most loved pieces" category="bestsellers" />
    <ProductSection title="On Sale" subtitle="Beautiful pieces at amazing prices" category="discounted" />
  </div>
);

export default Index;
