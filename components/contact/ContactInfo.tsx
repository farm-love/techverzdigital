'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@techverz.com',
    link: 'mailto:hello@techverz.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    link: 'tel:+15551234567',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: '123 Digital Avenue, Tech City, TC 12345',
    link: null,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon - Fri: 9:00 AM - 6:00 PM EST',
    link: null,
  },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-500' },
  { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
  { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-500' },
  { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-600' },
  { name: 'YouTube', icon: Youtube, href: '#', color: 'hover:text-red-500' },
];

const faqs = [
  {
    question: 'What is your typical response time?',
    answer: 'We typically respond to all inquiries within 24 hours during business days.',
  },
  {
    question: 'Do you offer free consultations?',
    answer: 'Yes! We offer a free 30-minute consultation to discuss your project and goals.',
  },
  {
    question: 'What information should I include in my message?',
    answer: 'Please share your goals, timeline, budget range, and any specific requirements you have.',
  },
];

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Contact Details */}
      <div className="glass rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
        <div className="space-y-6">
          {contactDetails.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-1">{detail.label}</h4>
                  {detail.link ? (
                    <a
                      href={detail.link}
                      className="text-white hover:text-primary-400 transition-colors"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <p className="text-white">{detail.value}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Social Links */}
      <div className="glass rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
        <div className="flex items-center space-x-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={index}
                href={social.href}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-xl glass flex items-center justify-center text-gray-400 ${social.color} transition-all`}
                aria-label={social.name}
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div className="glass rounded-3xl p-8">
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <MessageCircle size={24} className="mr-2 text-primary-400" />
          Quick Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border-b border-gray-700 last:border-0 pb-4 last:pb-0"
            >
              <h4 className="text-white font-semibold mb-2">{faq.question}</h4>
              <p className="text-gray-400 text-sm">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trust Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-3xl p-6 bg-gradient-to-r from-primary-600/10 to-accent-600/10 border border-primary-500/20"
      >
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✓
            </motion.div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Trusted by 200+ Businesses</h4>
            <p className="text-gray-400 text-sm">
              Join successful brands that trust us with their digital marketing
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

