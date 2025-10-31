'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ArrowRight, MessageCircle, Calendar } from 'lucide-react';
import Link from 'next/link';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'hello@techverz.com',
    description: 'We reply within 2 hours',
    href: 'mailto:hello@techverz.com',
    gradient: 'from-primary to-secondary',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+1 (555) 123-4567',
    description: 'Mon-Fri, 9AM-6PM EST',
    href: 'tel:+15551234567',
    gradient: 'from-accent-pink to-accent-purple',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: '123 Digital Avenue',
    description: 'Tech City, TC 12345',
    href: '#',
    gradient: 'from-accent-cyan to-secondary',
  },
];

const quickStats = [
  { value: '< 2hrs', label: 'Response Time' },
  { value: '24/7', label: 'Support Available' },
  { value: '95%', label: 'Client Satisfaction' },
];

export default function ContactInfoElite() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block mb-4"
        >
          <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
            Let's Connect
          </span>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-white">Ready to Transform</span>
          <br />
          <span className="gradient-text">Your Business?</span>
        </h2>
        
        <p className="text-text-secondary text-lg">
          Get in touch with our team of experts. We're here to answer your questions
          and discuss how we can help you achieve your digital marketing goals.
        </p>
      </motion.div>

      {/* Contact Methods */}
      <div className="space-y-4">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <motion.a
              key={method.title}
              href={method.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className="block glass-card p-6 rounded-2xl group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                  <p className="text-lg text-primary font-medium mb-1">{method.value}</p>
                  <p className="text-sm text-text-muted">{method.description}</p>
                </div>
                
                <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="glass-card p-6 rounded-2xl"
      >
        <h3 className="text-white font-semibold mb-4">Why Contact Us?</h3>
        <div className="grid grid-cols-3 gap-4">
          {quickStats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Additional Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="space-y-3"
      >
        <h3 className="text-white font-semibold mb-4">Prefer Other Options?</h3>
        
        <Link
          href="#"
          className="flex items-center gap-3 p-4 glass-card rounded-xl hover:bg-primary/10 transition-all group"
        >
          <MessageCircle className="w-5 h-5 text-primary" />
          <div>
            <p className="text-white font-medium">Live Chat</p>
            <p className="text-sm text-text-muted">Chat with us instantly</p>
          </div>
          <ArrowRight className="w-4 h-4 text-text-muted ml-auto group-hover:translate-x-1 transition-transform" />
        </Link>
        
        <Link
          href="#"
          className="flex items-center gap-3 p-4 glass-card rounded-xl hover:bg-primary/10 transition-all group"
        >
          <Calendar className="w-5 h-5 text-accent-pink" />
          <div>
            <p className="text-white font-medium">Schedule a Call</p>
            <p className="text-sm text-text-muted">Book a consultation</p>
          </div>
          <ArrowRight className="w-4 h-4 text-text-muted ml-auto group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="glass-card p-6 rounded-2xl"
      >
        <h3 className="text-white font-semibold mb-4">Trusted & Certified</h3>
        <div className="flex flex-wrap gap-3">
          {['Google Partner', 'Meta Certified', 'HubSpot Partner', 'ISO 27001'].map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              className="px-3 py-2 glass rounded-full text-sm text-text-secondary flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-primary" />
              {badge}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Business Hours */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="glass-card p-6 rounded-2xl"
      >
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="text-white font-semibold">Business Hours</h3>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Monday - Friday</span>
            <span className="text-white font-medium">9:00 AM - 6:00 PM EST</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Saturday</span>
            <span className="text-white font-medium">10:00 AM - 4:00 PM EST</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Sunday</span>
            <span className="text-text-muted">Closed</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

