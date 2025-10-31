'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Rocket, Target, Zap } from 'lucide-react';

export function AboutStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[var(--font-space-grotesk)]">
                Our{' '}
                <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Founded in 2019, TechVerz Digital Agency emerged from a simple belief: every business
                  deserves access to world-class digital marketing, regardless of size or budget.
                </p>
                <p>
                  What started as a small team of two passionate marketers has grown into a
                  full-service agency serving over 200 clients worldwide. Our journey has been
                  driven by one constant - an unwavering commitment to our clients' success.
                </p>
                <p>
                  Today, we combine creative excellence with data-driven strategies to deliver
                  measurable results. From startups to established brands, we've helped businesses
                  transform their digital presence and achieve remarkable growth.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 gap-6"
            >
              <div className="glass rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <Rocket size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
                <p className="text-gray-400">
                  To empower businesses with innovative digital marketing solutions that drive
                  real, measurable growth and lasting success.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <Target size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
                <p className="text-gray-400">
                  To be the most trusted digital marketing partner for businesses worldwide,
                  known for creativity, results, and exceptional service.
                </p>
              </div>

              <div className="glass rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
                  <Zap size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Our Approach</h3>
                <p className="text-gray-400">
                  We blend creative storytelling with data analytics, ensuring every campaign
                  is both engaging and effective.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

