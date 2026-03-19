'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ShieldCheck, Sparkles, TicketCheck } from 'lucide-react';
import Container from './Container';
import GlassButton from './GlassButton';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [videoOk, setVideoOk] = useState(true);

  // Public demo video URL. Replace with your own agriculture-themed MP4 if desired.
  const videoUrl = useMemo(
    () => 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    [],
  );

  return (
    <section id="top" className="relative overflow-hidden min-h-[100vh]">
      <div className="absolute inset-0">
        {!prefersReducedMotion && videoOk ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setVideoOk(false)}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : null}

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 gradient-mesh opacity-45" />

        {/* Ambient glass highlight */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="absolute -top-24 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary-500/15 blur-3xl"
        />
      </div>

      <Container className="relative pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-primary-300" />
              <span className="text-sm font-semibold text-white/95">
                Transparent trade. AI-assisted insights.
              </span>
            </div>

            <h1 className="mt-6 text-white font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl">
              Empowering Farmers &amp; Buyers
            </h1>

            <p className="mt-4 text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl">
              ODOP Connect connects farmers with buyers through verified listings, smart pricing
              guidance, and traceable supply chains. Less guesswork. More trust. Better
              margins.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <GlassButton
                href="/auth/register?role=farmer"
                variant="primary"
                className="text-white border-white/20"
              >
                Join as Farmer
              </GlassButton>
              <GlassButton
                href="/auth/register?role=buyer"
                variant="secondary"
                className="text-white"
              >
                Join as Buyer
              </GlassButton>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
              <span className="inline-flex items-center gap-2">
                <TicketCheck className="w-4 h-4 text-primary-200" />
                Verified batches
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary-200" />
                Secure trade flow
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-white font-display font-bold text-xl sm:text-2xl">
                    Premium Marketplace
                  </h2>
                  <p className="text-white/80 mt-1 text-sm">
                    Everything you need to trade with confidence, end to end.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <span className="text-primary-200 font-bold">OD</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-400/30 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary-200" />
                  </div>
                  <p className="mt-3 text-white font-semibold text-sm">
                    AI pricing
                  </p>
                  <p className="mt-1 text-white/70 text-xs">Smarter quotes</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-secondary-500/20 border border-secondary-400/30 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-secondary-200" />
                  </div>
                  <p className="mt-3 text-white font-semibold text-sm">
                    Traceability
                  </p>
                  <p className="mt-1 text-white/70 text-xs">Verified sourcing</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/20 border border-primary-400/30 flex items-center justify-center">
                    <TicketCheck className="w-5 h-5 text-primary-200" />
                  </div>
                  <p className="mt-3 text-white font-semibold text-sm">
                    Fast matching
                  </p>
                  <p className="mt-1 text-white/70 text-xs">Right buyers</p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-white/85 text-sm">
                    Ready to trade without middlemen?
                  </p>
                  <p className="text-white/65 text-xs mt-1">
                    Create an account in under a minute.
                  </p>
                </div>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/15 transition-colors"
                >
                  Explore
                  <ArrowDown className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

