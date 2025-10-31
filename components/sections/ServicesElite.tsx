'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Camera, Video, Smartphone, TrendingUp, Megaphone, Search, Palette, Code, BarChart3 } from 'lucide-react';
import { useRef, useState } from 'react';
import Link from 'next/link';

const services = [
  {
    icon: Camera,
    title: 'Photography',
    description: 'Stunning visuals that capture your brand\'s essence and tell your story.',
    gradient: 'from-primary to-secondary',
    features: ['Product Photography', 'Brand Shoots', 'Event Coverage'],
  },
  {
    icon: Video,
    title: 'Videography',
    description: 'Cinematic content that engages, inspires, and converts your audience.',
    gradient: 'from-secondary to-accent-cyan',
    features: ['Commercial Videos', 'Social Media Content', 'Corporate Films'],
  },
  {
    icon: Smartphone,
    title: 'Reels Production',
    description: 'Viral-worthy short-form content optimized for maximum engagement.',
    gradient: 'from-accent-pink to-accent-purple',
    features: ['Instagram Reels', 'TikTok Videos', 'YouTube Shorts'],
  },
  {
    icon: TrendingUp,
    title: 'Growth Marketing',
    description: 'Data-driven strategies that scale your business exponentially.',
    gradient: 'from-accent-cyan to-primary',
    features: ['Growth Hacking', 'Conversion Optimization', 'Performance Marketing'],
  },
  {
    icon: Megaphone,
    title: 'Social Media Marketing',
    description: 'Build communities and amplify your brand across all platforms.',
    gradient: 'from-accent-purple to-accent-pink',
    features: ['Content Strategy', 'Community Management', 'Paid Advertising'],
  },
  {
    icon: Search,
    title: 'SEO & SEM',
    description: 'Dominate search results and drive qualified traffic to your business.',
    gradient: 'from-primary to-accent-pink',
    features: ['On-page SEO', 'Link Building', 'Google Ads'],
  },
  {
    icon: Palette,
    title: 'Branding & Design',
    description: 'Create memorable brand identities that resonate with your audience.',
    gradient: 'from-secondary to-accent-purple',
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Collateral'],
  },
  {
    icon: BarChart3,
    title: 'Analytics & Insights',
    description: 'Turn data into actionable strategies for continuous improvement.',
    gradient: 'from-accent-pink to-primary',
    features: ['Performance Tracking', 'A/B Testing', 'ROI Analytics'],
  },
];

// 3D Tilt Card Component
function ServiceCard3D({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      <motion.div
        className="glass-card p-8 rounded-3xl relative overflow-hidden h-full"
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Gradient border animation */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl`}
        />

        {/* Animated gradient border */}
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
          style={{ padding: '1px', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
        />

        <div className="relative z-10">
          {/* Animated Icon */}
          <motion.div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 relative`}
            animate={{
              rotate: isHovered ? [0, 5, -5, 0] : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="w-8 h-8 text-white" />
            <motion.div
              className="absolute inset-0 rounded-2xl bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 0.2 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Content */}
          <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
          <p className="text-text-secondary mb-6 leading-relaxed">{service.description}</p>

          {/* Features */}
          <ul className="space-y-2 mb-6">
            {service.features.map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isHovered ? 1 : 0.7, x: isHovered ? 0 : -10 }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                className="flex items-center gap-2 text-sm text-text-secondary"
              >
                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* Learn More Link */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300"
          >
            Learn More
            <motion.span
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.span>
          </Link>
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className={`absolute -inset-1 bg-gradient-to-br ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`}
        />
      </motion.div>
    </motion.div>
  );
}

export default function ServicesElite() {
  return (
    <section className="relative py-32 overflow-hidden bg-background" id="services">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl" />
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
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
              Our Services
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Elite Digital Solutions</span>
            <br />
            <span className="gradient-text">Built for Growth</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            From concept to execution, we deliver comprehensive digital marketing services
            that drive measurable results and sustainable growth.
          </p>
        </motion.div>

        {/* Services Grid - Bento Box Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard3D key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary via-secondary to-accent-cyan rounded-full text-white font-semibold text-lg hover:scale-105 transition-transform duration-300 glow-effect"
          >
            Explore All Services
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

