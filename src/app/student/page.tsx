'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { studentStats, subjectPerformance, rankingData, milestones, studyMaterials } from '@/data/mockData';

export default function StudentDashboard() {
  const radarRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<any[]>([]);

  useEffect(() => {
    const loadCharts = async () => {
      const { Chart } = await import('chart.js');
      chartInstances.current.forEach(c => c.destroy());
      chartInstances.current = [];

      if (radarRef.current) {
        const ctx = radarRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'radar',
            data: {
              labels: subjectPerformance.map(s => s.subject),
              datasets: [{
                label: 'Your Score',
                data: subjectPerformance.map(s => s.score),
                backgroundColor: 'rgba(235,35,35,0.08)',
                borderColor: '#eb2323',
                borderWidth: 2,
                pointBackgroundColor: '#eb2323',
                pointBorderColor: 'white',
                pointBorderWidth: 1,
                pointRadius: 4,
                pointHoverRadius: 6,
              }],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: (ctx: any) => `${ctx.label}: ${ctx.parsed.r}/100` } },
              },
              scales: {
                r: {
                  beginAtZero: true, max: 100,
                  grid: { color: 'rgba(0,0,0,0.06)' },
                  angleLines: { color: 'rgba(0,0,0,0.06)' },
                  pointLabels: { font: { size: 11, weight: 'bold', family: 'Helvetica' }, color: '#555' },
                  ticks: { stepSize: 20, font: { size: 9, family: 'Helvetica' }, color: '#aaa' },
                },
              },
              animation: { duration: 800 },
            },
          });
          chartInstances.current.push(chart);
        }
      }
    };
    loadCharts();
    return () => chartInstances.current.forEach(c => c.destroy());
  }, []);

  return (
    <>
      {/* Section Header */}
      <div className="section-header">
        <div>
          <h1>Student <span className="accent-num">Dashboard</span></h1>
          <p className="section-subtitle">Your learning journey at a glance</p>
        </div>
        <div className="section-actions">
          <Link href="/student/give-test" className="btn btn-primary"><i className="fas fa-file-pen"></i> Give Test</Link>
          <Link href="/student/analysis" className="btn btn-secondary"><i className="fas fa-chart-bar"></i> Analysis</Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {[
          { icon: 'fa-file-pen', label: 'Tests Attempted', value: studentStats.testsAttempted, change: '+4' },
          { icon: 'fa-chart-line', label: 'Average Score', value: `${studentStats.avgScore}%`, change: '+6%' },
          { icon: 'fa-trophy', label: 'Current Rank', value: `#${studentStats.rank}`, change: 'Top 3' },
          { icon: 'fa-clock', label: 'Study Hours', value: `${studentStats.studyHours}h`, change: '+18h' },
          { icon: 'fa-fire', label: 'Day Streak', value: studentStats.streak, change: 'Keep going' },
          { icon: 'fa-arrow-up', label: 'Improvement', value: `${studentStats.improvement}%`, change: '+8%' },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-change positive">{stat.change}</span>
            <div className="stat-icon"><i className={`fas ${stat.icon}`}></i></div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Radar Chart */}
        <div className="card chart-card">
          <div className="card-header">
            <h3><i className="fas fa-chart-pie"></i> Subject Performance</h3>
            <select className="edu-select" style={{ padding: '4px 28px 4px 10px', fontSize: 10 }}>
              <option>This Term</option>
              <option>Last Term</option>
            </select>
          </div>
          <div style={{ padding: '8px 20px', height: 260 }}>
            <canvas ref={radarRef}></canvas>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, padding: '0 20px 16px' }}>
            {subjectPerformance.map((subj, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  width: 36, height: 36, margin: '0 auto 4px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, color: 'white',
                  background: [0, 2, 3].includes(i) ? 'var(--accent)' : '#555',
                }}>{subj.score}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {subj.subject.slice(0, 4)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions + Streak */}
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-bolt"></i> Quick Actions</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1px', background: '#e0e0e0' }}>
            {[
              { icon: 'fa-file-pen', label: 'Give Test', href: '/student/give-test' },
              { icon: 'fa-chart-bar', label: 'Analysis', href: '/student/analysis' },
              { icon: 'fa-book', label: 'Study Guide', href: '/student/study-guide' },
              { icon: 'fa-trophy', label: 'Ranking', href: '/student/ranking' },
              { icon: 'fa-award', label: 'Portfolio', href: '/student/portfolio' },
              { icon: 'fa-cog', label: 'Settings', href: '#' },
            ].map((action, i) => (
              <Link key={i} href={action.href} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                padding: '14px 8px', background: 'white', textDecoration: 'none', color: 'inherit',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#f8f8f8'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'white'; }}
              >
                <i className={`fas ${action.icon}`} style={{ fontSize: 16, color: 'var(--accent)' }}></i>
                <span className="label-11" style={{ color: 'var(--text-muted)' }}>{action.label}</span>
              </Link>
            ))}
          </div>

          {/* Study Streak */}
          <div style={{ padding: '16px 20px', borderTop: '1px solid #e0e0e0' }}>
            <div className="label-11" style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <i className="fas fa-fire" style={{ color: 'var(--accent)' }}></i> Study Streak
            </div>
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} style={{
                  flex: 1, height: 24,
                  background: i < 12 ? 'var(--accent)' : '#eee',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 8, fontWeight: 700, color: i < 12 ? 'white' : '#ccc',
                }}>
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Leaderboard Preview */}
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-trophy"></i> Leaderboard</h3>
            <Link href="/student/ranking" className="card-link">Full</Link>
          </div>
          <div className="podium">
            {[
              { rank: 2, name: 'Priya Patel', initials: 'PP', score: 96.2, barClass: 'bar-silver', avatarClass: 'silver' },
              { rank: 1, name: 'Rahul Sharma', initials: 'RS', score: 98.5, barClass: 'bar-gold', avatarClass: 'gold' },
              { rank: 3, name: 'Kavya Nair', initials: 'KN', score: 94.8, barClass: 'bar-bronze', avatarClass: 'bronze' },
            ].map((entry) => (
              <div key={entry.rank} className="podium-item">
                <div className={`podium-avatar ${entry.avatarClass}`}>{entry.initials}</div>
                <div className="podium-name">{entry.name}</div>
                <div className="podium-score">{entry.score}%</div>
                <div className={`podium-bar ${entry.barClass}`}>{entry.rank}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 20px', borderTop: '1px solid #e0e0e0', textAlign: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              Your Rank: <strong style={{ color: 'var(--accent)' }}>#3</strong> — Keep pushing!
            </span>
          </div>
        </div>

        {/* Recent Study Materials */}
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-book"></i> Recent Materials</h3>
            <Link href="/student/study-guide" className="card-link">View</Link>
          </div>
          {studyMaterials.slice(0, 5).map((mat, i) => (
            <div key={mat.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px',
              borderBottom: i < 4 ? '1px solid #eee' : 'none',
            }}>
              <div style={{ width: 32, height: 32, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className={`fas ${mat.type === 'pdf' ? 'fa-file-pdf' : mat.type === 'video' ? 'fa-video' : mat.type === 'assignment' ? 'fa-file-pen' : 'fa-robot'}`}
                  style={{ fontSize: 12, color: 'var(--accent)' }}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{mat.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{mat.desc}</div>
              </div>
              <i className="fas fa-arrow-right" style={{ color: 'var(--accent)', fontSize: 11 }}></i>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Milestones */}
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-flag-checkered"></i> Your Milestones</h3>
          <span className="label-11" style={{ color: 'var(--text-muted)' }}>3/7 completed</span>
        </div>
        <div className="milestone-tracker">
          {milestones.slice(0, 6).map((ms) => (
            <div key={ms.day} className="milestone-item">
              <div className={`milestone-dot ${ms.completed ? 'completed' : ms.day === 4 ? 'current' : 'pending'}`}>
                {ms.completed ? <i className="fas fa-check" style={{ fontSize: 10 }}></i> : ms.day}
              </div>
              <div className="milestone-info">
                <h4>{ms.title}</h4>
                <div className="milestone-progress-text">{ms.tasks}/{ms.totalTasks} tasks</div>
              </div>
              <div className="milestone-progress">
                <div className="ferrari-progress">
                  <div className="ferrari-progress-fill" style={{ width: `${(ms.tasks / ms.totalTasks) * 100}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
