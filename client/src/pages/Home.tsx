import { Helmet } from 'react-helmet-async';
import { HeroSlider } from '@/components/home/HeroSlider';
import { MarqueeTicker } from '@/components/home/MarqueeTicker';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { StatsCounter } from '@/components/home/StatsCounter';
import { TrustBadges } from '@/components/home/TrustBadges';
import { WhatWeDo } from '@/components/home/WhatWeDo';
import { GalleryCTA } from '@/components/home/GalleryCTA';
import { ReviewsSlider } from '@/components/home/ReviewsSlider';

export function Home() {
  return (
    <>
      <Helmet>
        <title>Mr Home Repair – Quality Home Renovations in Johannesburg</title>
        <meta
          name="description"
          content="Family-run construction specialists in Bramley, Johannesburg. Over 20 years of experience in home renovations, building alterations and construction projects."
        />
      </Helmet>

      <HeroSlider />
      <MarqueeTicker />
      <WhyChooseUs />
      <StatsCounter />
      <TrustBadges />
      <WhatWeDo />
      <GalleryCTA />
      <ReviewsSlider />
    </>
  );
}
