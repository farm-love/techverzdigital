import { ServicesHero } from '@/components/services/ServicesHero';
import { ServiceCards } from '@/components/services/ServiceCards';
import { ServiceProcess } from '@/components/services/ServiceProcess';
import { ServicePricing } from '@/components/services/ServicePricing';
import { CTASection } from '@/components/sections/CTASection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | TechVerz Digital Agency',
  description: 'Comprehensive digital marketing services including photo editing, video editing, reels creation, social media management, ad campaigns, and SEO marketing.',
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCards />
      <ServiceProcess />
      <ServicePricing />
      <CTASection />
    </>
  );
}

