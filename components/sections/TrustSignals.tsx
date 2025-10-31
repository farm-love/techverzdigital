'use client';

import { motion, useInView } from 'framer-motion';
import { Award, Users, TrendingUp, Target, Zap, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Animated Counter Component
function AnimatedCounter({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="font-mono">
      {count}{suffix}
    </span>
  );
}

// Circular Progress Component
function CircularProgress({ value, label, icon: Icon, gradient }: { value: number; label: string; icon: any; gradient: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (value / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center"
    >
      <div className="relative w-48 h-48">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="90"
            stroke="rgba(99, 102, 241, 0.1)"
            strokeWidth="12"
            fill="none"
          />
          {/* Progress circle */}
          <motion.circle
            cx="96"
            cy="96"
            r="90"
            stroke="url(#gradient-${label})"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id={`gradient-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mb-2`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          <div className="text-4xl font-bold gradient-text">
            <AnimatedCounter end={value} suffix="%" />
          </div>
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold text-white">{label}</p>
    </motion.div>
  );
}

// Client Logo Component
const clientLogos = [
  'TechCorp', 'InnovateLabs', 'GrowthHub', 'BrandForce', 'DigitalEdge',
  'MarketPro', 'CreativeStudio', 'ScaleUp', 'NextGen', 'PrimeBrand'
];

export default function TrustSignals() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-background via-brand to-background">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-pink/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full bg-accent-pink/10 text-accent-pink text-sm font-semibold border border-accent-pink/20">
              Trusted by Industry Leaders
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Proven Track Record</span>
            <br />
            <span className="gradient-text">Measurable Success</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Numbers don't lie. See why 200+ brands trust us to elevate their digital presence.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {/* Stat 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-8 rounded-3xl text-center group hover:scale-105 transition-transform duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-effect">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div className="text-5xl font-bold gradient-text mb-2">
              <AnimatedCounter end={500} suffix="+" />
            </div>
            <p className="text-text-secondary font-semibold">Projects Completed</p>
            <p className="text-sm text-text-muted mt-2">Across 15+ industries</p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 rounded-3xl text-center group hover:scale-105 transition-transform duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent-pink to-accent-purple flex items-center justify-center glow-effect-pink">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-5xl font-bold gradient-text mb-2">
              <AnimatedCounter end={200} suffix="+" />
            </div>
            <p className="text-text-secondary font-semibold">Happy Clients</p>
            <p className="text-sm text-text-muted mt-2">Worldwide partnerships</p>
          </motion.div>

          {/* Stat 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-8 rounded-3xl text-center group hover:scale-105 transition-transform duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent-cyan to-secondary flex items-center justify-center glow-effect-cyan">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div className="text-5xl font-bold gradient-text mb-2">
              <AnimatedCounter end={95} suffix="%" />
            </div>
            <p className="text-text-secondary font-semibold">Success Rate</p>
            <p className="text-sm text-text-muted mt-2">Client satisfaction</p>
          </motion.div>

          {/* Stat 4 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card p-8 rounded-3xl text-center group hover:scale-105 transition-transform duration-300"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent-purple to-primary flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-5xl font-bold gradient-text mb-2">
              <AnimatedCounter end={10} suffix="+" />
            </div>
            <p className="text-text-secondary font-semibold">Years Experience</p>
            <p className="text-sm text-text-muted mt-2">Industry expertise</p>
          </motion.div>
        </div>

        {/* Circular Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <CircularProgress value={95} label="Client Retention" icon={Shield} gradient="from-primary to-secondary" />
          <CircularProgress value={300} label="Average ROI" icon={Zap} gradient="from-accent-pink to-accent-purple" />
          <CircularProgress value={98} label="On-Time Delivery" icon={Target} gradient="from-accent-cyan to-secondary" />
        </div>

        {/* Client Logos Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-12 rounded-3xl"
        >
          <h3 className="text-2xl font-bold text-center text-white mb-8">Trusted by Leading Brands</h3>
          
          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex gap-12 items-center"
            >
              {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-24 glass rounded-2xl flex items-center justify-center group hover:scale-110 transition-transform duration-300"
                >
                  <span className="text-2xl font-bold gradient-text">{logo}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Awards & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Awards & Recognition</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {['Awwwards', 'FWA', 'CSS Design Awards', 'Best Agency 2024', 'Top Digital Marketer'].map((award, index) => (
              <motion.div
                key={award}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="px-6 py-3 glass-card rounded-full text-text-secondary hover:text-white hover:scale-110 transition-all duration-300"
              >
                🏆 {award}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

