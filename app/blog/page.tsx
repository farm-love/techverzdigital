import BlogSection from '@/components/blog/BlogSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & Insights | TechVerz Digital Agency',
  description: 'Expert tips, industry insights, and digital marketing strategies from the TechVerz team.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background pt-20">
      <BlogSection />
    </main>
  );
}

