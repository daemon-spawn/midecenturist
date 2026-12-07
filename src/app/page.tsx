import { Hero } from '@/components/home/Hero';
import { AboutIntro } from '@/components/home/AboutIntro';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { CategoryScroller } from '@/components/home/CategoryScroller';
import { StoryBand } from '@/components/home/StoryBand';
import { SoldTeaser } from '@/components/home/SoldTeaser';
import { Newsletter } from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <FeaturedProducts />
      <CategoryScroller />
      <StoryBand />
      <SoldTeaser />
      <Newsletter />
    </>
  );
}
