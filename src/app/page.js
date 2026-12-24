import Hero from '@/app/components/home/Hero';
import CategorySection from '@/app/components/home/CategorySection';
import WhyChooseUs from './components/home/WhyChooseUs';
import CTASection from './components/home/CTASection';
import NewsletterSection from './components/home/NewsletterSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <WhyChooseUs />
      <CTASection />
      <NewsletterSection />
    </main>
  );
}
