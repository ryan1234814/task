'use client';

import './globals.css';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// ===== CURSOR GLOW COMPONENT =====
function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const glowPos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const hoverActive = useRef(false);
  const trailHistory = useRef<Array<{ x: number; y: number; time: number }>>([]);

  const animate = useCallback(() => {
    const glow = glowRef.current;
    const dot = dotRef.current;
    if (!glow || !dot) return;

    glowPos.current.x += (mousePos.current.x - glowPos.current.x) * 0.08;
    glowPos.current.y += (mousePos.current.y - glowPos.current.y) * 0.08;

    dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.25;
    dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.25;

    glow.style.transform = `translate(${glowPos.current.x}px, ${glowPos.current.y}px) translate(-50%, -50%)`;
    dot.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;

    trailHistory.current.push({ x: mousePos.current.x, y: mousePos.current.y, time: Date.now() });
    trailHistory.current = trailHistory.current.filter(p => Date.now() - p.time < 400);

    if (trailRef.current) {
      const trail = trailRef.current;
      const now = Date.now();
      const activeTrails = trailHistory.current.filter(p => now - p.time < 300);
      const currentChildren = trail.children.length;

      if (activeTrails.length > currentChildren) {
        for (let i = currentChildren; i < activeTrails.length; i++) {
          const t = activeTrails[i];
          const dot2 = document.createElement('div');
          dot2.className = 'cursor-trail';
          dot2.style.left = t.x + 'px';
          dot2.style.top = t.y + 'px';
          dot2.style.opacity = '0.4';
          dot2.style.width = (3 + Math.random() * 3) + 'px';
          dot2.style.height = dot2.style.width;
          trail.appendChild(dot2);

          setTimeout(() => {
            dot2.style.opacity = '0';
            setTimeout(() => dot2.remove(), 300);
          }, 100);
        }
      }
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      const target = e.target as HTMLElement;
      const interactiveSelectors = [
        'a', 'button', '.btn', '.nav-item', '.nav-link', '.nav-btn',
        '.stat-card', '.course-card', '.podium-item', '.rank-item',
        '.card-link', '.tab', '.edu-select', '.edu-input'
      ];
      const isInteractive = interactiveSelectors.some(sel => target.closest(sel));

      hoverActive.current = !!isInteractive;
      if (glowRef.current) {
        glowRef.current.classList.toggle('hover-active', !!isInteractive);
      }
      if (dotRef.current) {
        dotRef.current.classList.toggle('hover-active', !!isInteractive);
      }
    };

    const handleClick = () => {
      if (glowRef.current) {
        glowRef.current.classList.remove('click-active');
        void glowRef.current.offsetWidth;
        glowRef.current.classList.add('click-active');
      }
    };

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    mousePos.current = { x: centerX, y: centerY };
    glowPos.current = { x: centerX, y: centerY };
    dotPos.current = { x: centerX, y: centerY };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <div ref={dotRef} className="cursor-dot" />
      <div ref={trailRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9998 }} />
    </>
  );
}

// ===== RIPPLE EFFECT =====
function useRippleEffect() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest('.btn, .nav-btn');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      (btn as HTMLElement).style.setProperty('--ripple-x', x + '%');
      (btn as HTMLElement).style.setProperty('--ripple-y', y + '%');
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);
}

