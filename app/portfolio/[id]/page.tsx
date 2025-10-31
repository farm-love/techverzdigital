import CaseStudyDetail from '@/components/portfolio/CaseStudyDetail';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Study | TechVerz Digital Agency',
  description: 'Explore our successful digital marketing campaigns and the results we achieved for our clients.',
};

export default function CaseStudyPage({ params }: { params: { id: string } }) {
  return (
    <main className="min-h-screen bg-background pt-20">
      <CaseStudyDetail caseId={params.id} />
    </main>
  );
}

