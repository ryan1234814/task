'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import Terminal from '@/components/Terminal';
import type { TerminalLine } from '@/components/Terminal';
import './landing.css';

// ===== Terminal Content =====
const terminalLines: TerminalLine[] = [
  { type: 'command', text: 'npm create edumanage-app', delay: 600, speed: 35 },
  { type: 'output', text: '✔ Project scaffolded successfully', delay: 300 },
  { type: 'output', text: '  → /Users/admin/edumanage-platform', delay: 200 },
  { type: 'blank', text: '', delay: 200 },
  { type: 'command', text: 'cd edumanage-platform && ls -la', delay: 500, speed: 30 },
  { type: 'output', text: 'total 48', delay: 200 },
  { type: 'output', text: 'drwxr-xr-x  12 admin  staff   384  Mar 24  10:32  ./', delay: 50 },
  { type: 'output', text: 'drwxr-xr-x   5 admin  staff   160  Mar 24  09:15  ../', delay: 50 },
  { type: 'filename', text: 'drwxr-xr-x   3 admin  staff    96  Mar 24  10:30  src/', delay: 50 },
  { type: 'filename', text: '-rw-r--r--   1 admin  staff   1.2k  Mar 24  10:28  package.json', delay: 50 },
  { type: 'filename', text: '-rw-r--r--   1 admin  staff   3.4k  Mar 24  10:25  tsconfig.json', delay: 50 },
  { type: 'blank', text: '', delay: 300 },
  { type: 'command', text: 'npx edumanage setup --ai --analytics', delay: 600, speed: 28 },
  { type: 'output', text: '⚙️  Configuring AI tools...', delay: 400 },
  { type: 'success', text: '  ✓ AI Test Generator — ready', delay: 600 },
  { type: 'success', text: '  ✓ Smart Study Planner — ready', delay: 400 },
  { type: 'success', text: '  ✓ AI Evaluation Engine — ready', delay: 400 },
  { type: 'output', text: '📊 Initializing analytics dashboard...', delay: 500 },
  { type: 'success', text: '  ✓ Real-time attendance tracking — online', delay: 500 },
  { type: 'success', text: '  ✓ Performance metrics — streaming', delay: 400 },
  { type: 'success', text: '  ✓ Batch distribution — synchronized', delay: 400 },
  { type: 'blank', text: '', delay: 300 },
  { type: 'command', text: 'npm run dev', delay: 700, speed: 25 },
  { type: 'output', text: '', delay: 600 },
  { type: 'success', text: '> edumanage@2.0.0 dev', delay: 200 },
  { type: 'success', text: '> next dev', delay: 200 },
  { type: 'blank', text: '', delay: 400 },
  { type: 'info', text: '  ▲ Next.js 16 — ready at http://localhost:3000', delay: 600 },
  { type: 'output', text: '  ✓ Dashboard: http://localhost:3000/dashboard', delay: 400 },
  { type: 'output', text: '  ✓ API Routes: http://localhost:3000/api', delay: 300 },
  { type: 'blank', text: '', delay: 400 },
  { type: 'prompt', text: 'Ready. Waiting for requests...', delay: 500 },
];

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const terminalSectionRef = useRef<HTMLDivElement>(null);
  const terminalWrapperRef = useRef<HTMLDivElement>(null);
  const terminalAnimRef = useRef<gsap.core.Tween | null>(null);

  // ===== Particle positions stored in refs =====
  const particleData = useRef<Array<{
    el: HTMLDivElement;
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX: number;
    baseY: number;
  }>>([]);

  // ===== GSAP Animations =====
  useEffect(() => {
    // Register ScrollTrigger only if available
    let hasScrollTrigger = false;
    try {
      gsap.registerPlugin(ScrollTrigger);
      hasScrollTrigger = true;
    } catch {
      // ScrollTrigger not available, skip
    }

    // Hero entrance timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(badgeRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    })
    .to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
    }, '-=0.4')
    .to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.5')
    .to(ctaRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
    }, '-=0.3')
    .to(bottomRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, '-=0.2')
    .to(dividerRef.current, {
      opacity: 1,
      duration: 0.6,
    }, '-=0.4');

    // Animate terminal in when it scrolls into view
    if (hasScrollTrigger && terminalWrapperRef.current && terminalSectionRef.current) {
      terminalAnimRef.current = gsap.fromTo(
        terminalWrapperRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: terminalSectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    } else {
      // Fallback: just show it
      if (terminalWrapperRef.current) {
        terminalWrapperRef.current.style.opacity = '1';
        terminalWrapperRef.current.style.transform = 'translateY(0)';
      }
    }

    // Floating animation for CTA arrow
    gsap.to('.landing-cta .btn-icon', {
      y: 4,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    return () => {
      tl.kill();
      if (terminalAnimRef.current) {
        terminalAnimRef.current.kill();
      }
    };
  }, []);

  // ===== Floating Particles =====
  useEffect(() => {
    if (!particlesRef.current) return;

    const container = particlesRef.current;
    const particleCount = 30;
    const particles: typeof particleData.current = [];

    // Clear any existing particles
    container.innerHTML = '';

    for (let i = 0; i < particleCount; i++) {
      const el = document.createElement('div');
      const size = 2 + Math.random() * 4;
      const isSaffron = Math.random() < 0.2;
      const isGreen = !isSaffron && Math.random() < 0.15;

      el.className = `landing-particle${isSaffron ? ' saffron' : ''}${isGreen ? ' green' : ''}`;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.opacity = String(0.15 + Math.random() * 0.25);

      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      el.style.left = x + 'px';
      el.style.top = y + 'px';

      container.appendChild(el);

      particles.push({
        el,
        x,
        y,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseX: x,
        baseY: y,
      });
    }

    particleData.current = particles;

    // Animation loop
    let animationId: number;
    const animateParticles = () => {
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around screen
        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = window.innerHeight + 10;
        if (p.y > window.innerHeight + 10) p.y = -10;

        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
      });

      animationId = requestAnimationFrame(animateParticles);
    };

    animationId = requestAnimationFrame(animateParticles);

    // Mouse interaction - particles react slightly to cursor
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      particles.forEach(p => {
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;

        if (dist < maxDist) {
          const force = (1 - dist / maxDist) * 0.5;
          p.vx -= (dx / dist) * force * 0.02;
          p.vy -= (dy / dist) * force * 0.02;

          // Dampen
          p.vx *= 0.98;
          p.vy *= 0.98;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      particles.forEach(p => {
        p.x = Math.min(p.x, window.innerWidth);
        p.y = Math.min(p.y, window.innerHeight);
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // ===== Ripple effect on CTA =====
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty('--ripple-x', x + '%');
    btn.style.setProperty('--ripple-y', y + '%');
  };

  return (
    <div className="landing-page">
      {/* Grid Background */}
      <div className="landing-grid" />

      {/* Jaali Pattern */}
      <div className="landing-jaali" />

      {/* Indian Arch */}
      <div className="landing-arch" />

      {/* Concentric Circles */}
      <div className="landing-circles">
        <div className="landing-circle" />
        <div className="landing-circle" />
        <div className="landing-circle" />
        <div className="landing-circle" />
        <div className="landing-circle" />
        <div className="landing-circle" />
      </div>

      {/* Radial Glow */}
      <div className="landing-glow" />

      {/* Indian Mandala Decoration */}
      <div className="landing-mandala" />

      {/* Indian Corner Decorations */}
      <div className="landing-corner tl" />
      <div className="landing-corner tr" />
      <div className="landing-corner bl" />
      <div className="landing-corner br" />

      {/* Floating Particles Container */}
      <div ref={particlesRef} />

      {/* ===== HERO SECTION ===== */}
      <section className="landing-hero-section">
        {/* Hero Content */}
        <div ref={heroRef} className="landing-hero">
          {/* Indian Welcome Badge */}
          <div ref={badgeRef} className="landing-badge">
            <span className="saffron-dot" />
            <span>स्वागतम् · Welcome to EduManage</span>
            <span className="green-dot" />
          </div>

          {/* Main Heading */}
          <h1 ref={headingRef} className="landing-heading">
            <span className="text-light">We are</span>{' '}
            <span className="text-gradient-blue">Edu</span>
            <span className="text-indian-accent">Manage</span>
          </h1>

          {/* Subtitle */}
          <p ref={subtitleRef} className="landing-subtitle">
            India's premium education management platform — empowering institutions
            with AI-powered tools, real-time analytics, and seamless communication.
            <br />
            ज्ञानम् · शिक्षा · उत्कर्षः
          </p>

          {/* CTA Button */}
          <Link
            ref={ctaRef}
            href="/dashboard"
            className="landing-cta"
            onClick={handleCtaClick}
          >
            <span>Explore the Platform</span>
            <span className="btn-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </span>
          </Link>

          {/* Indian Themed Divider */}
          <div ref={dividerRef} className="landing-divider">
            <span className="line" />
            <span className="divider-icon">ॐ</span>
            <span className="line" />
          </div>
        </div>
      </section>

      {/* ===== TERMINAL SECTION ===== */}
      <section ref={terminalSectionRef} className="landing-terminal-section">
        <div className="landing-section-label">
          <span className="saffron-dot" />
          <span>Developer Experience</span>
          <span className="green-dot" />
        </div>
        <h2 className="landing-section-title">
          See it in <span className="text-gradient-blue">action</span>
        </h2>
        <p className="landing-section-subtitle">
          Watch our platform spin up in seconds — AI tools, analytics, and all.
        </p>

        <div ref={terminalWrapperRef} style={{ opacity: 0, transform: 'translateY(40px)' }}>
          <Terminal
            lines={terminalLines}
            typingSpeed={22}
            lineDelay={200}
            title="edumanage — terminal"
            className="landing-terminal"
            interactive
          />
        </div>

        <div className="landing-terminal-cta">
          <Link href="/dashboard" className="landing-cta-secondary">
            <span>Get Started Free</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Bottom Strip */}
      <div ref={bottomRef} className="landing-bottom-alt">
        <span className="landing-bottom-brand">
          ✦ EduManage Pro v2.0
        </span>
        <div className="landing-bottom-links">
          <a href="#">Features</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
        </div>
      </div>
    </div>
  );
}
