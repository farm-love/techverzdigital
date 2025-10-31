'use client';

import { motion } from 'framer-motion';
import { Check, X, Zap, Rocket, Crown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const pricingPlans = [
  {
    name: 'Starter',
    icon: Zap,
    price: { monthly: 2999, annual: 29990 },
    description: 'Perfect for small businesses starting their digital journey',
    gradient: 'from-primary to-secondary',
    features: [
      '5 Social Media Posts/Week',
      'Basic Photo Editing',
      'Monthly Analytics Report',
      'Email Support',
      '1 Campaign/Month',
      'Basic SEO Setup',
    ],
    notIncluded: [
      'Video Production',
      'Advanced Analytics',
      'Dedicated Account Manager',
      'Priority Support',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    icon: Rocket,
    price: { monthly: 5999, annual: 59990 },
    description: 'Ideal for growing businesses ready to scale',
    gradient: 'from-accent-pink to-accent-purple',
    features: [
      'Everything in Starter',
      '10 Social Media Posts/Week',
      'Professional Photo & Video Editing',
      '5 Reels/Month',
      'Weekly Analytics Reports',
      '3 Campaigns/Month',
      'Advanced SEO & SEM',
      'Dedicated Account Manager',
      'Priority Email & Chat Support',
    ],
    notIncluded: [
      '24/7 Phone Support',
      'Premium Photography',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Crown,
    price: { monthly: 12999, annual: 129990 },
    description: 'Complete solution for established brands',
    gradient: 'from-accent-cyan to-accent-pink',
    features: [
      'Everything in Professional',
      'Unlimited Social Media Posts',
      'Premium Video Production',
      '15+ Reels/Month',
      'Real-time Analytics Dashboard',
      'Unlimited Campaigns',
      'Full Branding Services',
      'Premium Photography & Editing',
      'Dedicated Team (5+ Specialists)',
      '24/7 Priority Support',
      'Quarterly Strategy Sessions',
      'White-Label Reporting',
    ],
    notIncluded: [],
    popular: false,
  },
];

const comparisonFeatures = [
  { category: 'Content Creation', features: [
    { name: 'Social Media Posts', starter: '5/week', pro: '10/week', enterprise: 'Unlimited' },
    { name: 'Video Reels', starter: false, pro: '5/month', enterprise: '15+/month' },
    { name: 'Blog Articles', starter: false, pro: '2/month', enterprise: '8/month' },
    { name: 'Email Campaigns', starter: '1/month', pro: '4/month', enterprise: 'Unlimited' },
  ]},
  { category: 'Marketing Services', features: [
    { name: 'SEO Optimization', starter: 'Basic', pro: 'Advanced', enterprise: 'Enterprise' },
    { name: 'Paid Advertising', starter: false, pro: true, enterprise: true },
    { name: 'Influencer Marketing', starter: false, pro: false, enterprise: true },
    { name: 'Brand Photography', starter: false, pro: 'Monthly', enterprise: 'Weekly' },
  ]},
  { category: 'Support & Reporting', features: [
    { name: 'Response Time', starter: '24-48hrs', pro: '< 12hrs', enterprise: '< 2hrs' },
    { name: 'Analytics Reports', starter: 'Monthly', pro: 'Weekly', enterprise: 'Real-time' },
    { name: 'Account Manager', starter: false, pro: true, enterprise: 'Dedicated Team' },
    { name: 'Strategy Calls', starter: false, pro: 'Monthly', enterprise: 'Weekly' },
  ]},
];

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-pink/10 rounded-full blur-3xl" />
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
            <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20">
              Simple, Transparent Pricing
            </span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Choose Your</span>
            <br />
            <span className="gradient-text">Growth Plan</span>
          </h1>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
            No hidden fees. No surprises. Just transparent pricing for world-class digital marketing services.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-text-muted'}`}>
              Monthly
            </span>
            <motion.button
              onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'annual' : 'monthly')}
              className={`relative w-14 h-7 rounded-full transition-colors ${billingCycle === 'annual' ? 'bg-primary' : 'bg-gray-600'}`}
            >
              <motion.div
                animate={{ x: billingCycle === 'annual' ? 28 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-5 h-5 bg-white rounded-full"
              />
            </motion.button>
            <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-white' : 'text-text-muted'}`}>
              Annual <span className="text-primary">(Save 17%)</span>
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.annual;
            const displayPrice = billingCycle === 'monthly' ? price : Math.round(price / 12);

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative glass-card p-8 rounded-3xl ${plan.popular ? 'ring-2 ring-primary scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gradient-to-r from-primary to-accent-pink text-white text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Plan Info */}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-text-secondary mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold gradient-text">${displayPrice.toLocaleString()}</span>
                    <span className="text-text-muted">/month</span>
                  </div>
                  {billingCycle === 'annual' && (
                    <p className="text-sm text-text-muted mt-2">
                      Billed ${price.toLocaleString()} annually
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full px-6 py-3 rounded-full font-semibold transition-all mb-8 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary via-accent-pink to-accent-cyan text-white glow-effect'
                        : 'glass-card text-white hover:bg-white/10'
                    }`}
                  >
                    Get Started
                  </motion.button>
                </Link>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-text-muted flex-shrink-0 mt-0.5" />
                      <span className="text-text-muted text-sm line-through">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card p-8 rounded-3xl overflow-x-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Detailed Comparison</h2>
          
          {comparisonFeatures.map((category, catIndex) => (
            <div key={category.category} className="mb-8 last:mb-0">
              <h3 className="text-xl font-bold text-white mb-4 pb-2 border-b border-primary/20">
                {category.category}
              </h3>
              
              <div className="space-y-3">
                {category.features.map((feature, featIndex) => (
                  <div key={featIndex} className="grid grid-cols-4 gap-4 items-center py-3 border-b border-border/5">
                    <div className="col-span-1 text-text-secondary font-medium">
                      {feature.name}
                    </div>
                    <div className="text-center">
                      {typeof feature.starter === 'boolean' ? (
                        feature.starter ? <Check className="w-5 h-5 text-primary mx-auto" /> : <X className="w-5 h-5 text-text-muted mx-auto" />
                      ) : (
                        <span className="text-white">{feature.starter}</span>
                      )}
                    </div>
                    <div className="text-center">
                      {typeof feature.pro === 'boolean' ? (
                        feature.pro ? <Check className="w-5 h-5 text-primary mx-auto" /> : <X className="w-5 h-5 text-text-muted mx-auto" />
                      ) : (
                        <span className="text-white">{feature.pro}</span>
                      )}
                    </div>
                    <div className="text-center">
                      {typeof feature.enterprise === 'boolean' ? (
                        feature.enterprise ? <Check className="w-5 h-5 text-primary mx-auto" /> : <X className="w-5 h-5 text-text-muted mx-auto" />
                      ) : (
                        <span className="text-white">{feature.enterprise}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Custom Quote CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center glass-card p-12 rounded-3xl"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Solution?</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Have unique requirements? Let's create a tailored package that perfectly fits your business needs and budget.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary via-accent-pink to-accent-cyan rounded-full text-white font-semibold text-lg inline-flex items-center gap-2 glow-effect"
            >
              Request Custom Quote
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

