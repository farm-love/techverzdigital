'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Users, Target, Calendar, Tag, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// Mock data - in production, this would come from a database/API
const caseStudies: any = {
  '1': {
    title: 'TechStartup Brand Launch',
    client: 'InnovateLabs',
    category: 'Branding & Marketing',
    duration: '3 months',
    services: ['Brand Strategy', 'Social Media Marketing', 'Content Creation', 'Paid Advertising'],
    challenge: 'InnovateLabs was a new technology startup with an innovative product but zero brand presence. They needed to establish market credibility, generate awareness, and acquire their first 1000 customers within 3 months before their Series A funding round.',
    solution: 'We developed a comprehensive brand identity from scratch, including logo design, brand guidelines, and messaging framework. Our team created a multi-channel launch campaign combining organic social media, influencer partnerships, and targeted paid advertising. We produced 50+ pieces of content including blog articles, social posts, and video explainers.',
    results: [
      { metric: '500% ROI', description: 'Return on marketing investment' },
      { metric: '2M+ Reach', description: 'Organic and paid impressions' },
      { metric: '15K Leads', description: 'Qualified customer conversions' },
      { metric: '1,200', description: 'First customers acquired' },
    ],
    testimonial: {
      quote: 'TechVerz transformed our entire digital presence. Their strategic approach and creative execution led to a 500% increase in our ROI within just 3 months. We exceeded our customer acquisition goals and secured our Series A funding!',
      author: 'Sarah Johnson',
      role: 'CEO, InnovateLabs',
    },
    images: ['/portfolio/case1-1.jpg', '/portfolio/case1-2.jpg', '/portfolio/case1-3.jpg'],
    gradient: 'from-primary to-secondary',
  },
  '2': {
    title: 'E-commerce Growth Campaign',
    client: 'ShopPro',
    category: 'Performance Marketing',
    duration: '6 months',
    services: ['Performance Marketing', 'Conversion Optimization', 'Email Marketing', 'Analytics'],
    challenge: 'ShopPro was a mid-sized e-commerce store struggling with declining sales and high customer acquisition costs. Their monthly revenue had plateaued at $50K with a 2% conversion rate. They needed a complete marketing transformation to scale profitably.',
    solution: 'We implemented a data-driven growth strategy focusing on conversion rate optimization, customer retention, and marketing automation. Our team rebuilt their entire funnel, implemented advanced analytics tracking, created personalized email sequences, and optimized their paid advertising campaigns across Google and Meta platforms.',
    results: [
      { metric: '10x Revenue', description: 'Monthly revenue growth' },
      { metric: '$500K MRR', description: 'Monthly recurring revenue' },
      { metric: '65% Conversion', description: 'Increase in conversion rate' },
      { metric: '45% Lower CPA', description: 'Customer acquisition cost reduction' },
    ],
    testimonial: {
      quote: 'Working with TechVerz was a game-changer. Their data-driven approach and creative campaigns helped us scale from $50K to $500K monthly revenue. The team is professional, responsive, and delivers exceptional results.',
      author: 'Michael Chen',
      role: 'Marketing Director, ShopPro',
    },
    images: ['/portfolio/case2-1.jpg', '/portfolio/case2-2.jpg', '/portfolio/case2-3.jpg'],
    gradient: 'from-accent-pink to-accent-purple',
  },
  // Add more case studies as needed
};

export default function CaseStudyDetail({ caseId }: { caseId: string }) {
  const [caseStudy, setCaseStudy] = useState<any>(null);

  useEffect(() => {
    // In production, fetch from API
    setCaseStudy(caseStudies[caseId] || caseStudies['1']);
  }, [caseId]);

  if (!caseStudy) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-white">Loading...</div>
    </div>;
  }

  return (
    <div className="relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-20">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className={`px-4 py-2 rounded-full bg-gradient-to-r ${caseStudy.gradient} text-white text-sm font-semibold`}>
              {caseStudy.category}
            </span>
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <Calendar className="w-4 h-4" />
              {caseStudy.duration}
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-white">{caseStudy.title}</span>
          </h1>
          
          <p className="text-2xl text-primary font-semibold mb-8">{caseStudy.client}</p>

          <div className="flex flex-wrap gap-2">
            {caseStudy.services.map((service: string, index: number) => (
              <div key={index} className="px-3 py-1 glass rounded-full text-sm text-text-secondary flex items-center gap-2">
                <Tag className="w-3 h-3" />
                {service}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Results Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {caseStudy.results.map((result: any, index: number) => (
            <div key={index} className="glass-card p-6 rounded-2xl text-center">
              <div className={`text-4xl font-bold gradient-text mb-2`}>{result.metric}</div>
              <div className="text-sm text-text-secondary">{result.description}</div>
            </div>
          ))}
        </motion.div>

        {/* Challenge Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-8 md:p-12 rounded-3xl mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">The Challenge</h2>
          </div>
          <p className="text-text-secondary text-lg leading-relaxed">{caseStudy.challenge}</p>
        </motion.div>

        {/* Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card p-8 md:p-12 rounded-3xl mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-pink to-accent-purple flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Our Solution</h2>
          </div>
          <p className="text-text-secondary text-lg leading-relaxed">{caseStudy.solution}</p>
        </motion.div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="glass-card p-8 md:p-12 rounded-3xl mb-16"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${caseStudy.gradient} flex items-center justify-center text-white text-2xl font-bold flex-shrink-0`}>
              {caseStudy.testimonial.author.charAt(0)}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">{caseStudy.testimonial.author}</h3>
              <p className="text-text-muted">{caseStudy.testimonial.role}</p>
            </div>
          </div>
          
          <blockquote className="text-xl text-text-secondary italic leading-relaxed border-l-4 border-primary pl-6">
            "{caseStudy.testimonial.quote}"
          </blockquote>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center glass-card p-12 rounded-3xl"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready for Similar Results?</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business achieve extraordinary growth with our proven strategies.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary via-accent-pink to-accent-cyan rounded-full text-white font-semibold text-lg inline-flex items-center gap-2 glow-effect"
            >
              Start Your Project
              <ExternalLink className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

