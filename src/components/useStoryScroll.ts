'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function splitWords(el: HTMLElement | null) {
  if (!el || el.dataset.split === '1') return;
  const text = el.textContent || '';
  el.setAttribute('aria-label', text);
  el.innerHTML = text
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token)) return token;
      return `<span class="hvac-word"><span class="hvac-word-inner">${token}</span></span>`;
    })
    .join('');
  el.dataset.split = '1';
}

export function useStoryScroll(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const heroMedia = el.querySelector<HTMLElement>('[data-hero-media]');
      const heroBrand = el.querySelector<HTMLElement>('[data-hero-brand]');
      const heroLine = el.querySelector<HTMLElement>('[data-hero-line]');
      const heroSupport = el.querySelector<HTMLElement>('[data-hero-support]');
      const heroCta = el.querySelector<HTMLElement>('[data-hero-cta]');

      if (heroLine) splitWords(heroLine);

      if (reduced) {
        gsap.set(el.querySelectorAll('[data-reveal], [data-mask], [data-line], [data-hero-media], [data-hero-brand], [data-hero-support], [data-hero-cta], .hvac-word-inner'), {
          clearProps: 'all',
          opacity: 1,
          y: 0,
          clipPath: 'none',
        });
        return;
      }

      gsap.set(heroMedia, { clipPath: 'inset(14% 10% 14% 10%)', scale: 1.1 });
      gsap.set(heroLine?.querySelectorAll('.hvac-word-inner') || [], { yPercent: 120 });
      gsap.set([heroBrand, heroSupport, heroCta], { opacity: 0, y: 28 });

      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .to(heroMedia, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.4 }, 0)
        .to(heroBrand, { opacity: 1, y: 0, duration: 0.7 }, 0.3)
        .to(heroLine?.querySelectorAll('.hvac-word-inner') || [], {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.04,
        }, 0.45)
        .to(heroSupport, { opacity: 1, y: 0, duration: 0.65 }, 0.85)
        .to(heroCta, { opacity: 1, y: 0, duration: 0.6 }, 1.0);

      el.querySelectorAll<HTMLElement>('[data-line]').forEach((node) => {
        splitWords(node);
        const inners = node.querySelectorAll('.hvac-word-inner');
        gsap.set(inners, { yPercent: 115 });
        ScrollTrigger.create({
          trigger: node,
          start: 'top 80%',
          once: true,
          onEnter: () =>
            gsap.to(inners, {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.028,
              ease: 'power4.out',
            }),
        });
      });

      el.querySelectorAll<HTMLElement>('[data-mask]').forEach((node) => {
        gsap.set(node, { clipPath: 'inset(100% 0 0 0)' });
        gsap.to(node, {
          clipPath: 'inset(0% 0 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            end: 'top 32%',
            scrub: true,
          },
        });
      });

      el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => {
        gsap.from(node, {
          opacity: 0,
          y: 48,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 86%', once: true },
        });
      });

      // Continuous story panels — pin + scrub through chapters
      el.querySelectorAll<HTMLElement>('[data-chapter]').forEach((chapter) => {
        const bg = chapter.querySelector<HTMLElement>('[data-chapter-bg]');
        const copy = chapter.querySelector<HTMLElement>('[data-chapter-copy]');
        if (!bg || !copy) return;

        gsap
          .timeline({
            scrollTrigger: {
              trigger: chapter,
              start: 'top top',
              end: '+=140%',
              pin: true,
              scrub: 0.7,
            },
          })
          .fromTo(bg, { scale: 1.15 }, { scale: 1, ease: 'none' }, 0)
          .fromTo(
            copy,
            { y: 80, opacity: 0.15 },
            { y: 0, opacity: 1, ease: 'none' },
            0
          );
      });

      // Horizontal offers strip
      const strip = el.querySelector<HTMLElement>('[data-strip]');
      const track = el.querySelector<HTMLElement>('[data-strip-track]');
      if (strip && track) {
        const dist = () => Math.max(0, track.scrollWidth - strip.clientWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: strip,
            start: 'top top',
            end: () => `+=${dist() + window.innerHeight * 0.5}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }

      const ambient = el.querySelector<HTMLElement>('[data-ambient]');
      if (ambient?.parentElement) {
        gsap.fromTo(
          ambient,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: ambient.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [root]);
}
