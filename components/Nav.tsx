'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS } from '@/lib/data/site';

/**
 * Standard, always-visible top navigation. Solid dark bar, logo left,
 * full-text links centre/left, green Contact CTA right. Mobile hamburger.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/services')) return pathname.startsWith('/services');
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-brand-forest transition-shadow duration-300 ${
        elevated ? 'shadow-lg shadow-black/30' : ''
      }`}
    >
      <nav className="container-x flex h-[68px] items-center justify-between gap-6 sm:h-[76px]">
        <Logo variant="dark" height={40} className="logo-glow shrink-0" />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <li key={link.href} className="group relative">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 xl:px-4 text-sm font-medium transition-colors ${
                    isActive(link.href) ? 'text-brand-green' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden />
                </Link>
                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-[190px] rounded-xl border border-white/10 bg-brand-forest p-1.5 shadow-xl shadow-black/30">
                    {link.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          aria-current={pathname === c.href ? 'page' : undefined}
                          className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            pathname === c.href ? 'text-brand-green' : 'text-white/75 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`rounded-full px-2.5 py-2 text-sm xl:px-4 font-medium transition-colors ${
                    isActive(link.href) ? 'text-brand-green' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn-green hidden whitespace-nowrap sm:inline-flex">
            Contact us
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-3 text-base font-medium ${
                      isActive(link.href) ? 'bg-white/5 text-brand-green' : 'text-white/85'
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="ml-3 border-l border-white/10 pl-3">
                      {link.children
                        .filter((c) => c.href !== link.href)
                        .map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? 'page' : undefined}
                              className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                                pathname === c.href ? 'text-brand-green' : 'text-white/70'
                              }`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="pt-2">
                <Link href="/contact" className="btn-green w-full">
                  Contact us
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
