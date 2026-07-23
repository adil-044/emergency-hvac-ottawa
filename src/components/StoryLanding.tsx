'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Shield, Clock, MapPin, Snowflake, Flame, Wind, Droplets } from 'lucide-react';
import { useStoryScroll } from './useStoryScroll';

const PHONE = '613-818-4496';
const TEL = 'tel:+16138184496';
const SMS = 'sms:+16138184496';

const OFFERS = [
  {
    tag: 'Price beat',
    title: 'Beat any reasonable quote',
    body: 'From established competitors. Savings often in the thousands on furnace & AC installs.',
  },
  {
    tag: 'Limited',
    title: '21-point AC clean & check — $99',
    body: 'Detailed write-up included. Regular $119. Honest diagnosis, not a scare pitch.',
  },
  {
    tag: 'West end',
    title: 'Free diagnostics',
    body: 'Kanata, Stittsville, Carp, Bells Corners — within ~15 min of Carp office. Open to discuss.',
  },
  {
    tag: 'Always',
    title: 'Free quotes · 24hr emergency',
    body: 'Call or text anytime. Licensed, insured, 18 years in Ottawa.',
  },
];

const EQUIPMENT = [
  { icon: Flame, label: 'Furnace' },
  { icon: Snowflake, label: 'AC systems' },
  { icon: Wind, label: 'Heat pump' },
  { icon: Droplets, label: 'Hot water / tankless' },
  { icon: Wind, label: 'HRV & ERV' },
  { icon: Flame, label: 'Fireplace' },
  { icon: Droplets, label: 'Humidifier' },
  { icon: Shield, label: 'Gas pipe' },
];

