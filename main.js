/**
 * IMC Prestige — Luxury Landing · main.js
 *
 * Scroll architecture:
 *  Lenis (smooth physics) → GSAP ticker → ScrollTrigger → video.currentTime
 *
 * Mobile / iOS fixes:
 *  - hero-mobile.mp4 (7 MB / 540p) served to all mobile devices
 *  - Explicit video.load() required by iOS Safari to begin fetching
 *  - play()→pause() "unlock" makes iOS render frames on currentTime changes
 *  - profile:baseline in mobile encode = widest iOS/Android decoder support
 */

'use strict';

gsap.registerPlugin(ScrollTrigger);

/* ── Device Detection ──────────────────────────────────────── */
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const isMobile = isIOS ||
  /Android/i.test(navigator.userAgent) ||
  window.matchMedia('(max-width: 768px)').matches;

/* ── Lenis — Smooth Scroll Physics ────────────────────────── */
const lenis = new Lenis({
  lerp: 0.075,
  smoothWheel: true,
  syncTouch: false,  // keep native iOS momentum touch feel
});

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);

/* ── Video ─────────────────────────────────────────────────── */
const video = document.getElementById('bgVideo');

// Serve the 7 MB / 540p mobile cut on phones & tablets.
// The desktop version is 37 MB all-I-frame; far too large for cellular.
if (isMobile) {
  video.src = './videos/hero-mobile.mp4';
}

/**
 * video.load() is mandatory on iOS Safari.
 * Without it the browser will not begin fetching even with preload="metadata".
 */
video.load();

let scrubReady = false;

function initScrub() {
  if (scrubReady) return;
  scrubReady = true;
  video.pause();

  ScrollTrigger.create({
    trigger: '#scrollWrap',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate(self) {
      if (video.duration > 0) {
        video.currentTime = self.progress * video.duration;
      }
    },
  });
}

/**
 * iOS Safari will not render video frames when you set currentTime
 * unless the video has been "played" at least once first.
 *
 * The fix: call play() immediately after metadata loads (muted +
 * playsinline satisfies iOS autoplay policy), then instantly pause().
 * After that, currentTime scrubbing renders correctly.
 */
function onMetaReady() {
  if (isIOS) {
    video.play()
      .then(() => {
        video.pause();
        video.currentTime = 0;
        initScrub();
      })
      .catch(initScrub); // graceful fallback if play is blocked
  } else {
    initScrub();
  }
}

if (video.readyState >= 1) {
  onMetaReady();
} else {
  video.addEventListener('loadedmetadata', onMetaReady, { once: true });
}

/* ── Progress Bar ──────────────────────────────────────────── */
gsap.to('#progressBar', {
  scaleX: 1,
  ease: 'none',
  scrollTrigger: {
    trigger: '#scrollWrap',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
  },
});

/* ── Scroll Hint Hide ──────────────────────────────────────── */
ScrollTrigger.create({
  trigger: '#scrollWrap',
  start: 'top+=100 top',
  onEnter:     () => document.getElementById('scrollHint').classList.add('is-gone'),
  onLeaveBack: () => document.getElementById('scrollHint').classList.remove('is-gone'),
});

/* ── Content Block Stagger Reveals ────────────────────────── */
gsap.set('[data-reveal] > *', { y: 30, opacity: 0 });

gsap.utils.toArray('[data-reveal]').forEach((block) => {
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
