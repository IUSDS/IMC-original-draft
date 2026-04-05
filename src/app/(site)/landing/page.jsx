'use client';

/**
 * /landing — Ultra-luxurious GSAP scroll-scrubbing video page
 *
 * Architecture:
 *  • Lenis       → butter-smooth scroll physics
 *  • GSAP ticker → drives Lenis RAF & ScrollTrigger sync
 *  • ScrollTrigger → maps scroll progress to video.currentTime
 *  • Content blocks → staggered y/opacity fade-up on enter
 *
 * Packages (npm): gsap, lenis
 * Video: place your clip at /public/video/hero.mp4
 *   Encode tip: use frequent keyframes for smooth I-frame scrubbing
 *   e.g. ffmpeg -i input.mp4 -g 1 -vf "fps=30" -movflags faststart hero.mp4
 */

import { useEffect, useRef } from 'react';
import './landing.css';

export default function LuxuryLandingPage() {
  const videoRef = useRef(null);
  const wrapRef  = useRef(null);

  useEffect(() => {
    let tickerFn;
    let cleanupFns = [];

    (async () => {
      // Dynamic imports keep GSAP & Lenis off the SSR bundle entirely
      const { gsap }          = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const { default: Lenis } = await import('lenis');

      gsap.registerPlugin(ScrollTrigger);

      /* ── Lenis smooth scroll ── */
      const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, syncTouch: false });

      tickerFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
      lenis.on('scroll', ScrollTrigger.update);

      /* ── Video scrubbing ── */
      const video = videoRef.current;
      const wrap  = wrapRef.current;

      function initScrub() {
        video.pause();
        ScrollTrigger.create({
          trigger: wrap,
          start: 'top top',
          end:   'bottom bottom',
          onUpdate(self) {
            if (video.duration > 0) {
              video.currentTime = self.progress * video.duration;
            }
          },
        });
      }

      if (video.readyState >= 1) {
        initScrub();
      } else {
        video.addEventListener('loadedmetadata', initScrub, { once: true });
      }

      /* ── Gold progress bar ── */
      gsap.to('.lp-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end:   'bottom bottom',
          scrub: true,
        },
      });

      /* ── Scroll hint auto-hide ── */
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top+=100 top',
        onEnter:     () => document.querySelector('.lp-scroll-hint')?.classList.add('is-gone'),
        onLeaveBack: () => document.querySelector('.lp-scroll-hint')?.classList.remove('is-gone'),
      });

      /* ── Content block stagger reveals ── */
      gsap.set('.lp-block > *', { y: 30, opacity: 0 });

      document.querySelectorAll('.lp-block').forEach((block) => {
        gsap.to(Array.from(block.children), {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: { each: 0.12, ease: 'power1.in' },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      cleanupFns.push(() => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
        lenis.destroy();
        gsap.ticker.remove(tickerFn);
      });
    })();

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  return (
    <div className="lp-root">
      {/* Gold scroll progress bar */}
      <div className="lp-progress" />

      {/*
        ── Fullscreen Fixed Video Background ──
        Place your video at /public/video/hero.mp4
        The video is controlled entirely by scroll — no autoplay.
      */}
      <div className="lp-video-bg">
        <video
          ref={videoRef}
          src="/videos/hero.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>

      {/* Animated scroll indicator */}
      <div className="lp-scroll-hint" aria-hidden="true">
        <div className="lp-scroll-hint__mouse">
          <div className="lp-scroll-hint__dot" />
        </div>
        <span>Scroll</span>
      </div>

      {/* ── Scrollable Content Overlay ── */}
      <main ref={wrapRef} className="lp-wrap">

        {/* §1  Hero · Center ──────────────────────── */}
        <section className="lp-scene lp-scene--center">
          <div className="lp-block">
            <p className="lp-label">Prestige Fleet · Est. 2015</p>
            <h1 className="lp-heading">
              Beyond<br />
              <strong>Ordinary</strong>
            </h1>
            <p className="lp-body">
              Handpicked machines. Singular experiences. Every drive
              curated for those who demand the extraordinary.
            </p>
            <a href="/fleet" className="lp-cta">Explore Fleet <span>→</span></a>
            <div className="lp-stats">
              <div>
                <span className="lp-stat-num">200+</span>
                <span className="lp-stat-lbl">Vehicles</span>
              </div>
              <div>
                <span className="lp-stat-num">47</span>
                <span className="lp-stat-lbl">Marques</span>
              </div>
              <div>
                <span className="lp-stat-num">12</span>
                <span className="lp-stat-lbl">Cities</span>
              </div>
            </div>
          </div>
        </section>

        <div className="lp-gap" />

        {/* §2  The Experience · Left ──────────────── */}
        <section className="lp-scene lp-scene--left">
          <div className="lp-block">
            <hr className="lp-rule" />
            <p className="lp-label">The Experience</p>
            <h2 className="lp-heading">
              Crafted For<br />
              The <strong>Elite</strong>
            </h2>
            <p className="lp-body">
              White-glove concierge delivery, bespoke itineraries,
              and a dedicated curator on call — 24 hours a day.
            </p>
            <a href="#" className="lp-cta">Our Services <span>→</span></a>
          </div>
        </section>

        <div className="lp-gap" />

        {/* §3  The Fleet · Right ──────────────────── */}
        <section className="lp-scene lp-scene--right">
          <div className="lp-block">
            <hr className="lp-rule" />
            <p className="lp-label">The Fleet</p>
            <h2 className="lp-heading">
              Machines That<br />
              <strong>Move</strong> the Soul
            </h2>
            <p className="lp-body">
              From track-bred hypercars to open-air grand tourers —
              every vehicle in our fleet tells a story worth living.
            </p>
            <a href="#" className="lp-cta">View All Vehicles <span>→</span></a>
          </div>
        </section>

        <div className="lp-gap" />

        {/* §4  Membership · Center ────────────────── */}
        <section className="lp-scene lp-scene--center">
          <div className="lp-block">
            <p className="lp-label">Motor Club Membership</p>
            <h2 className="lp-heading">
              Membership<br />
              <strong>Unlocks</strong> Everything
            </h2>
            <p className="lp-body">
              Unlimited access. Priority reservations.
              Members-only experiences that push the boundary
              between desire and reality.
            </p>
            <a href="/motorClubMembership" className="lp-cta">Join the Club <span>→</span></a>
            <div className="lp-stats">
              <div>
                <span className="lp-stat-num">∞</span>
                <span className="lp-stat-lbl">Miles</span>
              </div>
              <div>
                <span className="lp-stat-num">24/7</span>
                <span className="lp-stat-lbl">Concierge</span>
              </div>
              <div>
                <span className="lp-stat-num">0</span>
                <span className="lp-stat-lbl">Compromises</span>
              </div>
            </div>
          </div>
        </section>

        <div className="lp-gap" />

        {/* §5  Final CTA · Left ───────────────────── */}
        <section className="lp-scene lp-scene--left">
          <div className="lp-block">
            <hr className="lp-rule" />
            <p className="lp-label">Reserve Tonight</p>
            <h2 className="lp-heading">
              Your Drive<br />
              Awaits <strong>You</strong>
            </h2>
            <p className="lp-body">
              The most extraordinary vehicles in the world.
              Available to you, tonight.
            </p>
            <a href="#" className="lp-cta">Make a Reservation <span>→</span></a>
          </div>
        </section>

      </main>
    </div>
  );
}