// ===== SCROLL REVEAL =====
function useScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      const elements = document.querySelectorAll('.reveal:not(.revealed)');
      elements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname]);
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const pathname = usePathname();

  // Check if we're on the landing page (root path)
  const isLanding = pathname === '/';

  // Initialize effects (only for non-landing pages)
  useRippleEffect();
  useScrollReveal();

  useEffect(() => {
    const now = new Date();
    setCurrentDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
  }, []);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { path: '/courses', label: 'Courses', icon: 'fa-book-open' },
    { path: '/students', label: 'Students', icon: 'fa-user-graduate' },
    { path: '/attendance', label: 'Attendance', icon: 'fa-calendar-check' },
    { path: '/tests', label: 'Tests', icon: 'fa-brain' },
    { path: '/timetable', label: 'Timetable', icon: 'fa-clock' },
    { path: '/notifications', label: 'Comms', icon: 'fa-bell' },
  ];

  const teacherNavItems = [
    { path: '/teacher', label: 'Dashboard', icon: 'fa-chalkboard-teacher' },
    { path: '/teacher/study-material', label: 'Materials', icon: 'fa-folder-open' },
    { path: '/teacher/ai-tools', label: 'AI Tools', icon: 'fa-robot' },
    { path: '/teacher/reports', label: 'Reports', icon: 'fa-chart-bar' },
    { path: '/teacher/planner', label: 'Planner', icon: 'fa-calendar-alt' },
  ];

  const studentNavItems = [
    { path: '/student', label: 'Dashboard', icon: 'fa-user-graduate' },
    { path: '/student/give-test', label: 'Give Test', icon: 'fa-file-pen' },
    { path: '/student/analysis', label: 'Analysis', icon: 'fa-chart-line' },
    { path: '/student/study-guide', label: 'Study Guide', icon: 'fa-book' },
    { path: '/student/ranking', label: 'Ranking', icon: 'fa-trophy' },
    { path: '/student/portfolio', label: 'Portfolio', icon: 'fa-award' },
  ];

  // ===== LANDING PAGE LAYOUT — no sidebar, no header =====
  if (isLanding) {
    return (
      <html lang="en">
        <head>
          <title>EduManage Pro — Premium Education Management Platform</title>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        </head>
        <body>
          {children}
        </body>
      </html>
    );
  }

  // ===== APP LAYOUT — with sidebar and header =====
  return (
    <html lang="en">
      <head>
        <title>EduManage Pro — Education Platform</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body>
        {/* Cursor glow — hidden on touch devices */}
        <CursorGlow />

        <div className="app-layout">
          {/* ===== SIDEBAR ===== */}
          <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
            <div className="sidebar-brand">
              <div className="brand-wordmark">
                <div className="brand-mark">EM</div>
                <div>
                  EDUMANAGE
                  <span className="brand-sub">Education Platform</span>
                </div>
              </div>
            </div>

            <nav className="sidebar-nav">
              <div className="sidebar-label">Admin</div>
              {navItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`nav-item${isActive(item.path) ? ' active' : ''}`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="sidebar-label" style={{ marginTop: 8 }}>Teacher</div>
              {teacherNavItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`nav-item${isActive(item.path) ? ' active' : ''}`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="sidebar-label" style={{ marginTop: 8 }}>Student</div>
              {studentNavItems.map(item => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`nav-item${isActive(item.path) ? ' active' : ''}`}
                >
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="sidebar-footer">
              <div className="sidebar-user">
                <div className="user-avatar">AD</div>
                <div className="user-info">
                  <span className="user-name">Admin User</span>
                  <span className="user-role">Admin</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile overlay */}
          {sidebarOpen && (
            <div
              style={{
                position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
                zIndex: 999,
              }}
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* ===== MAIN AREA ===== */}
          <div className="main-content">
            {/* ===== TOP NAV BAR — light theme (no black) ===== */}
            <header className="top-nav">
              <div className="nav-left">
                <button className="hamburger" onClick={() => setSidebarOpen(true)}>
                  <i className="fas fa-bars"></i>
                </button>
              </div>

              <div className="nav-center">
                {navItems.slice(0, 5).map(item => (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`nav-link${isActive(item.path) ? ' active' : ''}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="nav-actions">
                {currentDate && <span className="nav-date">{currentDate}</span>}
                <button className="nav-btn" title="Notifications">
                  <i className="fas fa-bell"></i>
                  <span className="badge">5</span>
                </button>
                <button className="nav-btn" title="Messages">
                  <i className="fas fa-envelope"></i>
                  <span className="badge">3</span>
                </button>
              </div>
            </header>

            {/* ===== PAGE CONTENT ===== */}
            <div className="page-content">
              {children}
            </div>
          </div>
        </div>

        {/* Toast */}
        <div className="toast" id="toast">
          <i className="fas fa-check-circle" style={{ color: '#2E7DD7' }}></i>
          <span id="toastMessage">Action completed</span>
        </div>
      </body>
    </html>
  );
}
