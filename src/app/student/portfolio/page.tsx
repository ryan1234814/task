'use client';

import { useState } from 'react';
import { certificates } from '@/data/mockData';

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('certificates');

  const achievements = [
    { icon: 'fa-trophy', title: 'Top 3 — Monthly', desc: 'Consistently in top 3 for 3 months', color: 'var(--warning)', bg: '#fef3c7' },
    { icon: 'fa-fire', title: '30-Day Streak', desc: 'Studied every day for 30 days', color: 'var(--danger)', bg: '#fef2f2' },
    { icon: 'fa-star', title: 'Physics Champion', desc: 'Highest score in Physics test', color: 'var(--accent)', bg: 'var(--accent-light)' },
    { icon: 'fa-brain', title: 'Quick Learner', desc: 'Completed AI-generated test with 95%', color: 'var(--success)', bg: '#ecfdf5' },
    { icon: 'fa-users', title: 'Team Player', desc: 'Led study group sessions', color: 'var(--secondary)', bg: '#e0f2fe' },
    { icon: 'fa-clock', title: 'Early Bird', desc: 'Completed 20 tests before deadline', color: 'var(--primary)', bg: 'var(--primary-bg)' },
  ];

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-award" style={{ color: 'var(--warning)', marginRight: 8 }}></i> My Portfolio</h1>
          <p className="section-subtitle">Showcase your achievements, certificates, and badges</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-outline"><i className="fas fa-share"></i> Share Portfolio</button>
          <button className="btn btn-primary"><i className="fas fa-download"></i> Download All</button>
        </div>
      </div>

      {/* Profile Overview */}
      <div className="card-premium animate-fadeIn" style={{
        marginBottom: 24, padding: 24,
        background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: 'white',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{
            width: 80, height: 80, borderRadius: 'var(--radius-xl)',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.6rem', fontWeight: 700, boxShadow: '0 8px 24px rgba(79,70,229,0.3)',
          }}>AR</div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 4 }}>Ananya Reddy</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: 8 }}>NEET UG 2026 · Batch B2</p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              <div><span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Tests: </span><strong style={{ fontSize: '0.9rem' }}>24</strong></div>
              <div><span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Avg Score: </span><strong style={{ fontSize: '0.9rem' }}>82%</strong></div>
              <div><span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Rank: </span><strong style={{ fontSize: '0.9rem' }}>#3</strong></div>
              <div><span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Streak: </span><strong style={{ fontSize: '0.9rem' }}>12 days</strong></div>
            </div>
          </div>
          <div style={{
            padding: '10px 20px', background: 'rgba(255,255,255,0.08)',
            borderRadius: 'var(--radius-md)', textAlign: 'center',
          }}>
            <div style={{ fontSize: '0.7rem', opacity: 0.6, marginBottom: 4 }}>Overall Score</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fbbf24' }}>82%</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 24 }}>
        {[
          { key: 'certificates', label: 'Certificates', icon: 'fa-award' },
          { key: 'achievements', label: 'Achievements', icon: 'fa-star' },
          { key: 'badges', label: 'Badges', icon: 'fa-certificate' },
        ].map(tab => (
          <button
            key={tab.key}
            className={`tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            <i className={`fas ${tab.icon}`} style={{ marginRight: 6 }}></i>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Certificates */}
      {activeTab === 'certificates' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {certificates.map((cert, i) => (
            <div key={cert.id} className="certificate-card animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className={`certificate-banner ${cert.type}`}>
                <i className={`fas ${cert.type === 'achievement' ? 'fa-trophy' : cert.type === 'completion' ? 'fa-check-circle' : 'fa-crown'}`}></i>
              </div>
              <div className="certificate-body">
                <h4>{cert.title}</h4>
                <p>{cert.description}</p>
              </div>
              <div className="certificate-footer">
                <span><i className="fas fa-calendar"></i> {cert.issueDate}</span>
                <button className="btn-icon" title="Download">
                  <i className="fas fa-download"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Achievements */}
      {activeTab === 'achievements' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {achievements.map((ach, i) => (
            <div key={i} className="card-premium animate-fadeInUp" style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 16, animationDelay: `${i * 0.06}s` }}>
              <div style={{
                width: 50, height: 50, borderRadius: 'var(--radius-md)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.3rem', background: ach.bg, color: ach.color,
              }}>
                <i className={`fas ${ach.icon}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--dark)', marginBottom: 2 }}>{ach.title}</h4>
                <p style={{ fontSize: '0.76rem', color: 'var(--gray-500)' }}>{ach.desc}</p>
              </div>
              <i className="fas fa-check-circle" style={{ color: 'var(--success)', fontSize: '1.1rem' }}></i>
            </div>
          ))}
        </div>
      )}

      {/* Badges */}
      {activeTab === 'badges' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
            {[
              { emoji: '🥇', label: 'Gold Scholar', desc: 'Top 3 overall' },
              { emoji: '🔥', label: 'Streak Master', desc: '30-day streak' },
              { emoji: '🧠', label: 'Quiz Whiz', desc: '95% on AI test' },
              { emoji: '📚', label: 'Bookworm', desc: '50+ resources' },
              { emoji: '⚡', label: 'Speed Demon', desc: 'Fastest test taker' },
              { emoji: '🎯', label: 'Accuracy King', desc: '90% accuracy' },
              { emoji: '💪', label: 'Consistency', desc: 'Daily study goal' },
              { emoji: '🌟', label: 'Star Student', desc: 'Most improved' },
            ].map((badge, i) => (
              <div key={i} className="card-premium animate-fadeInUp" style={{
                padding: 20, textAlign: 'center', animationDelay: `${i * 0.04}s`,
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{badge.emoji}</div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--dark)', marginBottom: 2 }}>{badge.label}</h4>
                <p style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>{badge.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: 12 }}>Unlock more badges by completing challenges</p>
            <button className="btn btn-accent btn-lg"><i className="fas fa-rocket"></i> View All Challenges</button>
          </div>
        </div>
      )}
    </div>
  );
}
