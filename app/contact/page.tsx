import { ContactHero } from '@/components/contact/ContactHero';
import ContactFormElite from '@/components/contact/ContactFormElite';
import ContactInfoElite from '@/components/contact/ContactInfoElite';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | TechVerz Digital Agency',
  description: 'Get in touch with TechVerz Digital Agency. Let\'s discuss how we can transform your brand\'s digital presence.',
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="py-32 relative bg-gradient-to-b from-background via-brand to-background">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <ContactInfoElite />
            <ContactFormElite />
          </div>
        </div>
      </div>
    </>
  );
}

