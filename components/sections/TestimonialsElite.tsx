'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Play } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStartup Inc.',
    image: '/testimonials/person1.jpg',
    rating: 5,
    text: 'TechVerz transformed our entire digital presence. Their strategic approach and creative execution led to a 500% increase in our ROI within just 3 months. Truly exceptional work!',
    results: '500% ROI Increase',
    gradient: 'from-primary to-secondary',
    hasVideo: true,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Marketing Director',
    company: 'GrowthHub',
    image: '/testimonials/person2.jpg',
    rating: 5,
    text: 'Working with TechVerz was a game-changer. Their data-driven approach and creative campaigns helped us scale from $50K to $500K monthly revenue. The team is professional, responsive, and delivers results.',
    results: '10x Revenue Growth',
    gradient: 'from-accent-pink to-accent-purple',
    hasVideo: false,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Founder',
    company: 'BrandForce',
    image: '/testimonials/person3.jpg',
    rating: 5,
    text: 'The best digital marketing agency we\'ve ever worked with. Their creative team produced content that went viral, reaching over 10M people organically. Highly recommend!',
    results: '10M+ Organic Reach',
    gradient: 'from-accent-cyan to-secondary',
    hasVideo: true,
  },
  {
    id: 4,
    name: 'David Park',
    role: 'VP of Marketing',
    company: 'InnovateLabs',
    image: '/testimonials/person4.jpg',
    rating: 5,
    text: 'TechVerz\'s expertise in both strategy and execution is unmatched. They helped us build a brand from scratch and achieve market leadership in under a year.',
    results: 'Market Leader in 1 Year',
    gradient: 'from-accent-purple to-primary',
    hasVideo: false,
  },
  {
    id: 5,
    name: 'Jennifer Lee',
    role: 'CMO',
    company: 'ScaleUp Co.',
    image: '/testimonials/person5.jpg',
    rating: 5,
    text: 'Outstanding results across all channels. Our website conversions increased by 250%, and our social media engagement skyrocketed. The ROI speaks for itself.',
    results: '250% Conversion Increase',
    gradient: 'from-secondary to-accent-cyan',
    hasVideo: false,
  },
  {
    id: 6,
    name: 'Robert Williams',
    role: 'Business Owner',
    company: 'LocalBiz',
    image: '/testimonials/person6.jpg',
    rating: 5,
    text: 'Their SEO expertise is incredible. We went from page 5 to #1 rankings for all our target keywords, resulting in 400% more organic traffic and thousands of qualified leads.',
    results: '#1 Search Rankings',
    gradient: 'from-accent-pink to-accent-cyan',
    hasVideo: true,
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group"
    >
      <div className="glass-card p-8 rounded-3xl h-full relative overflow-hidden">
        {/* Gradient border */}
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />

        {/* Quote Icon */}
        <div className="relative z-10">
          <Quote className="w-12 h-12 text-primary/30 mb-4" />

          {/* Rating */}
          <div className="flex gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 + i * 0.1 }}
              >
                <Star className="w-5 h-5 fill-accent-pink text-accent-pink" />
              </motion.div>
            ))}
          </div>

          {/* Testimonial Text */}
          <p className="text-text-secondary mb-6 leading-relaxed text-lg">
            "{testimonial.text}"
          </p>

          {/* Results Badge */}
          <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${testimonial.gradient} text-white text-sm font-semibold mb-6`}>
            ✨ {testimonial.results}
          </div>

          {/* Author Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              {/* Avatar Placeholder */}
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-xl font-bold`}>
                {testimonial.name.charAt(0)}
              </div>
              
              {/* Video Play Button */}
              {testimonial.hasVideo && (
                <motion.div
                  animate={{
                    scale: isHovered ? 1.2 : 1,
                  }}
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-accent-pink flex items-center justify-center cursor-pointer glow-effect-pink"
                >
                  <Play className="w-3 h-3 text-white ml-0.5" />
                </motion.div>
              )}
            </div>

            <div>
              <h4 className="text-white font-bold">{testimonial.name}</h4>
              <p className="text-text-muted text-sm">
                {testimonial.role} at {testimonial.company}
              </p>
            </div>
          </div>
        </div>

        {/* Glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-br ${testimonial.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`} />
      </div>
    </motion.div>
  );
}

export default function TestimonialsElite() {
  return (
    <section className="relative py-32 overflow-hidden bg-background">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl" />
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
            <span className="px-4 py-2 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-semibold border border-accent-purple/20">
              Client Love
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">What Our Clients</span>
            <br />
            <span className="gradient-text">Say About Us</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Don't just take our word for it. Hear from the brands that have experienced
            transformative growth with our digital marketing solutions.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 rounded-3xl text-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">4.9/5</div>
              <p className="text-text-secondary">Average Rating</p>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent-pink text-accent-pink" />
                ))}
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">200+</div>
              <p className="text-text-secondary">Happy Clients</p>
              <p className="text-sm text-text-muted mt-2">Worldwide</p>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">95%</div>
              <p className="text-text-secondary">Client Retention</p>
              <p className="text-sm text-text-muted mt-2">Long-term partnerships</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <p className="text-text-secondary mb-4">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Google Partner', 'Meta Business Partner', 'HubSpot Certified', 'AWS Partner'].map((badge, index) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="px-4 py-2 glass rounded-full text-sm text-text-secondary"
                >
                  ✓ {badge}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

