import PricingSection from '@/components/pricing/PricingSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing & Packages | TechVerz Digital Agency',
  description: 'Transparent pricing for our digital marketing services. Choose the package that fits your business needs.',
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background pt-20">
      <PricingSection />
    </main>
  );
}

