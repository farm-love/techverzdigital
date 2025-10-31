import { AboutHero } from '@/components/about/AboutHero';
import { AboutStory } from '@/components/about/AboutStory';
import { TeamSection } from '@/components/about/TeamSection';
import { ValuesSection } from '@/components/about/ValuesSection';
import { CTASection } from '@/components/sections/CTASection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | TechVerz Digital Agency',
  description: 'Learn about TechVerz Digital Agency - our story, mission, values, and the team behind your digital success.',
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <ValuesSection />
      <TeamSection />
      <CTASection />
    </>
  );
}

