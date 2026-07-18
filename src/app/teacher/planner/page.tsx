'use client';

import { useState } from 'react';
import { milestones, students } from '@/data/mockData';

export default function TeacherPlannerPage() {
  const [selectedBatch, setSelectedBatch] = useState('A1');

  const weeks = [
    { week: 'Week 1', date: 'Apr 7 - 13', status: 'Completed', tasks: 14, color: 'var(--success)' },
    { week: 'Week 2', date: 'Apr 14 - 20', status: 'In Progress', tasks: 8, color: 'var(--primary)' },
    { week: 'Week 3', date: 'Apr 21 - 27', status: 'Upcoming', tasks: 0, color: 'var(--gray-400)' },
    { week: 'Week 4', date: 'Apr 28 - May 4', status: 'Upcoming', tasks: 0, color: 'var(--gray-400)' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-calendar-alt" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Student Planner</h1>
          <p className="section-subtitle">Plan and track weekly milestones across batches</p>
        </div>
        <div className="section-actions">
          <select className="chart-select" value={selectedBatch} onChange={e => setSelectedBatch(e.target.value)}>
            <option value="A1">Batch A1 (JEE)</option>
            <option value="A2">Batch A2 (JEE)</option>
            <option value="B1">Batch B1 (NEET)</option>
            <option value="B2">Batch B2 (NEET)</option>
          </select>
          <button className="btn btn-primary"><i className="fas fa-plus"></i> Create Planner</button>
        </div>
      </div>

      {/* Week Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14, marginBottom: 24 }}>
        {weeks.map((week, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ padding: 18, animationDelay: `${i * 0.06}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{week.week}</h4>
              <span style={{
                padding: '2px 10px', borderRadius: 12, fontSize: '0.7rem', fontWeight: 600,
                background: week.status === 'Completed' ? '#ecfdf5' : week.status === 'In Progress' ? '#e0f2fe' : '#f1f5f9',
                color: week.color,
              }}>{week.status}</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: 10 }}>{week.date}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '1.3rem', fontWeight: 700, color: week.color }}>{week.tasks}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>tasks planned</span>
            </div>
            {week.tasks > 0 && (
              <div className="progress-bar" style={{ marginTop: 10 }}>
                <div className="progress-fill" style={{
                  width: `${Math.min(100, (week.tasks / 14) * 100)}%`,
                  background: `linear-gradient(90deg, ${week.color}, ${week.color}88)`,
                }}></div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Daily Milestones */}
        <div className="card animate-fadeInUp stagger-1">
          <div className="card-header">
            <h3><i className="fas fa-flag-checkered"></i> Daily Milestones — This Week</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-icon"><i className="fas fa-chevron-left"></i></button>
              <button className="btn-icon"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
          <div className="milestone-tracker">
            {milestones.map((ms, i) => (
              <div key={ms.day} className="milestone-item" style={{
                borderLeft: ms.day === 4 ? '3px solid var(--primary)' : '3px solid transparent',
                background: ms.day === 4 ? 'rgba(79,70,229,0.03)' : 'transparent',
              }}>
                <div className={`milestone-dot ${ms.completed ? 'completed' : ms.day === 4 ? 'current' : 'pending'}`}>
                  {ms.completed ? <i className="fas fa-check" style={{ fontSize: '0.65rem' }}></i> : ms.day}
                </div>
                <div className="milestone-info">
                  <h4>{ms.title}</h4>
                  <div className="milestone-progress-text">{ms.tasks}/{ms.totalTasks} tasks completed</div>
                </div>
                <div className="milestone-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: `${(ms.tasks / ms.totalTasks) * 100}%`,
                      background: ms.completed ? 'var(--success)' : ms.day === 4 ? 'var(--primary)' : 'var(--gray-300)',
                    }}></div>
                  </div>
                </div>
                <button className="btn-icon" style={{ marginLeft: 8 }}>
                  <i className="fas fa-ellipsis-v"></i>
                </button>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 22px', borderTop: '1px solid var(--gray-100)' }}>
            <button className="btn btn-primary btn-sm"><i className="fas fa-plus"></i> Add Milestone</button>
          </div>
        </div>

        {/* Student Progress Overview */}
        <div className="card animate-fadeInUp stagger-2">
          <div className="card-header">
            <h3><i className="fas fa-user-graduate"></i> Student Progress — Batch {selectedBatch}</h3>
            <a href="/students" className="card-link">View All</a>
          </div>
          <div style={{ padding: '8px 0' }}>
            {students.filter(s => s.batch === selectedBatch).slice(0, 5).map((student, i) => {
              const progress = Math.min(100, student.attendance + Math.floor(Math.random() * 10));
              return (
                <div key={student.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px',
                  borderBottom: i < 4 ? '1px solid var(--gray-100)' : 'none',
                  transition: 'var(--transition)',
                }}>
                  <div style={{ width: 34, height: 34, borderRadius: 'var(--radius-full)', background: 'linear-gradient(135deg, var(--primary-light), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'white', flexShrink: 0 }}>
                    {student.initials}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--dark)' }}>{student.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>Attendance: {student.attendance}%</div>
                  </div>
                  <div className="milestone-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{
                        width: `${progress}%`,
                        background: progress >= 80 ? 'var(--success)' : progress >= 60 ? 'var(--warning)' : 'var(--danger)',
                      }}></div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: progress >= 80 ? 'var(--success)' : progress >= 60 ? 'var(--warning)' : 'var(--danger)', minWidth: 40, textAlign: 'right' }}>{progress}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="card animate-fadeInUp" style={{ marginTop: 4 }}>
        <div className="card-header">
          <h3><i className="fas fa-clock"></i> Weekly Schedule — Batch {selectedBatch}</h3>
          <button className="btn btn-primary btn-sm"><i className="fas fa-edit"></i> Edit Schedule</button>
        </div>
        <div style={{ padding: '18px 22px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
              <div key={day} style={{
                borderRadius: 'var(--radius-sm)', overflow: 'hidden',
                border: '1px solid var(--gray-200)', background: day === 'Sun' ? 'var(--gray-50)' : 'white',
              }}>
                <div style={{ padding: '8px 10px', textAlign: 'center', borderBottom: '1px solid var(--gray-100)', background: day === 'Sun' ? 'var(--gray-100)' : 'white' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--gray-500)' }}>{day}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)', marginTop: 2 }}>{14 + i} Apr</div>
                </div>
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: 4, minHeight: 80 }}>
                  {i < 6 && (
                    <>
                      <div style={{ fontSize: '0.65rem', padding: '4px 6px', borderRadius: 4, background: '#eef2ff', color: 'var(--primary)', fontWeight: 500 }}>
                        9AM: Physics
                      </div>
                      {i < 4 && (
                        <div style={{ fontSize: '0.65rem', padding: '4px 6px', borderRadius: 4, background: '#fef3c7', color: '#d97706', fontWeight: 500 }}>
                          11AM: Chemistry
                        </div>
                      )}
                      {i < 3 && (
                        <div style={{ fontSize: '0.65rem', padding: '4px 6px', borderRadius: 4, background: '#ecfdf5', color: 'var(--success)', fontWeight: 500 }}>
                          2PM: Maths
                        </div>
                      )}
                    </>
                  )}
                  {day === 'Sun' && (
                    <div style={{ fontSize: '0.6rem', color: 'var(--gray-400)', textAlign: 'center', padding: '12px 0' }}>Holiday</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
