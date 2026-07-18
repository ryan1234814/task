'use client';

import { useEffect, useRef } from 'react';
import { swotData, performanceData } from '@/data/mockData';

export default function TeacherReportsPage() {
  const swotRef = useRef<HTMLCanvasElement>(null);
  const perfRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<any[]>([]);

  useEffect(() => {
    const loadCharts = async () => {
      const { Chart } = await import('chart.js');
      chartInstances.current.forEach(c => c.destroy());
      chartInstances.current = [];

      if (swotRef.current) {
        const ctx = swotRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'radar',
            data: {
              labels: swotData.labels,
              datasets: [
                { label: 'Strengths', data: swotData.strengths, backgroundColor: 'rgba(16,185,129,0.12)', borderColor: '#10b981', borderWidth: 2, pointBackgroundColor: '#10b981', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
                { label: 'Weaknesses', data: swotData.weaknesses, backgroundColor: 'rgba(239,68,68,0.12)', borderColor: '#ef4444', borderWidth: 2, pointBackgroundColor: '#ef4444', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
                { label: 'Opportunities', data: swotData.opportunities, backgroundColor: 'rgba(79,70,229,0.12)', borderColor: '#4f46e5', borderWidth: 2, pointBackgroundColor: '#4f46e5', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
                { label: 'Threats', data: swotData.threats, backgroundColor: 'rgba(245,158,11,0.12)', borderColor: '#f59e0b', borderWidth: 2, pointBackgroundColor: '#f59e0b', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6, font: { size: 10 }, padding: 12 } } },
              scales: {
                r: {
                  beginAtZero: true, max: 100,
                  grid: { color: 'rgba(0,0,0,0.05)' },
                  angleLines: { color: 'rgba(0,0,0,0.05)' },
                  pointLabels: { font: { size: 11, weight: 'bold' }, color: '#475569' },
                  ticks: { stepSize: 20, font: { size: 9 }, color: '#94a3b8' },
                }
              },
              animation: { duration: 1000, easing: 'easeOutQuart' },
            },
          });
          chartInstances.current.push(chart);
        }
      }

      if (perfRef.current) {
        const ctx = perfRef.current.getContext('2d');
        if (ctx) {
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, 'rgba(79,70,229,0.2)');
          gradient.addColorStop(1, 'rgba(79,70,229,0.0)');

          const chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: performanceData.months,
              datasets: [
                { label: 'Your Batch Avg', data: performanceData.scores, borderColor: '#4f46e5', backgroundColor: gradient, borderWidth: 3, fill: true, tension: 0.4, pointBackgroundColor: '#4f46e5', pointBorderColor: 'white', pointBorderWidth: 2, pointRadius: 5, pointHoverRadius: 7 },
                { label: 'Institute Avg', data: performanceData.averages, borderColor: '#94a3b8', backgroundColor: 'transparent', borderWidth: 2, tension: 0.4, pointBackgroundColor: '#94a3b8', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 3, borderDash: [5, 5] },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 6, font: { size: 11 } } } },
              scales: {
                y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 11 }, callback: (v: any) => v + '%' } },
                x: { grid: { display: false }, ticks: { font: { size: 11 } } },
              },
              animation: { duration: 1000, easing: 'easeOutQuart' },
            },
          });
          chartInstances.current.push(chart);
        }
      }
    };
    loadCharts();
    return () => chartInstances.current.forEach(c => c.destroy());
  }, []);

  const batchReports = [
    { batch: 'Batch A1 (JEE)', avgScore: 82, strength: 'Physics', weakness: 'Chemistry', improvement: '+8%', trend: 'up', color: '#4f46e5' },
    { batch: 'Batch A2 (JEE)', avgScore: 76, strength: 'Mathematics', weakness: 'Organic Chem', improvement: '+5%', trend: 'up', color: '#818cf8' },
    { batch: 'Batch B1 (NEET)', avgScore: 79, strength: 'Biology', weakness: 'Physics', improvement: '+12%', trend: 'up', color: '#10b981' },
    { batch: 'Batch B2 (NEET)', avgScore: 71, strength: 'Chemistry', weakness: 'Zoology', improvement: '-2%', trend: 'down', color: '#34d399' },
    { batch: 'Batch C1 (Found.)', avgScore: 85, strength: 'Science', weakness: 'Mathematics', improvement: '+6%', trend: 'up', color: '#f59e0b' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-chart-bar" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Reports & SWOT Analysis</h1>
          <p className="section-subtitle">In-depth performance analytics and batch-wide SWOT insights</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-outline"><i className="fas fa-download"></i> Export All</button>
          <button className="btn btn-primary"><i className="fas fa-sync"></i> Generate Report</button>
        </div>
      </div>

      {/* Batch Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
        {batchReports.map((batch, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ padding: 18, animationDelay: `${i * 0.06}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--dark)' }}>{batch.batch}</h4>
              <span style={{
                padding: '2px 10px', borderRadius: 12, fontSize: '0.7rem', fontWeight: 600,
                background: batch.trend === 'up' ? '#ecfdf5' : '#fef2f2',
                color: batch.trend === 'up' ? 'var(--success)' : 'var(--danger)',
              }}>
                <i className={`fas fa-arrow-${batch.trend}`}></i> {batch.improvement}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: batch.color }}>{batch.avgScore}%</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: 4 }}>avg score</span>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: '0.78rem' }}>
              <div>
                <span style={{ color: 'var(--gray-400)' }}>Strength: </span>
                <span style={{ fontWeight: 600, color: 'var(--success)' }}>{batch.strength}</span>
              </div>
              <div>
                <span style={{ color: 'var(--gray-400)' }}>Weakness: </span>
                <span style={{ fontWeight: 600, color: 'var(--danger)' }}>{batch.weakness}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="dashboard-grid">
        <div className="card animate-fadeInUp stagger-1">
          <div className="card-header">
            <h3><i className="fas fa-bullseye"></i> SWOT Radar Analysis</h3>
            <select className="chart-select"><option>Batch A1</option><option>Batch B1</option><option>Batch C1</option></select>
          </div>
          <div style={{ padding: '12px 20px', height: 300 }}>
            <canvas ref={swotRef}></canvas>
          </div>
        </div>
        <div className="card animate-fadeInUp stagger-2">
          <div className="card-header">
            <h3><i className="fas fa-chart-line"></i> Performance Trend (6 Months)</h3>
            <select className="chart-select"><option>Batch A1</option><option>Institute Avg</option></select>
          </div>
          <div style={{ padding: '12px 20px', height: 300 }}>
            <canvas ref={perfRef}></canvas>
          </div>
        </div>
      </div>

      {/* SWOT Detail Cards */}
      <div className="dashboard-grid" style={{ marginTop: 4 }}>
        <div className="card animate-fadeInUp stagger-3">
          <div className="card-header">
            <h3><i className="fas fa-check-circle" style={{ color: 'var(--success)' }}></i> Key Strengths</h3>
          </div>
          <div style={{ padding: '18px 22px' }}>
            {[
              { subject: 'Mathematics', score: 92, desc: 'Strong problem-solving skills across all batches', icon: 'fa-calculator' },
              { subject: 'Physics', score: 85, desc: 'Excellent conceptual understanding in Mechanics', icon: 'fa-atom' },
              { subject: 'Biology', score: 88, desc: 'High retention in Genetics & Evolution topics', icon: 'fa-dna' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: i < 2 ? '1px solid var(--gray-100)' : 'none' }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)', flexShrink: 0 }}>
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{item.subject}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--success)' }}>{item.score}/100</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card animate-fadeInUp stagger-4">
          <div className="card-header">
            <h3><i className="fas fa-exclamation-triangle" style={{ color: 'var(--warning)' }}></i> Areas of Improvement</h3>
          </div>
          <div style={{ padding: '18px 22px' }}>
            {[
              { subject: 'Organic Chemistry', score: 30, desc: 'Reaction mechanisms need revision across batches', icon: 'fa-flask' },
              { subject: 'Chemical Bonding', score: 40, desc: 'Conceptual clarity needed in hybridisation topics', icon: 'fa-bond' },
              { subject: 'Optics', score: 35, desc: 'Significant gap in ray optics problem solving', icon: 'fa-lightbulb' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 0', borderBottom: i < 2 ? '1px solid var(--gray-100)' : 'none' }}>
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger)', flexShrink: 0 }}>
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{item.subject}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--danger)' }}>{item.score}/100</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="card animate-fadeInUp" style={{ marginTop: 4 }}>
        <div className="card-header">
          <h3><i className="fas fa-tasks"></i> Recommended Actions</h3>
        </div>
        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { icon: 'fa-chalkboard', title: 'Organic Chemistry Remedial Class', desc: 'Conduct 3 extra sessions focusing on reaction mechanisms', priority: 'High', color: 'var(--danger)' },
            { icon: 'fa-file-pen', title: 'Mathematics Advanced Test', desc: 'Schedule a full-length advanced test for top-performing students', priority: 'Medium', color: 'var(--warning)' },
            { icon: 'fa-users', title: 'Batch B2 Peer Learning Groups', desc: 'Form study groups pairing strong and weak students for Biology', priority: 'Medium', color: 'var(--warning)' },
            { icon: 'fa-robot', title: 'AI-Generated Practice Sets', desc: 'Generate targeted MCQs for Optics using the AI Test Generator', priority: 'Low', color: 'var(--gray-500)' },
          ].map((action, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: '12px 16px', borderRadius: 'var(--radius-sm)', background: 'var(--gray-50)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                <i className={`fas ${action.icon}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{action.title}</span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, padding: '2px 10px', borderRadius: 12, background: action.priority === 'High' ? '#fef2f2' : action.priority === 'Medium' ? '#fef3c7' : '#f1f5f9', color: action.color }}>{action.priority}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{action.desc}</div>
              </div>
              <button className="btn-icon"><i className="fas fa-check-circle" style={{ color: 'var(--gray-300)' }}></i></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
