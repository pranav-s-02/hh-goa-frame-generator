/* ============================================================
   HH Goa 2026 — Single-Page Hero Landing (No Scroll)
   ============================================================ */

import { renderEditor } from './editor.js';
import { getAssetUrl } from '../utils/assetPath.js';

/**
 * Check if user prefers reduced motion.
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Render single-page 100vh hero landing into container.
 * @param {HTMLElement} container
 */
export function renderLanding(container) {
  const reducedMotion = prefersReducedMotion();

  container.innerHTML = `
    <main class="landing" role="main">

      <!-- Ambient Glow Orbs -->
      <div class="ambient-glow glow-1" aria-hidden="true"></div>
      <div class="ambient-glow glow-2" aria-hidden="true"></div>
      <div class="ambient-glow glow-3" aria-hidden="true"></div>

      <!-- Cyber Grid Overlay -->
      <div class="cyber-grid-overlay" aria-hidden="true"></div>

      <!-- Hero Video Background -->
      <div class="hero-video-wrap ${reducedMotion ? 'is-hidden' : ''}" aria-hidden="true">
        <video
          class="hero-video"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
        >
          <source src="${getAssetUrl('/assets/video/Prehype.mp4')}" type="video/mp4" />
        </video>
      </div>

      <!-- Static fallback for reduced motion -->
      <div class="hero-static-bg ${reducedMotion ? 'is-active' : ''}" aria-hidden="true"></div>

      <!-- Overlay & Vignette -->
      <div class="hero-overlay" aria-hidden="true"></div>

      <!-- Top Header Bar -->
      <header class="landing-header">
        <div class="brand-pill">
          <img
            class="brand-logo-img"
            src="${getAssetUrl('/assets/logos/Hacker house.png')}"
            alt="Hacker House"
          />
          <div class="brand-divider"></div>
          <div class="brand-event-tag">
            <span class="pulse-dot"></span>
            <span>GOA 2026</span>
          </div>
        </div>

        <div class="header-right">
          <span class="no-login-badge">CLIENT-SIDE · NO LOGIN REQUIRED</span>
        </div>
      </header>

      <!-- Center Hero Content -->
      <section class="hero-content">
        <div class="hero-badge-wrap">
          <img
            class="hero-hindi-svg"
            src="${getAssetUrl('/assets/logos/goa_hindi.svg')}"
            alt="Goa"
            width="32"
            height="32"
          />
          <span class="hero-badge-text">BUILDER IDENTITY POSTER STUDIO</span>
        </div>

        <h1 class="hero-headline">
          BUILD YOUR <br /><span class="cyan-gradient-text">GOA IDENTITY</span>
        </h1>

        <p class="hero-sub">
          Create your collectible <strong>Hacker House Goa 2026</strong> builder pass.
          Solo or Crew — customize your frame, embed live QR, download HD PNG & share.
        </p>

        <!-- CTAs for Solo & Crew -->
        <div class="cta-actions-wrap">
          <button class="cta-primary-glow" id="cta-solo" type="button" aria-label="Build Solo Card">
            <span class="cta-label">Create Solo Card</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>

          <button class="cta-purple-glass" id="cta-crew" type="button" aria-label="Build Crew Card">
            <span class="cta-label">Create Crew Card</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>

        <!-- 4 Steps Banner -->
        <div class="four-steps-bar">
          <div class="step-item"><span class="step-num">01</span> Upload Photo</div>
          <div class="step-item"><span class="step-num">02</span> Build Identity</div>
          <div class="step-item"><span class="step-num">03</span> Download HD</div>
          <div class="step-item"><span class="step-num">04</span> Share Frame</div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <p>Hacker House Goa 2026 · Built for Hackers & Creators</p>
      </footer>

    </main>
  `;

  // ── Navigation Listeners ──

  const navigateToEditor = (mode = 'individual') => {
    renderEditor(container, mode);
  };

  container.querySelector('#cta-solo')?.addEventListener('click', () => navigateToEditor('individual'));
  container.querySelector('#cta-crew')?.addEventListener('click', () => navigateToEditor('team'));

  // ── Reduced Motion Listener (live toggle) ──

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionQuery.addEventListener('change', (e) => {
    const videoWrap = container.querySelector('.hero-video-wrap');
    const staticBg = container.querySelector('.hero-static-bg');
    const video = container.querySelector('.hero-video');

    if (e.matches) {
      videoWrap?.classList.add('is-hidden');
      staticBg?.classList.add('is-active');
      video?.pause();
    } else {
      videoWrap?.classList.remove('is-hidden');
      staticBg?.classList.remove('is-active');
      video?.play();
    }
  });

  // ── Pause video when tab is hidden ──

  document.addEventListener('visibilitychange', () => {
    const video = container.querySelector('.hero-video');
    if (!video) return;
    if (document.hidden) {
      video.pause();
    } else if (!prefersReducedMotion()) {
      video.play();
    }
  });
}
