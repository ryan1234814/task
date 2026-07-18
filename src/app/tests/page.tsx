'use client';

import { useState, useEffect, useRef } from 'react';
import { teacherTests, studyMaterials } from '@/data/mockData';

export default function TestsPage() {
  const [activeTab, setActiveTab] = useState('tests');
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInst = useRef<any>(null);

  useEffect(() => {
    if (activeTab !== 'results') return;
    const loadChart = async () => {
      const { Chart } = await import('chart.js');
      if (chartInst.current) chartInst.current.destroy();
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        if (ctx) {
          chartInst.current = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Aptitude'],
              datasets: [
                { label: 'Average Score', data: [72, 68, 78, 65, 82], backgroundColor: 'rgba(79,70,229,0.7)', borderRadius: 6, borderSkipped: false },
                { label: 'Highest Score', data: [95, 92, 98, 88, 96], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 6, borderSkipped: false },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 6, font: { size: 11 } } } },
              scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 11 } } },
                x: { grid: { display: false }, ticks: { font: { size: 11 } } },
              },
              animation: { duration: 800 },
            },
          });
        }
      }
    };
    loadChart();
    return () => { if (chartInst.current) chartInst.current.destroy(); };
  }, [activeTab]);

  const statusStyle = (status: string) => {
    const map: Record<string, { bg: string; color: string }> = {
      upcoming: { bg: '#e0f2fe', color: 'var(--secondary)' },
      live: { bg: '#ecfdf5', color: 'var(--success)' },
      completed: { bg: 'var(--gray-100)', color: 'var(--gray-500)' },
      draft: { bg: '#fef3c7', color: 'var(--warning)' },
    };
    return map[status] || map.upcoming;
  };

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1>Tests &amp; Study Materials</h1>
          <p className="section-subtitle">Create online tests, upload materials, and analyze performance</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-file-pen"></i> Create Test</button>
          <button className="btn btn-outline"><i className="fas fa-upload"></i> Upload Material</button>
          <button className="btn btn-accent"><i className="fas fa-robot"></i> AI Generate</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab${activeTab === 'tests' ? ' active' : ''}`} onClick={() => setActiveTab('tests')}>Tests &amp; Exams</button>
        <button className={`tab${activeTab === 'materials' ? ' active' : ''}`} onClick={() => setActiveTab('materials')}>Study Materials</button>
        <button className={`tab${activeTab === 'results' ? ' active' : ''}`} onClick={() => setActiveTab('results')}>Results &amp; Analytics</button>
      </div>

      {/* Tests */}
      {activeTab === 'tests' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 18 }}>
          {teacherTests.map((test, i) => (
            <div key={test.id} className="card-premium animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <div style={{
                display: 'inline-block', padding: '6px 16px', fontSize: '0.7rem', fontWeight: 600,
                textTransform: 'uppercase', ...statusStyle(test.status),
                letterSpacing: '0.05em',
              }}>{test.status === 'live' ? 'Live Now' : test.status.charAt(0).toUpperCase() + test.status.slice(1)}</div>
              <div style={{ padding: '12px 20px 16px' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)', marginBottom: 4 }}>{test.title}</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)', marginBottom: 12 }}>{test.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {[
                    { icon: 'fa-calendar', text: test.date },
                    { icon: 'fa-clock', text: test.duration },
                    { icon: 'fa-question-circle', text: `${test.questions} Questions` },
                    { icon: 'fa-layer-group', text: test.batches },
                  ].map((item, j) => (
                    <span key={j} style={{ fontSize: '0.76rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 5 }}>
                      <i className={`fas ${item.icon}`} style={{ color: 'var(--gray-400)', width: 14 }}></i> {item.text}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', borderTop: '1px solid var(--gray-100)' }}>
                <span style={{
                  fontSize: '0.78rem', color: test.status === 'live' ? 'var(--success)' : test.status === 'draft' ? 'var(--warning)' : 'var(--gray-500)',
                  fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  {test.status === 'live' && <><i className="fas fa-circle" style={{ fontSize: '0.5rem', color: 'var(--success)', animation: 'pulse 2s infinite' }}></i> {test.attendees} Attempting</>}
                  {test.status === 'completed' && `Avg: ${test.avgScore}`}
                  {test.status === 'draft' && 'Draft'}
                  {test.status === 'upcoming' && 'Not Started'}
                </span>
                <button className={`btn btn-${test.status === 'completed' ? 'outline' : 'primary'} btn-sm`}>
                  {test.status === 'live' ? 'Monitor' : test.status === 'completed' ? 'View Results' : test.status === 'draft' ? 'Edit & Publish' : 'Configure'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Materials */}
      {activeTab === 'materials' && (
        <>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
            {['All', 'PDF Notes', 'Video Lectures', 'Assignments', 'Previous Papers'].map((cat, i) => (
              <button key={i} className={`${i === 0 ? 'btn-primary' : 'btn-outline'} btn btn-sm`} style={{ borderRadius: 20 }}>{cat}</button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {studyMaterials.map((mat, i) => {
              const iconMap: Record<string, string> = { pdf: 'fa-file-pdf', video: 'fa-video', assignment: 'fa-file-pen', 'ai-gen': 'fa-robot' };
              const bgMap: Record<string, string> = { pdf: '#fef2f2', video: '#e0f2fe', assignment: '#fef3c7', 'ai-gen': 'var(--accent-light)' };
              const colorMap: Record<string, string> = { pdf: 'var(--danger)', video: 'var(--secondary)', assignment: 'var(--warning)', 'ai-gen': 'var(--accent)' };
              const actionIcon = mat.type === 'video' ? 'fa-play' : mat.type === 'ai-gen' ? 'fa-magic' : 'fa-download';
              return (
                <div key={mat.id} className="card-premium animate-fadeInUp" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', animationDelay: `${i * 0.05}s` }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', background: bgMap[mat.type], color: colorMap[mat.type], flexShrink: 0 }}>
                    <i className={`fas ${iconMap[mat.type]}`}></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{mat.title}</h4>
                    <span style={{ fontSize: '0.76rem', color: 'var(--gray-500)' }}>{mat.desc}</span>
                  </div>
                  <button className="btn-icon"><i className={`fas ${actionIcon}`}></i></button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Results */}
      {activeTab === 'results' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
            {[
              { value: '67%', label: 'Average Score', trend: '+5% vs last month', positive: true },
              { value: '42', label: 'Tests Conducted' },
              { value: '89%', label: 'Participation Rate' },
              { value: '8', label: 'AI-Generated Tests' },
            ].map((item, i) => (
              <div key={i} className="card-premium animate-fadeInUp" style={{ textAlign: 'center', padding: 20, animationDelay: `${i * 0.08}s` }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--dark)' }}>{item.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginTop: 2 }}>{item.label}</div>
                {item.trend && <div style={{ fontSize: '0.72rem', fontWeight: 500, marginTop: 6, color: item.positive ? 'var(--success)' : 'var(--danger)' }}>{item.trend}</div>}
              </div>
            ))}
          </div>
          <div className="card animate-fadeInUp" style={{ marginTop: 24 }}>
            <div className="card-header">
              <h3><i className="fas fa-chart-bar"></i> Subject-wise Performance</h3>
              <select className="chart-select"><option>All Batches</option><option>Batch A1</option></select>
            </div>
            <div className="chart-container">
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
