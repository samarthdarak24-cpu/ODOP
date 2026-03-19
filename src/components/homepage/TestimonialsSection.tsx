'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Container from './Container';
import SectionHeading from './SectionHeading';

const testimonials = [
  {
    name: 'Asha',
    role: 'Smallholder Farmer',
    quote:
      'ODOP Connect helped me list my harvest with clear specs. Buyers respond faster, and the pricing feels fair because the platform explains the “why”.',
  },
  {
    name: 'Miguel',
    role: 'Procurement Buyer',
    quote:
      'The traceability and batch details are exactly what we need. We can verify quality signals before we commit—and disputes have dropped significantly.',
  },
  {
    name: 'Priya',
    role: 'Agri-business Partner',
    quote:
      'We finally have a secure workflow for trade. It’s smooth for both sides, and the marketplace matching is genuinely efficient.',
  },
] as const;

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-16 sm:py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 to-transparent" />

      <Container>
        <SectionHeading
          eyebrow="Loved by the community"
          title="Testimonials"
          description="Real feedback from farmers and buyers using ODOP Connect to trade with confidence."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="glass-card border border-white/20 rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center font-display font-bold text-primary-700">
                  {t.name.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-gray-900 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{t.role}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary-500 text-primary-500"
                  />
                ))}
              </div>

              <p className="mt-4 text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                “{t.quote}”
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