export default function StoryLanding() {
  const root = useRef<HTMLDivElement>(null);
  useStoryScroll(root);

  return (
    <div ref={root} className="bg-[var(--bg)] text-[var(--text)]">
      {/* Sticky call bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 sm:px-8 py-4 bg-[var(--bg)]/70 backdrop-blur-md border-b border-[var(--line)]/60">
        <a href="#top" className="font-display text-lg sm:text-xl font-semibold tracking-wide uppercase">
          Emergency HVAC Ottawa
        </a>
        <a
          href={TEL}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--amber)] text-[var(--paper-ink)] font-semibold text-sm hover:bg-[var(--amber-hover)] transition-colors"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{PHONE}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-[100dvh] flex flex-col justify-end">
        <div data-hero-media className="absolute inset-0 overflow-hidden">
          <Image
            src="/media/hero.jpg"
            alt="Outdoor AC unit at a home"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/55 to-[var(--bg)]/30" />
        </div>

        <div className="relative z-10 px-4 sm:px-8 pb-16 sm:pb-20 pt-28 max-w-6xl">
          <p
            data-hero-brand
            className="font-display text-[clamp(2.4rem,7vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-wide text-[var(--text)]"
          >
            Emergency
            <br />
            HVAC Ottawa
          </p>
          <h1
            data-hero-line
            className="mt-6 font-display text-[clamp(1.6rem,4.2vw,2.75rem)] font-semibold uppercase tracking-wide text-[var(--ice)] max-w-[18ch]"
          >
            Affordable AC. Honest diagnosis.
          </h1>
          <p
            data-hero-support
            className="mt-5 max-w-[40ch] text-base sm:text-lg text-[var(--muted)] leading-relaxed"
          >
            Jake — owner & lead technician. Fully licensed & insured. 18 years serving Ottawa.
          </p>
          <div data-hero-cta className="mt-9 flex flex-wrap gap-3">
            <a
              href={TEL}
              className="inline-flex items-center gap-2 px-7 py-4 bg-[var(--amber)] text-[var(--paper-ink)] font-semibold text-sm tracking-wide hover:bg-[var(--amber-hover)] transition-colors"
            >
              <Phone className="h-4 w-4" /> Call or text {PHONE}
            </a>
            <a
              href="#offers"
              className="inline-flex items-center px-7 py-4 border border-[var(--line)] text-[var(--text)] text-sm font-medium hover:border-[var(--ice)] transition-colors"
            >
              See offers
            </a>
          </div>
        </div>
      </section>

      {/* CHAPTER 1 — Trust story */}
      <section data-chapter className="relative h-screen overflow-hidden">
        <div data-chapter-bg className="absolute inset-0">
          <Image src="/media/tech.jpg" alt="HVAC tools and service work" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[var(--bg)]/72" />
        </div>
        <div
          data-chapter-copy
          className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-8 max-w-4xl"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--ice)] mb-5">The promise</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold uppercase leading-[1.05] tracking-wide">
            I guarantee an honest and accurate diagnosis of your system.
          </h2>
          <p className="mt-6 text-lg text-[var(--muted)] max-w-[42ch] leading-relaxed">
            No scare tactics. Licensed, insured, and local — Carp office covering Ottawa&apos;s west end and beyond.
          </p>
        </div>
      </section>

      {/* CHAPTER 2 — Price beat */}
      <section data-chapter className="relative h-screen overflow-hidden">
        <div data-chapter-bg className="absolute inset-0">
          <Image src="/media/family.jpg" alt="Ottawa home exterior" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[var(--bg)]/70" />
        </div>
        <div
          data-chapter-copy
          className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-8 max-w-4xl"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--amber)] mb-5">Price beat guarantee</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold uppercase leading-[1.05] tracking-wide">
            I will beat any reasonable quote from an established competitor.
          </h2>
          <p className="mt-6 text-lg text-[var(--muted)] max-w-[42ch] leading-relaxed">
            Savings often in the thousands on furnace and AC installations — without cutting corners on the work.
          </p>
        </div>
      </section>

      {/* Offers strip */}
      <section id="offers" data-strip className="relative h-screen overflow-hidden border-y border-[var(--line)]">
        <div className="absolute top-8 left-4 sm:left-8 z-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--ice)]">What you get</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide mt-2">
            Offers that matter
          </h2>
        </div>
        <div data-strip-track className="flex h-full items-end sm:items-center gap-5 sm:gap-8 px-4 sm:px-8 pb-16 sm:pb-0 will-change-transform">
          {OFFERS.map((o, i) => (
            <motion.article
              key={o.title}
              className="offer-card shrink-0 w-[min(82vw,420px)] p-7 sm:p-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.015 }}
            >
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--amber)] mb-4">{o.tag}</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide leading-tight">
                {o.title}
              </h3>
              <p className="mt-4 text-[var(--muted)] leading-relaxed">{o.body}</p>
            </motion.article>
          ))}
          <div className="shrink-0 w-[10vw]" aria-hidden />
        </div>
      </section>

      {/* Equipment + media */}
      <section className="px-4 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--ice)] mb-5" data-reveal>
            Service · repair · replace
          </p>
          <h2
            data-line
            className="font-display text-[clamp(1.85rem,4vw,3rem)] font-bold uppercase tracking-wide leading-[1.08]"
          >
            More than AC — the whole comfort system.
          </h2>
          <p data-reveal className="mt-6 text-[var(--muted)] leading-relaxed max-w-[38ch]">
            Furnace, hot water tanks & tankless, HRV/ERV, fireplace maintenance & repair, humidifier, gas pipe, heat pump.
          </p>
          <div data-reveal className="mt-8 grid grid-cols-2 gap-3">
            {EQUIPMENT.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 px-3 py-3 border border-[var(--line)] bg-[var(--surface)] text-sm text-[var(--text)]"
              >
                <Icon className="h-4 w-4 text-[var(--ice)] shrink-0" />
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div data-mask className="media-frame relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
            <video
              data-ambient
              className="absolute inset-0 h-[120%] w-full object-cover top-[-10%]"
              src="/media/ambient.mp4"
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              aria-label="Air conditioning ambient footage"
            />
            <div className="absolute inset-0 bg-[var(--bg)]/25" />
          </div>
          <div
            data-reveal
            className="mt-4 sm:-mt-10 sm:ml-8 relative sm:w-[75%] bg-[var(--paper)] text-[var(--paper-ink)] p-6 sm:p-8"
          >
            <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide leading-snug">
              Free quotes. Clear write-ups. No games.
            </p>
            <p className="mt-3 text-sm text-[var(--paper-ink)]/70">
              Jake · owner / lead technician · www.emergencyhvacottawa.com
            </p>
          </div>
        </div>
      </section>

      {/* Trust row */}
      <section className="border-t border-[var(--line)] px-4 sm:px-8 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: Shield, t: 'Licensed & insured', d: 'Fully licensed with the paperwork that matters when it\'s your home.' },
            { icon: Clock, t: '18 years', d: 'Hands-on Ottawa experience — not a call-center dispatch mill.' },
            { icon: MapPin, t: 'West-end ready', d: 'Carp office · Kanata, Stittsville, Carp, Bells Corners & discuss further.' },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} data-reveal>
              <Icon className="h-6 w-6 text-[var(--ice)] mb-4" />
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide">{t}</h3>
              <p className="mt-3 text-[var(--muted)] leading-relaxed max-w-[30ch]">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Furnace chapter image */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/media/furnace.jpg" alt="Home heating equipment" fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[var(--bg)]/65" />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-8 pb-16 sm:pb-24 max-w-6xl">
          <h2
            data-line
            className="font-display text-[clamp(2rem,5.5vw,3.75rem)] font-bold uppercase tracking-wide leading-[1.02] max-w-[14ch]"
          >
            Furnace to heat pump — when you need it fixed, call Jake.
          </h2>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--amber)] mb-5" data-reveal>
          Ready when you are
        </p>
        <h2
          data-line
          className="font-display text-[clamp(2.2rem,6vw,4rem)] font-bold uppercase tracking-wide leading-[1.02]"
        >
          Call or text anytime.
        </h2>
        <p data-reveal className="mt-6 text-[var(--muted)] max-w-[36ch] mx-auto leading-relaxed">
          Thanks — Jake, owner / lead technician. Affordable AC services across Ottawa.
        </p>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={TEL}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--amber)] text-[var(--paper-ink)] font-semibold hover:bg-[var(--amber-hover)] transition-colors"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <a
            href={SMS}
            className="inline-flex items-center px-8 py-4 border border-[var(--line)] hover:border-[var(--ice)] transition-colors"
          >
            Text me
          </a>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] px-4 sm:px-8 py-8 flex flex-col sm:flex-row gap-3 justify-between text-xs text-[var(--faint)]">
        <p>© {new Date().getFullYear()} Emergency HVAC Ottawa · Jake</p>
        <p>
          <a href="https://www.emergencyhvacottawa.com" className="hover:text-[var(--muted)] underline">
            emergencyhvacottawa.com
          </a>
          {' · '}Photos via Pexels
        </p>
      </footer>
    </div>
  );
}
