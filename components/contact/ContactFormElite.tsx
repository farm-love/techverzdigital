'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowRight, ArrowLeft, Check, Upload, X } from 'lucide-react';

const formSchema = z.object({
  // Step 1
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  company: z.string().optional(),
  
  // Step 2
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().min(1, 'Please select a budget range'),
  timeline: z.string().min(1, 'Please select a timeline'),
  
  // Step 3
  message: z.string().min(10, 'Message must be at least 10 characters'),
  goals: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  { id: 1, title: 'Your Information', description: 'Tell us about yourself' },
  { id: 2, title: 'Project Details', description: 'What do you need?' },
  { id: 3, title: 'Additional Info', description: 'Tell us more' },
];

const services = [
  'Photography', 'Videography', 'Reels Production', 'Social Media Marketing',
  'SEO & SEM', 'Branding & Design', 'Growth Marketing', 'Content Creation', 'Ad Campaigns'
];

const budgets = [
  'Under $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000+'
];

const timelines = [
  'ASAP (1-2 weeks)', '1 Month', '2-3 Months', '3-6 Months', 'Ongoing/Retainer'
];

export default function ContactFormElite() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    
    if (currentStep === 1) {
      fieldsToValidate = ['name', 'email', 'phone'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['service', 'budget', 'timeline'];
    }

    const isValid = await trigger(fieldsToValidate as any);
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary via-accent-pink to-accent-cyan flex items-center justify-center"
        >
          <Check className="w-12 h-12 text-white" />
        </motion.div>
        
        <h3 className="text-3xl font-bold text-white mb-4">Thank You!</h3>
        <p className="text-text-secondary mb-8 max-w-md mx-auto">
          We've received your message and will get back to you within 2 hours during business hours.
        </p>
        
        {/* Confetti effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-primary to-accent-pink rounded-full"
              initial={{
                x: '50%',
                y: '50%',
                opacity: 1,
              }}
              animate={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
                opacity: 0,
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 0.5,
              }}
            />
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="glass-card p-8 rounded-3xl">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step) => (
            <div key={step.id} className="flex-1 relative">
              <div className="flex items-center">
                <motion.div
                  animate={{
                    scale: currentStep === step.id ? 1.2 : 1,
                    backgroundColor: currentStep >= step.id ? '#6366f1' : 'rgba(99, 102, 241, 0.2)',
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold relative z-10"
                >
                  {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                </motion.div>
                
                {step.id < 3 && (
                  <motion.div
                    className="flex-1 h-1 mx-2 bg-border"
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: currentStep > step.id ? 1 : 0,
                      backgroundColor: currentStep > step.id ? '#6366f1' : 'rgba(99, 102, 241, 0.2)',
                    }}
                    style={{ originX: 0 }}
                  />
                )}
              </div>
              
              <div className="mt-2 text-center">
                <p className={`text-sm font-semibold ${currentStep >= step.id ? 'text-white' : 'text-text-muted'}`}>
                  {step.title}
                </p>
                <p className="text-xs text-text-muted">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {/* Step 1: Your Information */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-white font-semibold mb-2">Full Name *</label>
                <input
                  {...register('name')}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-accent-pink text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Email Address *</label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="john@company.com"
                />
                {errors.email && <p className="text-accent-pink text-sm mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Phone Number *</label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <p className="text-accent-pink text-sm mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Company (Optional)</label>
                <input
                  {...register('company')}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="Your Company Name"
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Project Details */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-white font-semibold mb-2">Service Needed *</label>
                <select
                  {...register('service')}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select a service</option>
                  {services.map(service => (
                    <option key={service} value={service} className="bg-background">{service}</option>
                  ))}
                </select>
                {errors.service && <p className="text-accent-pink text-sm mt-1">{errors.service.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Budget Range *</label>
                <select
                  {...register('budget')}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select budget range</option>
                  {budgets.map(budget => (
                    <option key={budget} value={budget} className="bg-background">{budget}</option>
                  ))}
                </select>
                {errors.budget && <p className="text-accent-pink text-sm mt-1">{errors.budget.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Timeline *</label>
                <select
                  {...register('timeline')}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select timeline</option>
                  {timelines.map(timeline => (
                    <option key={timeline} value={timeline} className="bg-background">{timeline}</option>
                  ))}
                </select>
                {errors.timeline && <p className="text-accent-pink text-sm mt-1">{errors.timeline.message}</p>}
              </div>
            </motion.div>
          )}

          {/* Step 3: Additional Info */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-white font-semibold mb-2">Project Description *</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                />
                {errors.message && <p className="text-accent-pink text-sm mt-1">{errors.message.message}</p>}
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">What are your main goals? (Optional)</label>
                <textarea
                  {...register('goals')}
                  rows={3}
                  className="w-full px-4 py-3 glass-card rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Increase brand awareness, drive sales, improve engagement, etc."
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {currentStep > 1 && (
            <motion.button
              type="button"
              onClick={prevStep}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 glass-card rounded-full font-semibold text-white flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Previous
            </motion.button>
          )}

          {currentStep < 3 ? (
            <motion.button
              type="button"
              onClick={nextStep}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-auto px-6 py-3 bg-gradient-to-r from-primary via-accent-pink to-accent-cyan rounded-full font-semibold text-white flex items-center gap-2 glow-effect"
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-auto px-8 py-3 bg-gradient-to-r from-primary via-accent-pink to-accent-cyan rounded-full font-semibold text-white flex items-center gap-2 glow-effect disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Submit Project'}
              {!isSubmitting && <Check className="w-5 h-5" />}
            </motion.button>
          )}
        </div>
      </form>
    </div>
  );
}

