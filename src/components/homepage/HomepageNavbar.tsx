'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Leaf, Menu, X } from 'lucide-react';
import GlassButton from './GlassButton';
import Container from './Container';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#testimonials', label: 'Testimonials' },
] as const;

export default function HomepageNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navTextClass = scrolled
    ? 'text-gray-900 dark:text-white'
    : 'text-white';
  const navLinkClass = scrolled
    ? 'text-gray-700 hover:text-primary-600'
    : 'text-white/90 hover:text-primary-200';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={false}
      className="fixed top-0 left-0 right-0 z-50"
      aria-label="Primary navigation"
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: scrolled ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 glass border-b border-white/10"
      />

      <div className="relative">
        <Container className="h-16 sm:h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/20">
              <Leaf className="w-5 h-5 text-white" />
            </span>
            <span className={`text-lg sm:text-xl font-display font-bold ${navTextClass}`}>
              ODOP
              <span className={scrolled ? 'text-primary-600' : 'text-primary-300'}>
                Connect
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`transition-colors font-medium ${navLinkClass}`}
                >
                  {l.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className={`transition-colors font-medium ${navLinkClass}`}
              >
                Login
              </Link>
              <GlassButton
                href="/auth/register?role=farmer"
                variant="primary"
                className={`px-4 py-2 text-sm ${scrolled ? 'text-gray-900' : 'text-white'}`}
              >
                Join as Farmer
              </GlassButton>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <GlassButton
              href="/auth/register?role=buyer"
              variant="outline"
              className={`px-4 py-2 text-sm ${scrolled ? 'text-gray-900' : 'text-white'}`}
            >
              Buyer
            </GlassButton>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 hover:shadow-lg transition-all"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden"
          >
            <div className="border-t border-white/10 glass">
              <Container className="py-4">
                <div className="flex flex-col gap-4">
                  {navLinks.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className={`transition-colors font-medium ${navLinkClass}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {l.label}
                    </a>
                  ))}

                  <div className="pt-2 flex flex-col gap-3">
                    <Link
                      href="/auth/login"
                      className={`transition-colors font-medium ${navLinkClass}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <GlassButton
                      href="/auth/register?role=farmer"
                      variant="primary"
                      className={`w-full ${scrolled ? 'text-gray-900' : 'text-white'}`}
                    >
                      Join as Farmer
                    </GlassButton>
                    <GlassButton
                      href="/auth/register?role=buyer"
                      variant="secondary"
                      className={`w-full ${scrolled ? 'text-gray-900' : 'text-white'}`}
                    >
                      Join as Buyer
                    </GlassButton>
                  </div>
                </div>
              </Container>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.nav>
  );
}

