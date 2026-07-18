'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { teacherStats, studyMaterials, teacherTests, swotData, milestones, aiTools } from '@/data/mockData';

export default function TeacherDashboard() {
  const swotRef = useRef<HTMLCanvasElement>(null);
  const perfRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<any[]>([]);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const loadCharts = async () => {
      const { Chart } = await import('chart.js');
      chartInstances.current.forEach(c => c.destroy());
      chartInstances.current = [];

      // SWOT Radar — Ferrari monochrome
      if (swotRef.current) {
        const ctx = swotRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'radar',
            data: {
              labels: swotData.labels,
              datasets: [
                { label: 'Strengths', data: swotData.strengths, backgroundColor: 'rgba(235,35,35,0.08)', borderColor: '#eb2323', borderWidth: 2, pointBackgroundColor: '#eb2323', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
                { label: 'Weaknesses', data: swotData.weaknesses, backgroundColor: 'rgba(0,0,0,0.06)', borderColor: '#555', borderWidth: 2, pointBackgroundColor: '#555', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 4 },
                { label: 'Opportunities', data: swotData.opportunities, backgroundColor: 'rgba(0,0,0,0.04)', borderColor: '#888', borderWidth: 1.5, pointBackgroundColor: '#888', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 3, borderDash: [3, 3] },
                { label: 'Threats', data: swotData.threats, backgroundColor: 'rgba(0,0,0,0.03)', borderColor: '#ccc', borderWidth: 1.5, pointBackgroundColor: '#ccc', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 3, borderDash: [3, 3] },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6, font: { size: 10, family: 'Helvetica' }, padding: 12 } } },
              scales: {
                r: {
                  beginAtZero: true, max: 100,
                  grid: { color: 'rgba(0,0,0,0.06)' },
                  angleLines: { color: 'rgba(0,0,0,0.06)' },
                  pointLabels: { font: { size: 11, weight: 'bold', family: 'Helvetica' }, color: '#555' },
                  ticks: { display: false },
                }
              },
              animation: { duration: 800 },
            },
          });
          chartInstances.current.push(chart);
        }
      }

      // Performance Trend — Ferrari red line
      if (perfRef.current) {
        const ctx = perfRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
              datasets: [
                { label: 'Class Average', data: [62, 68, 75, 71, 82, 88], borderColor: '#eb2323', backgroundColor: 'transparent', borderWidth: 2, fill: false, tension: 0.3, pointBackgroundColor: '#eb2323', pointBorderColor: 'white', pointBorderWidth: 2, pointRadius: 4, pointHoverRadius: 6 },
                { label: 'Batch A1', data: [58, 61, 64, 63, 67, 70], borderColor: '#555', backgroundColor: 'transparent', borderWidth: 1.5, tension: 0.3, pointBackgroundColor: '#555', pointBorderColor: 'white', pointBorderWidth: 1, pointRadius: 3, borderDash: [4, 4] },
              ],
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 6, font: { size: 10, family: 'Helvetica' } } } },
              scales: {
                y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10, family: 'Helvetica' }, callback: (v: any) => v + '%' } },
                x: { grid: { display: false }, ticks: { font: { size: 10, family: 'Helvetica' } } },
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

  const stats = [
    { icon: 'fa-user-graduate', label: 'Total Students', value: teacherStats.totalStudents, change: '+12' },
    { icon: 'fa-book', label: 'Active Courses', value: teacherStats.activeCourses, change: '+2' },
    { icon: 'fa-file-pen', label: 'Tests Created', value: teacherStats.testsCreated, change: '+5' },
    { icon: 'fa-chart-line', label: 'Avg Score', value: `${teacherStats.avgScore}%`, change: '+8%' },
    { icon: 'fa-folder-open', label: 'Materials', value: teacherStats.materialsUploaded, change: '+7' },
    { icon: 'fa-robot', label: 'AI Tests', value: teacherStats.aiTestsGenerated, change: '+3' },
  ];

  const iconMap: Record<string, string> = { pdf: 'fa-file-pdf', video: 'fa-video', assignment: 'fa-file-pen', 'ai-gen': 'fa-robot' };

  const typeStyle = (type: string) => {
    const m: Record<string, { border: string; color: string }> = {
      pdf: { border: 'var(--accent)', color: 'var(--accent)' },
      video: { border: '#555', color: '#555' },
      assignment: { border: '#888', color: '#888' },
      'ai-gen': { border: '#333', color: '#333' },
    };
    return m[type] || m.pdf;
  };

  return (
    <>
      {/* Section Header */}
      <div className="section-header">
        <div>
          <h1>Teacher <span className="accent-num">Dashboard</span></h1>
          <p className="section-subtitle">Manage materials, AI tools, reports, and planning</p>
        </div>
        <div className="section-actions">
          <Link href="/teacher/ai-tools" className="btn btn-accent"><i className="fas fa-robot"></i> AI Tools</Link>
          <Link href="/teacher/reports" className="btn btn-primary"><i className="fas fa-chart-bar"></i> Reports</Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-change positive">{stat.change}</span>
            <div className="stat-icon"><i className={`fas ${stat.icon}`}></i></div>
          </div>
        ))}
      </div>

      {/* Materials + AI Tools */}
      <div className="dashboard-grid">
        {/* Study Materials */}
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-folder-open"></i> Recent Materials</h3>
            <Link href="/teacher/study-material" className="card-link">Manage</Link>
          </div>
          <div
            style={{ border: `1px solid ${dragOver ? 'var(--accent)' : '#e0e0e0'}`, margin: 16, padding: 24, textAlign: 'center', cursor: 'pointer', background: dragOver ? '#fef5f5' : 'white', transition: 'border-color 0.15s ease' }}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
          >
            <i className="fas fa-cloud-upload-alt" style={{ fontSize: 24, color: 'var(--accent)', marginBottom: 8 }}></i>
            <p className="body-13" style={{ fontWeight: 600 }}>Drag & drop files</p>
            <p className="label-11" style={{ color: 'var(--text-muted)', marginTop: 4 }}>PDF, Video, Docs up to 50MB</p>
          </div>
          {studyMaterials.slice(0, 4).map((mat, i) => (
            <div key={mat.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', borderBottom: i < 3 ? '1px solid #eee' : 'none' }}>
              <div style={{ width: 36, height: 36, border: `1px solid ${typeStyle(mat.type).border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: typeStyle(mat.type).color, flexShrink: 0 }}>
                <i className={`fas ${iconMap[mat.type]}`} style={{ fontSize: 14 }}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{mat.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{mat.desc}</div>
              </div>
              <button className="btn-icon"><i className="fas fa-ellipsis-v"></i></button>
            </div>
          ))}
        </div>

        {/* AI Tools + Upcoming Tests */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, border: '1px solid #e0e0e0', background: '#e0e0e0' }}>
          <div className="card" style={{ border: 'none' }}>
            <div className="card-header">
              <h3><i className="fas fa-robot"></i> AI Tools</h3>
              <Link href="/teacher/ai-tools" className="card-link">Explore</Link>
            </div>
            <div style={{ padding: 16 }}>
              {aiTools.slice(0, 2).map((tool, i) => (
                <div key={tool.id} style={{
                  padding: 16, marginBottom: i === 0 ? 12 : 0,
                  background: 'var(--bg-dark)', color: 'white',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                    <i className={`fas ${tool.icon}`} style={{ color: 'var(--accent)', marginRight: 8 }}></i>
                    {tool.name}
                  </div>
                  <p style={{ fontSize: 11, color: '#888', marginBottom: 10 }}>{tool.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {tool.features.slice(0, 3).map((feat, j) => (
                      <span key={j} className="label-11" style={{ color: 'var(--text-muted)', border: '1px solid #333', padding: '2px 8px', fontSize: 9 }}>
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ border: 'none' }}>
            <div className="card-header">
              <h3><i className="fas fa-file-pen"></i> Tests</h3>
              <Link href="/tests" className="card-link">All</Link>
            </div>
            {teacherTests.filter(t => t.status !== 'completed').slice(0, 3).map((test, i) => (
              <div key={test.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 20px', borderBottom: i < 2 ? '1px solid #eee' : 'none' }}>
                <div style={{ width: 36, height: 36, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className={`fas ${test.status === 'live' ? 'fa-play' : 'fa-clock'}`} style={{ color: test.status === 'live' ? 'var(--accent)' : '#888', fontSize: 12 }}></i>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {test.title}
                    {test.status === 'live' && <span className="label-11" style={{ color: 'var(--accent)', fontSize: 8 }}>Live</span>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{test.date} · {test.duration}</div>
                </div>
                <button className={`btn btn-sm ${test.status === 'live' ? 'btn-primary' : 'btn-secondary'}`} style={{ fontSize: 9 }}>
                  {test.status === 'live' ? 'Monitor' : 'Setup'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SWOT + Performance Charts */}
      <div className="dashboard-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3><i className="fas fa-bullseye"></i> SWOT — Batch A1</h3>
            <select className="edu-select" style={{ padding: '4px 28px 4px 10px', fontSize: 10 }}>
              <option>Batch A1</option>
              <option>Batch B1</option>
            </select>
          </div>
          <div style={{ padding: '12px 20px', height: 260 }}>
            <canvas ref={swotRef}></canvas>
          </div>
        </div>
        <div className="card chart-card">
          <div className="card-header">
            <h3><i className="fas fa-chart-line"></i> Performance</h3>
            <select className="edu-select" style={{ padding: '4px 28px 4px 10px', fontSize: 10 }}>
              <option>Class Avg</option>
              <option>Batch A1</option>
            </select>
          </div>
          <div style={{ padding: '12px 20px', height: 260 }}>
            <canvas ref={perfRef}></canvas>
          </div>
        </div>
      </div>

      {/* Milestone Planner + Quick Links */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-flag-checkered"></i> Milestone Planner</h3>
            <Link href="/teacher/planner" className="card-link">Full</Link>
          </div>
          <div className="milestone-tracker">
            {milestones.slice(0, 5).map((ms, i) => (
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

        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-link"></i> Quick Links</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: '#e0e0e0' }}>
            {[
              { icon: 'fa-folder-open', label: 'Study Material', href: '/teacher/study-material' },
              { icon: 'fa-robot', label: 'AI Generator', href: '/teacher/ai-tools' },
              { icon: 'fa-chart-bar', label: 'SWOT Reports', href: '/teacher/reports' },
              { icon: 'fa-calendar-alt', label: 'Planner', href: '/teacher/planner' },
              { icon: 'fa-users', label: 'Batches', href: '/courses' },
              { icon: 'fa-file-pen', label: 'Create Test', href: '/tests' },
            ].map((link, i) => (
              <Link key={i} href={link.href} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '16px',
                background: 'white', textDecoration: 'none', color: 'inherit',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#f8f8f8'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'white'; }}
              >
                <i className={`fas ${link.icon}`} style={{ color: 'var(--accent)', fontSize: 14, width: 16, textAlign: 'center' }}></i>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
