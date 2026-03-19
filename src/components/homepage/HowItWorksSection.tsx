'use client';

import { motion } from 'framer-motion';
import { ClipboardList, ShieldCheck, Sparkles } from 'lucide-react';
import Container from './Container';
import SectionHeading from './SectionHeading';

const steps = [
  {
    icon: ClipboardList,
    title: 'List your produce',
    description:
      'Farmers create verified listings with quality details, harvest timing, and available quantities.',
  },
  {
    icon: Sparkles,
    title: 'AI-assisted pricing',
    description:
      'Buyers get smart pricing guidance and transparent quality signals to match demand with confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure trade & traceability',
    description:
      'Trade with a protected workflow and track batch provenance to reduce disputes and build long-term relationships.',
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 to-transparent" />

      <Container>
        <SectionHeading
          eyebrow="From listing to delivery"
          title="How it works"
          description="Three simple steps to make agriculture transactions transparent, secure, and AI-smart."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="glass-card border border-white/20 rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary-600 dark:text-primary-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                        Step {idx + 1}
                      </p>
                      <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">
                        {s.title}
                      </h3>
                    </div>
                  </div>

                  <div className="hidden sm:block text-right">
                    <div className="text-3xl font-display font-black text-primary-500/20">
                      {idx + 1}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

