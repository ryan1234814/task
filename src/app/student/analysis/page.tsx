'use client';

import { useEffect, useRef } from 'react';
import { subjectPerformance, performanceData } from '@/data/mockData';

export default function AnalysisPage() {
  const radarRef = useRef<HTMLCanvasElement>(null);
  const trendRef = useRef<HTMLCanvasElement>(null);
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
                backgroundColor: 'rgba(79,70,229,0.1)',
                borderColor: '#4f46e5',
                borderWidth: 2,
                pointBackgroundColor: subjectPerformance.map(s => s.color),
                pointBorderColor: 'white',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
              },
              {
                label: 'Batch Avg',
                data: subjectPerformance.map(s => Math.max(40, s.score - 10 + Math.floor(Math.random() * 15))),
                backgroundColor: 'rgba(148,163,184,0.08)',
                borderColor: '#94a3b8',
                borderWidth: 1,
                pointBackgroundColor: '#94a3b8',
                pointBorderColor: 'white',
                pointBorderWidth: 1,
                pointRadius: 3,
                borderDash: [4, 4],
              }],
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
                },
              },
              animation: { duration: 1000, easing: 'easeOutQuart' },
            },
          });
          chartInstances.current.push(chart);
        }
      }

      if (trendRef.current) {
        const ctx = trendRef.current.getContext('2d');
        if (ctx) {
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, 'rgba(79,70,229,0.2)');
          gradient.addColorStop(1, 'rgba(79,70,229,0.0)');

          const chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: performanceData.months,
              datasets: [
                { label: 'Your Score', data: performanceData.scores, borderColor: '#4f46e5', backgroundColor: gradient, borderWidth: 3, fill: true, tension: 0.4, pointBackgroundColor: '#4f46e5', pointBorderColor: 'white', pointBorderWidth: 2, pointRadius: 5, pointHoverRadius: 7 },
                { label: 'Batch Average', data: performanceData.averages, borderColor: '#94a3b8', backgroundColor: 'transparent', borderWidth: 2, tension: 0.4, pointBackgroundColor: '#94a3b8', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 3, borderDash: [5, 5] },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: {
                legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 6, font: { size: 11 } } },
                tooltip: { callbacks: { label: (ctx: any) => `${ctx.dataset.label}: ${ctx.parsed.y}%` } },
              },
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

  const subjectDetails = [
    { subject: 'Physics', score: 85, batchAvg: 72, rank: 2, trend: '+5%', color: '#4f46e5', strengths: ['Mechanics', 'Thermodynamics'], weaknesses: ['Optics'] },
    { subject: 'Chemistry', score: 72, batchAvg: 68, rank: 4, trend: '+3%', color: '#0ea5e9', strengths: ['Physical Chem'], weaknesses: ['Organic Chem'] },
    { subject: 'Mathematics', score: 91, batchAvg: 76, rank: 1, trend: '+8%', color: '#10b981', strengths: ['Calculus', 'Algebra'], weaknesses: ['Geometry'] },
    { subject: 'Biology', score: 78, batchAvg: 71, rank: 3, trend: '+2%', color: '#f59e0b', strengths: ['Genetics'], weaknesses: ['Plant Physiology'] },
    { subject: 'Aptitude', score: 88, batchAvg: 80, rank: 2, trend: '+6%', color: '#8b5cf6', strengths: ['Logical Reasoning'], weaknesses: ['Data Interpretation'] },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-chart-bar" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Analysis Reports</h1>
          <p className="section-subtitle">Deep dive into your performance across subjects</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-outline"><i className="fas fa-download"></i> Download Report</button>
          <select className="chart-select"><option>This Term</option><option>Last Term</option></select>
        </div>
      </div>

      {/* Subject Score Cards */}
      <div className="subject-scores-grid" style={{ marginBottom: 24 }}>
        {subjectDetails.map((subj, i) => (
          <div key={i} className="subject-score-card animate-fadeInUp" style={{ animationDelay: `${i * 0.06}s`, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="subject-score-circle" style={{ background: subj.color }}>{subj.score}</div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--dark)' }}>{subj.subject}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>Batch Avg: {subj.batchAvg}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--gray-500)' }}>Rank #{subj.rank}</span>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--success)' }}>{subj.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="dashboard-grid">
        <div className="card animate-fadeInUp stagger-1">
          <div className="card-header">
            <h3><i className="fas fa-chart-pie"></i> Subject Radar Comparison</h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>You vs Batch Avg</span>
          </div>
          <div style={{ padding: '12px 20px', height: 280 }}>
            <canvas ref={radarRef}></canvas>
          </div>
        </div>
        <div className="card animate-fadeInUp stagger-2">
          <div className="card-header">
            <h3><i className="fas fa-chart-line"></i> Performance Trend</h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>6-Month Progress</span>
          </div>
          <div style={{ padding: '12px 20px', height: 280 }}>
            <canvas ref={trendRef}></canvas>
          </div>
        </div>
      </div>

      {/* Subject-wise Breakdown */}
      <div className="card animate-fadeInUp" style={{ marginTop: 4 }}>
        <div className="card-header">
          <h3><i className="fas fa-list"></i> Detailed Subject Analysis</h3>
        </div>
        <div style={{ padding: '12px 0' }}>
          {subjectDetails.map((subj, i) => (
            <div key={i} style={{
              padding: '16px 22px', borderBottom: i < subjectDetails.length - 1 ? '1px solid var(--gray-100)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: subj.color }}></div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--dark)' }}>{subj.subject}</h4>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Rank: <strong style={{ color: 'var(--dark)' }}>#{subj.rank}</strong></span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: subj.color }}>{subj.score}/100</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--gray-500)', fontWeight: 500 }}>Strengths: </span>
                  {subj.strengths.map((s, j) => (
                    <span key={j} style={{ fontSize: '0.72rem', color: 'var(--success)', fontWeight: 600, marginRight: 8 }}>{s}</span>
                  ))}
                </div>
                <div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--gray-500)', fontWeight: 500 }}>Focus Areas: </span>
                  {subj.weaknesses.map((w, j) => (
                    <span key={j} style={{ fontSize: '0.72rem', color: 'var(--danger)', fontWeight: 600, marginRight: 8 }}>{w}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
