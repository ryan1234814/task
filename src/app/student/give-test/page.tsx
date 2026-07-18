'use client';

import { useState } from 'react';
import { teacherTests } from '@/data/mockData';

export default function GiveTestPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? teacherTests : teacherTests.filter(t => t.status === filter);

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-file-pen" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Give Test</h1>
          <p className="section-subtitle">Attempt available tests and track your progress</p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { value: '24', label: 'Tests Attempted', icon: 'fa-file-pen', color: 'var(--primary)', bg: 'var(--primary-bg)' },
          { value: '82%', label: 'Avg Score', icon: 'fa-chart-line', color: 'var(--success)', bg: '#ecfdf5' },
          { value: '5', label: 'Pending Tests', icon: 'fa-clock', color: 'var(--warning)', bg: '#fef3c7' },
          { value: '#3', label: 'Current Rank', icon: 'fa-trophy', color: 'var(--accent)', bg: 'var(--accent-light)' },
        ].map((stat, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16, animationDelay: `${i * 0.08}s` }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', background: stat.bg, color: stat.color }}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--dark)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="tabs">
        {[
          { key: 'all', label: 'All Tests' },
          { key: 'live', label: 'Live Now' },
          { key: 'upcoming', label: 'Upcoming' },
          { key: 'completed', label: 'Completed' },
        ].map(tab => (
          <button
            key={tab.key}
            className={`tab ${filter === tab.key ? 'active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
            {tab.key === 'live' && <span style={{ marginLeft: 6, width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }}></span>}
          </button>
        ))}
      </div>

      {/* Test Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map((test, i) => (
          <div key={test.id} className="card-premium animate-fadeInUp" style={{ padding: 20, animationDelay: `${i * 0.06}s` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
              <div style={{ display: 'flex', gap: 16, flex: 1 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem',
                  background: test.status === 'live' ? '#ecfdf5' : test.status === 'completed' ? '#f1f5f9' : '#e0f2fe',
                  color: test.status === 'live' ? 'var(--success)' : test.status === 'completed' ? 'var(--gray-400)' : 'var(--secondary)',
                  flexShrink: 0,
                }}>
                  <i className={`fas ${test.status === 'live' ? 'fa-play-circle' : test.status === 'completed' ? 'fa-check-circle' : 'fa-clock'}`}></i>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--dark)' }}>{test.title}</h3>
                    {test.status === 'live' && <span style={{ fontSize: '0.6rem', fontWeight: 600, padding: '2px 10px', borderRadius: 10, background: '#ecfdf5', color: 'var(--success)', animation: 'pulse 2s infinite' }}>LIVE</span>}
                    {test.status === 'completed' && test.avgScore && <span style={{ fontSize: '0.65rem', fontWeight: 600, padding: '2px 10px', borderRadius: 10, background: '#f1f5f9', color: 'var(--gray-500)' }}>{test.avgScore}</span>}
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)', marginBottom: 10 }}>{test.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <i className="fas fa-clock" style={{ color: 'var(--gray-400)' }}></i> {test.duration}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <i className="fas fa-question-circle" style={{ color: 'var(--gray-400)' }}></i> {test.questions} Questions
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <i className="fas fa-calendar" style={{ color: 'var(--gray-400)' }}></i> {test.date}
                    </span>
                    {test.attendees && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <i className="fas fa-users" style={{ color: 'var(--gray-400)' }}></i> {test.attendees} Attempted
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                {test.status === 'live' && (
                  <button className="btn btn-success"><i className="fas fa-play"></i> Start Now</button>
                )}
                {test.status === 'upcoming' && (
                  <button className="btn btn-primary"><i className="fas fa-bell"></i> Remind Me</button>
                )}
                {test.status === 'completed' && (
                  <button className="btn btn-outline"><i className="fas fa-eye"></i> Review</button>
                )}
                {test.status === 'draft' && (
                  <button className="btn btn-outline" disabled style={{ opacity: 0.5 }}>Not Available</button>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>
            <i className="fas fa-inbox" style={{ fontSize: '2rem', marginBottom: 12 }}></i>
            <p>No tests found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
