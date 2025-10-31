'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Play, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const portfolioItems = [
  {
    id: 1,
    title: 'TechStartup Brand Launch',
    category: 'Branding & Marketing',
    client: 'InnovateLabs',
    description: 'Complete brand identity and digital marketing campaign that generated 500% ROI in 3 months.',
    results: {
      metric1: '500% ROI',
      metric2: '2M+ Reach',
      metric3: '15K Conversions',
    },
    image: '/portfolio/project1.jpg',
    gradient: 'from-primary to-secondary',
    featured: true,
  },
  {
    id: 2,
    title: 'E-commerce Growth Campaign',
    category: 'Performance Marketing',
    client: 'ShopPro',
    description: 'Data-driven growth strategy that scaled monthly revenue from $50K to $500K.',
    results: {
      metric1: '10x Revenue',
      metric2: '$500K MRR',
      metric3: '65% Conversion',
    },
    image: '/portfolio/project2.jpg',
    gradient: 'from-accent-pink to-accent-purple',
    featured: true,
  },
  {
    id: 3,
    title: 'Social Media Viral Campaign',
    category: 'Content & Social',
    client: 'TrendSetters',
    description: 'Instagram and TikTok campaign that reached 10M+ users organically.',
    results: {
      metric1: '10M Views',
      metric2: '500K Followers',
      metric3: '8% Engagement',
    },
    image: '/portfolio/project3.jpg',
    gradient: 'from-accent-cyan to-secondary',
    featured: false,
  },
  {
    id: 4,
    title: 'Website Redesign & Development',
    category: 'Web Development',
    client: 'FinanceHub',
    description: 'Modern, high-performance website that increased conversions by 250%.',
    results: {
      metric1: '250% Conversions',
      metric2: '0.8s Load Time',
      metric3: '95 Lighthouse',
    },
    image: '/portfolio/project4.jpg',
    gradient: 'from-accent-purple to-primary',
    featured: false,
  },
  {
    id: 5,
    title: 'Video Production Series',
    category: 'Video & Content',
    client: 'CreativeCo',
    description: 'Award-winning video series that became the #1 campaign in their industry.',
    results: {
      metric1: '5M+ Views',
      metric2: '3 Awards',
      metric3: '15% CTR',
    },
    image: '/portfolio/project5.jpg',
    gradient: 'from-secondary to-accent-cyan',
    featured: false,
  },
  {
    id: 6,
    title: 'SEO Transformation',
    category: 'SEO & SEM',
    client: 'LocalBiz',
    description: 'Complete SEO overhaul that dominated local search rankings.',
    results: {
      metric1: '#1 Rankings',
      metric2: '400% Traffic',
      metric3: '12K Leads',
    },
    image: '/portfolio/project6.jpg',
    gradient: 'from-accent-pink to-accent-cyan',
    featured: false,
  },
];

const categories = ['All', 'Branding & Marketing', 'Performance Marketing', 'Content & Social', 'Web Development', 'Video & Content', 'SEO & SEM'];

function PortfolioCard({ item, index }: { item: typeof portfolioItems[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-3xl ${item.featured ? 'md:col-span-2 md:row-span-2' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glass-card h-full min-h-[400px] relative overflow-hidden">
        {/* Background Image Placeholder */}
        <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-20`} />
        
        {/* Play Button for Video Projects */}
        {item.category.includes('Video') && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: isHovered ? 1 : 0 }}
            className="absolute inset-0 flex items-center justify-center z-20"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Play className="w-10 h-10 text-white ml-1" />
            </div>
          </motion.div>
        )}

        {/* Overlay */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10"
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-between p-8">
          {/* Top */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block"
            >
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold border border-white/20">
                {item.category}
              </span>
            </motion.div>
            
            {item.featured && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block ml-2"
              >
                <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${item.gradient} text-white text-xs font-semibold`}>
                  Featured
                </span>
              </motion.div>
            )}
          </div>

          {/* Bottom */}
          <motion.div
            animate={{
              y: isHovered ? 0 : 20,
              opacity: isHovered ? 1 : 0.9,
            }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-sm text-accent-cyan mb-2">{item.client}</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-text-secondary mb-6 line-clamp-2">{item.description}</p>

            {/* Results */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <div className={`text-xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                  {item.results.metric1}
                </div>
                <div className="text-xs text-text-muted">Growth</div>
              </div>
              <div>
                <div className={`text-xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                  {item.results.metric2}
                </div>
                <div className="text-xs text-text-muted">Results</div>
              </div>
              <div>
                <div className={`text-xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                  {item.results.metric3}
                </div>
                <div className="text-xs text-text-muted">Impact</div>
              </div>
            </div>

            {/* View Case Study Link */}
            <motion.div
              animate={{
                x: isHovered ? 0 : -10,
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href={`/portfolio/${item.id}`}
                className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300"
              >
                View Case Study
                <ExternalLink className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-br ${item.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`} />
      </div>
    </motion.div>
  );
}

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-background to-brand" id="portfolio">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full bg-accent-cyan/10 text-accent-cyan text-sm font-semibold border border-accent-cyan/20">
              Our Work
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Success Stories</span>
            <br />
            <span className="gradient-text">That Inspire</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-12">
            Real results for real businesses. Explore our portfolio of award-winning campaigns
            and transformative digital experiences.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent-pink text-white glow-effect'
                    : 'glass-card text-text-secondary hover:text-white hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid - Masonry Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredItems.map((item, index) => (
            <PortfolioCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 glass-card rounded-full text-white font-semibold text-lg hover:scale-105 transition-all duration-300 group"
          >
            View Full Portfolio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

