'use client';

import { useEffect, useRef } from 'react';

export default function AttendancePage() {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInst = useRef<any>(null);

  useEffect(() => {
    const loadChart = async () => {
      const { Chart } = await import('chart.js');
      if (chartInst.current) chartInst.current.destroy();

      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        if (ctx) {
          chartInst.current = new Chart(ctx, {
            type: 'line',
            data: {
              labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
              datasets: [
                { label: 'Batch A1', data: [92, 88, 95, 90, 93, 89], borderColor: '#eb2323', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3, pointRadius: 3, pointBackgroundColor: '#eb2323', pointBorderColor: 'white', pointBorderWidth: 1 },
                { label: 'Batch B1', data: [85, 82, 90, 87, 91, 86], borderColor: '#555555', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3, pointRadius: 3, pointBackgroundColor: '#555555', pointBorderColor: 'white', pointBorderWidth: 1 },
                { label: 'Overall', data: [88, 85, 92, 88, 91, 87], borderColor: '#333333', backgroundColor: 'transparent', borderWidth: 1.5, tension: 0.3, pointRadius: 2, borderDash: [4, 4] },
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
        }
      }
    };
    loadChart();
    return () => { if (chartInst.current) chartInst.current.destroy(); };
  }, []);

  const batches = [
    { name: 'Batch A1', tag: 'JEE', percent: 96, students: [
      { name: 'Rahul S.', status: 'present' }, { name: 'Ankit P.', status: 'present' },
      { name: 'Priya V.', status: 'absent' }, { name: 'Vikram J.', status: 'present' },
      { name: 'Neha G.', status: 'present' }, { name: 'Rohan K.', status: 'leave' },
    ]},
    { name: 'Batch B1', tag: 'NEET', percent: 92, students: [
      { name: 'Priya P.', status: 'present' }, { name: 'Simran K.', status: 'present' },
      { name: 'Arjun M.', status: 'present' }, { name: 'Divya S.', status: 'absent' },
      { name: 'Karan J.', status: 'present' }, { name: 'Meera R.', status: 'absent' },
    ]},
    { name: 'Batch C2', tag: 'FOUNDATION', percent: 78, students: [
      { name: 'Arjun K.', status: 'present' }, { name: 'Riya T.', status: 'absent' },
      { name: 'Mohit S.', status: 'present' }, { name: 'Ananya R.', status: 'absent' },
      { name: 'Deepak P.', status: 'present' }, { name: 'Kavya N.', status: 'present' },
    ]},
    { name: 'Batch D1', tag: 'CBSE', percent: 68, students: [
      { name: 'Sneha M.', status: 'present' }, { name: 'Rohit G.', status: 'absent' },
      { name: 'Pooja S.', status: 'absent' }, { name: 'Aman D.', status: 'present' },
      { name: 'Nisha K.', status: 'present' }, { name: 'Varun P.', status: 'leave' },
    ]},
  ];

  const statusColor = (s: string) => s === 'present' ? 'var(--accent)' : s === 'absent' ? '#888' : '#ccc';
  const statusIcon = (s: string) => s === 'present' ? 'fa-check' : s === 'absent' ? 'fa-times' : 'fa-minus';

  return (
    <div>
      {/* Section Header */}
      <div className="section-header">
        <div>
          <h1>Attendance <span className="accent-num">Control</span></h1>
          <p className="section-subtitle">Monitor daily attendance across all batches</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-secondary"><i className="fas fa-download"></i> Export</button>
          <button className="btn btn-primary"><i className="fas fa-calendar-check"></i> Mark Today</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', border: '1px solid #e0e0e0', marginBottom: 40 }}>
        {[
          { value: '87%', label: 'Today Overall', color: 'var(--accent)' },
          { value: '91%', label: 'This Week', color: 'var(--accent)' },
          { value: '89%', label: 'This Month', color: '#555' },
          { value: '-2%', label: 'vs Last Month', color: '#888' },
        ].map((item, i) => (
          <div key={i} style={{ padding: '20px', background: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1, color: item.color }}>{item.value}</div>
            <div className="label-11" style={{ color: 'var(--text-muted)', marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Batch Attendance Grid */}
      <div className="card" style={{ marginBottom: 40 }}>
        <div className="card-header">
          <h3><i className="fas fa-users"></i> Batch-wise Attendance</h3>
          <select className="edu-select" style={{ padding: '6px 28px 6px 10px', fontSize: 10 }}>
            <option>Today</option>
            <option>Yesterday</option>
            <option>This Week</option>
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1px', background: '#e0e0e0' }}>
          {batches.map((batch, i) => (
            <div key={i} style={{ background: 'white', padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.2 }}>{batch.name}</h4>
                  <span className="label-11" style={{ color: 'var(--accent)' }}>{batch.tag}</span>
                </div>
                <span style={{ fontSize: 28, fontWeight: 700, color: batch.percent >= 90 ? 'var(--accent)' : '#555' }}>
                  {batch.percent}%
                </span>
              </div>
              <div style={{ height: 2, background: '#eee', marginBottom: 12 }}>
                <div style={{ height: '100%', width: `${batch.percent}%`, background: batch.percent >= 90 ? 'var(--accent)' : '#555' }}></div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {batch.students.map((s, j) => (
                  <div key={j} style={{
                    display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '4px 0',
                    color: s.status === 'present' ? 'var(--text-on-light)' : '#888',
                  }}>
                    <i className={`fas ${statusIcon(s.status)}`} style={{ color: statusColor(s.status), width: 12, fontSize: 10 }}></i>
                    {s.name}{s.status === 'leave' ? ' (Leave)' : ''}
                  </div>
                ))}
              </div>
              <button className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: 12 }}>
                Mark All Present
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trend Chart */}
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-chart-line"></i> Weekly Attendance Trend</h3>
          <select className="edu-select" style={{ padding: '6px 28px 6px 10px', fontSize: 10 }}>
            <option>All Batches</option>
            <option>Batch A1</option>
          </select>
        </div>
        <div className="chart-container">
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    </div>
  );
}
