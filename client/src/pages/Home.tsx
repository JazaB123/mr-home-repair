import { Helmet } from 'react-helmet-async';
import { HeroSlider } from '@/components/home/HeroSlider';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';
import { GalleryCTA } from '@/components/home/GalleryCTA';
import { ReviewsSlider } from '@/components/home/ReviewsSlider';

export function Home() {
  return (
    <>
      <Helmet>
        <title>Mr Home Repair – Quality Home Renovations in Johannesburg</title>
        <meta
          name="description"
          content="Family-run construction specialists in Wynberg, Johannesburg. Over 25 years of experience in home renovations, building alterations and construction projects."
        />
      </Helmet>

      <HeroSlider />
      <WhyChooseUs />
      <ServicesShowcase />
      <GalleryCTA />
      <ReviewsSlider />
    </>
  );
}
