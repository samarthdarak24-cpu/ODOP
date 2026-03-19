'use client';

import { motion } from 'framer-motion';
import { FileSearch, LineChart, Lock, Scan } from 'lucide-react';
import Container from './Container';
import SectionHeading from './SectionHeading';

const features = [
  {
    icon: FileSearch,
    title: 'Smart Listings',
    description:
      'Create verified produce listings with clear specs, quantities, and quality indicators—so buyers find the right batch faster.',
  },
  {
    icon: LineChart,
    title: 'AI Pricing Insights',
    description:
      'Get AI-assisted guidance based on demand signals and historical trends to quote confidently.',
  },
  {
    icon: Scan,
    title: 'Batch Traceability',
    description:
      'Track supply chain details end to end for transparency—reducing disputes and increasing buyer trust.',
  },
  {
    icon: Lock,
    title: 'Protected Trade Flow',
    description:
      'Secure the journey with safer workflows for payments and logistics, helping both sides trade with confidence.',
  },
] as const;

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 -z-10 gradient-mesh opacity-35" />

      <Container>
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Built for agri-tech"
            title="Everything you need to trade better"
            description="Premium matching, AI guidance, and glass-smooth transparency—from the farm gate to the buyer."
          />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="card"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

