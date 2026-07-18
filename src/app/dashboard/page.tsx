'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  activities, enrollmentMonths, enrollmentData,
  batchDistribution, students
} from '@/data/mockData';

export default function DashboardPage() {
  const enrollmentRef = useRef<HTMLCanvasElement>(null);
  const batchRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<any[]>([]);

  useEffect(() => {
    const loadCharts = async () => {
      const { Chart } = await import('chart.js');
      chartInstances.current.forEach(c => c.destroy());
      chartInstances.current = [];

      // Enrollment Trend
      if (enrollmentRef.current) {
        const ctx = enrollmentRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: enrollmentMonths,
              datasets: [{
                label: 'Students',
                data: enrollmentData,
                borderColor: '#2E7DD7',
                backgroundColor: 'transparent',
                borderWidth: 2,
                fill: false,
                tension: 0.3,
                pointBackgroundColor: '#2E7DD7',
                pointBorderColor: 'white',
                pointBorderWidth: 1,
                pointRadius: 3,
                pointHoverRadius: 5,
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10, family: 'Inter' } } },
                x: { grid: { display: false }, ticks: { font: { size: 10, family: 'Inter' } } },
              },
              animation: { duration: 800, easing: 'easeOutQuart' },
            }
          });
          chartInstances.current.push(chart);
        }
      }

      // Batch Distribution
      if (batchRef.current) {
        const ctx = batchRef.current.getContext('2d');
        if (ctx) {
          const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
              labels: batchDistribution.labels,
              datasets: [{
                data: batchDistribution.data,
                backgroundColor: ['#2E7DD7', '#5AA8F5', '#FF9933', '#138808', '#1E5DA8', '#FFB347', '#666'],
                borderWidth: 1,
                borderColor: 'white',
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: { padding: 14, usePointStyle: true, font: { size: 10, family: 'Inter' }, boxWidth: 8 }
                }
              },
              cutout: '65%',
              animation: { animateRotate: true, duration: 1000 },
            }
          });
          chartInstances.current.push(chart);
        }
      }
    };

    loadCharts();
    return () => { chartInstances.current.forEach(c => c.destroy()); };
  }, []);

  return (
    <>
      {/* ===== HERO SLAB ===== */}
      <div className="slab-primary" style={{ padding: '40px 0 60px', margin: '-40px -24px 40px', width: 'calc(100% + 48px)' }}>
        <div className="slab-inner" style={{ padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
            <div>
              <div className="label-13" style={{ color: 'rgba(255,153,51,0.8)', marginBottom: 12 }}>Dashboard Overview</div>
              <h1 className="display-56" style={{ color: '#1a2a4a', fontWeight: 500 }}>
                Admin<br />
                <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #2E7DD7, #FF9933)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Console</span>
              </h1>
              <div className="accent-rule" style={{ marginTop: 16, background: 'linear-gradient(90deg, #2E7DD7, #FF9933)' }}></div>
              <p className="body-13" style={{ color: '#5A7A9A', marginTop: 16, maxWidth: 420 }}>
                Real-time overview of your institution — enrollment, attendance, and performance metrics.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <button className="btn btn-ghost-primary"><i className="fas fa-download"></i> Export</button>
              <button className="btn btn-blue"><i className="fas fa-plus"></i> Quick Add</button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== STATS GRID ===== */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{students.length + 1276}</span>
          <span className="stat-change positive">+12%</span>
          <div className="stat-icon"><i className="fas fa-user-graduate"></i></div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active Courses</span>
          <span className="stat-value">24</span>
          <span className="stat-change positive">+3 new</span>
          <div className="stat-icon"><i className="fas fa-book"></i></div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Active Batches</span>
          <span className="stat-value">48</span>
          <span className="stat-change positive">+5 this month</span>
          <div className="stat-icon"><i className="fas fa-users"></i></div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Fee Collection</span>
          <span className="stat-value">₹8.2L</span>
          <span className="stat-change positive">92%</span>
          <div className="stat-icon"><i className="fas fa-rupee-sign"></i></div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Today's Attendance</span>
          <span className="stat-value">87%</span>
          <span className="stat-change negative">-2%</span>
          <div className="stat-icon"><i className="fas fa-calendar-check"></i></div>
        </div>
        <div className="stat-card">
          <span className="stat-label">Tests Scheduled</span>
          <span className="stat-value">12</span>
          <span className="stat-change positive">4 this week</span>
          <div className="stat-icon"><i className="fas fa-flask"></i></div>
        </div>
      </div>

      {/* ===== CHARTS ===== */}
      <div className="dashboard-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3><i className="fas fa-chart-line"></i> Enrollment Trends</h3>
            <select className="edu-select" style={{ padding: '6px 28px 6px 10px', fontSize: 10 }}>
              <option>This Year</option>
              <option>This Quarter</option>
            </select>
          </div>
          <div className="chart-container">
            <canvas ref={enrollmentRef}></canvas>
          </div>
        </div>
        <div className="card chart-card">
          <div className="card-header">
            <h3><i className="fas fa-chart-pie"></i> Batch Distribution</h3>
            <select className="edu-select" style={{ padding: '6px 28px 6px 10px', fontSize: 10 }}>
              <option>By Course</option>
              <option>By Faculty</option>
            </select>
          </div>
          <div className="chart-container">
            <canvas ref={batchRef}></canvas>
          </div>
        </div>
      </div>

      {/* ===== ACTIVITY & SCHEDULE ===== */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-clock"></i> Recent Activity</h3>
            <Link href="#" className="card-link">View All</Link>
          </div>
          <div className="activity-feed">
            {activities.slice(0, 5).map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p dangerouslySetInnerHTML={{ __html: activity.text }}></p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3><i className="fas fa-calendar-alt"></i> Today's Schedule</h3>
            <span className="label-11" style={{ color: '#5A7A9A' }}>3 sessions</span>
          </div>
          <div style={{ padding: '8px 0' }}>
            {[
              { time: '09:00', title: 'Physics — Batch A1', meta: 'Dr. Verma · Room 201' },
              { time: '11:00', title: 'Chemistry Test — B2', meta: 'Mrs. Sharma · Lab 1' },
              { time: '14:00', title: 'Maths Doubt Session', meta: 'Prof. Gupta · Room 105' },
            ].map((evt, i) => (
              <div key={i} className="activity-item" style={{ borderLeft: '2px solid #2E7DD7', margin: '0 0 0 20px', borderBottom: '1px solid #eee', padding: '12px 20px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#2E7DD7', minWidth: 50 }}>{evt.time}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{evt.title}</div>
                  <div style={{ fontSize: '11px', color: '#5A7A9A' }}>{evt.meta}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 20px', borderTop: '1px solid #e0e0e0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { icon: 'fa-user-plus', label: 'Add Student' },
                { icon: 'fa-plus-circle', label: 'New Batch' },
                { icon: 'fa-calendar-plus', label: 'Attendance' },
              ].map((action, i) => (
                <button key={i} className="btn btn-sm btn-secondary" style={{ justifyContent: 'center', padding: '8px 12px', fontSize: 9 }}>
                  <i className={`fas ${action.icon}`}></i>
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
