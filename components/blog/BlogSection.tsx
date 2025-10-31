'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, TrendingUp, Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: '10 Social Media Trends That Will Dominate 2024',
    excerpt: 'Stay ahead of the curve with these emerging social media trends that every marketer needs to know about.',
    category: 'Social Media',
    author: 'Sarah Johnson',
    date: 'Oct 25, 2024',
    readTime: '8 min read',
    image: '/blog/post1.jpg',
    gradient: 'from-primary to-secondary',
    featured: true,
  },
  {
    id: 2,
    title: 'The Complete Guide to Video Marketing ROI',
    excerpt: 'Learn how to measure and maximize the return on investment from your video marketing campaigns.',
    category: 'Video Marketing',
    author: 'Michael Chen',
    date: 'Oct 22, 2024',
    readTime: '12 min read',
    image: '/blog/post2.jpg',
    gradient: 'from-accent-pink to-accent-purple',
    featured: true,
  },
  {
    id: 3,
    title: 'SEO in 2024: What Changed and What Stayed the Same',
    excerpt: 'A comprehensive look at the latest SEO algorithm updates and proven strategies that still work.',
    category: 'SEO',
    author: 'Emily Rodriguez',
    date: 'Oct 20, 2024',
    readTime: '10 min read',
    image: '/blog/post3.jpg',
    gradient: 'from-accent-cyan to-secondary',
    featured: false,
  },
  {
    id: 4,
    title: 'How We Generated 500% ROI for Our Client',
    excerpt: 'A deep dive into the strategy and tactics we used to achieve exceptional results for InnovateLabs.',
    category: 'Case Study',
    author: 'David Park',
    date: 'Oct 18, 2024',
    readTime: '15 min read',
    image: '/blog/post4.jpg',
    gradient: 'from-accent-purple to-primary',
    featured: false,
  },
  {
    id: 5,
    title: 'Instagram Reels vs TikTok: Which Platform is Right for You?',
    excerpt: 'Compare the two leading short-form video platforms and choose the best one for your brand.',
    category: 'Social Media',
    author: 'Jennifer Lee',
    date: 'Oct 15, 2024',
    readTime: '7 min read',
    image: '/blog/post5.jpg',
    gradient: 'from-secondary to-accent-cyan',
    featured: false,
  },
  {
    id: 6,
    title: 'The Psychology Behind Viral Content',
    excerpt: 'Understand the psychological triggers that make content go viral and how to apply them.',
    category: 'Content Marketing',
    author: 'Robert Williams',
    date: 'Oct 12, 2024',
    readTime: '9 min read',
    image: '/blog/post6.jpg',
    gradient: 'from-accent-pink to-accent-cyan',
    featured: false,
  },
];

const categories = ['All', 'Social Media', 'SEO', 'Video Marketing', 'Content Marketing', 'Case Study'];

function BlogCard({ post, index }: { post: typeof blogPosts[0]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group ${post.featured ? 'md:col-span-2' : ''}`}
    >
      <Link href={`/blog/${post.id}`}>
        <div className="glass-card rounded-3xl overflow-hidden h-full hover:scale-[1.02] transition-transform duration-300">
          {/* Image Placeholder */}
          <div className={`relative h-64 bg-gradient-to-br ${post.gradient} opacity-30`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <TrendingUp className="w-20 h-20 text-white opacity-50" />
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Category & Date */}
            <div className="flex items-center gap-4 mb-4">
              <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${post.gradient} text-white text-xs font-semibold`}>
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-text-muted text-sm">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-2 text-text-muted text-sm">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-text-secondary mb-6">{post.excerpt}</p>

            {/* Author & CTA */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${post.gradient} flex items-center justify-center text-white font-bold`}>
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{post.author}</p>
                  <p className="text-text-muted text-xs">Author</p>
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-semibold border border-accent-purple/20">
              Insights & Resources
            </span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Marketing Insights</span>
            <br />
            <span className="gradient-text">& Expert Tips</span>
          </h1>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-12">
            Stay updated with the latest digital marketing trends, strategies, and insights from our team of experts.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 glass-card rounded-full text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>
          </div>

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

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 rounded-3xl text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Get Marketing Tips in Your Inbox</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for weekly insights, industry trends, and exclusive resources.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 glass rounded-full text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary via-accent-pink to-accent-cyan rounded-full text-white font-semibold glow-effect"
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

