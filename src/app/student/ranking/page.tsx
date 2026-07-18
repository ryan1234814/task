'use client';

import { rankingData } from '@/data/mockData';

export default function RankingPage() {
  const topThree = rankingData.slice(0, 3);
  const rest = rankingData.slice(3);

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-trophy" style={{ color: 'var(--warning)', marginRight: 8 }}></i> Ranking</h1>
          <p className="section-subtitle">Leaderboard and performance comparison across batches</p>
        </div>
        <div className="section-actions">
          <select className="chart-select">
            <option>This Month</option>
            <option>This Quarter</option>
            <option>All Time</option>
          </select>
          <button className="btn btn-outline"><i className="fas fa-share"></i> Share</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { value: '#3', label: 'Your Rank', icon: 'fa-trophy', color: 'var(--warning)', bg: '#fef3c7' },
          { value: '284', label: 'Total Students', icon: 'fa-users', color: 'var(--primary)', bg: 'var(--primary-bg)' },
          { value: '82%', label: 'Your Percentile', icon: 'fa-chart-line', color: 'var(--success)', bg: '#ecfdf5' },
          { value: '+2', label: 'Rank Improvement', icon: 'fa-arrow-up', color: 'var(--accent)', bg: 'var(--accent-light)' },
        ].map((stat, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 18, animationDelay: `${i * 0.08}s` }}>
            <div style={{ width: 46, height: 46, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', background: stat.bg, color: stat.color }}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--dark)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--gray-500)' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Podium */}
      <div className="card-premium animate-fadeInUp" style={{ marginBottom: 24, overflow: 'hidden' }}>
        <div style={{
          background: 'linear-gradient(135deg, #fef3c7, #fde68a, #fef3c7)',
          padding: '24px 20px 0', textAlign: 'center',
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#92400e', marginBottom: 4 }}>🏆 Top Performers</h3>
          <p style={{ fontSize: '0.82rem', color: '#b45309' }}>Leading the pack this month</p>
        </div>
        <div className="podium" style={{ paddingTop: 16 }}>
          {[
            { rank: 2, name: 'Priya Patel', initials: 'PP', score: 96.2, barClass: 'bar-silver', avatarClass: 'silver', medal: '2nd' },
            { rank: 1, name: 'Rahul Sharma', initials: 'RS', score: 98.5, barClass: 'bar-gold', avatarClass: 'gold', medal: '1st' },
            { rank: 3, name: 'Kavya Nair', initials: 'KN', score: 94.8, barClass: 'bar-bronze', avatarClass: 'bronze', medal: '3rd' },
          ].map((entry) => (
            <div key={entry.rank} className="podium-item">
              <div className={`podium-avatar ${entry.avatarClass}`}>{entry.initials}</div>
              <div className="podium-name">{entry.name}</div>
              <div className="podium-score">{entry.score}%</div>
              <div className={`podium-bar ${entry.barClass}`}>{entry.rank}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="card animate-fadeInUp">
        <div className="card-header">
          <h3><i className="fas fa-list-ol"></i> Full Leaderboard</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Your rank: <strong style={{ color: 'var(--primary)' }}>#3</strong></span>
          </div>
        </div>
        <div className="rank-list">
          {rankingData.map((entry, i) => (
            <div key={entry.rank} className={`rank-item ${entry.rank <= 3 ? `rank-${entry.rank}` : ''}`}>
              <div className="rank-number">#{entry.rank}</div>
              <div className="rank-avatar" style={{
                background: entry.rank <= 3
                  ? ['#f59e0b', '#94a3b8', '#cd7f32'][entry.rank - 1]
                  : 'linear-gradient(135deg, var(--primary-light), var(--accent))',
              }}>{entry.initials}</div>
              <div className="rank-info">
                <span className="rank-name">{entry.name}</span>
                <span className="rank-subject">{entry.subject}</span>
              </div>
              <div className="rank-score">{entry.score}%</div>
              <span className={`rank-change ${entry.change}`}>
                <i className={`fas fa-arrow-${entry.change}`}></i>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Distribution */}
      <div className="card animate-fadeInUp" style={{ marginTop: 20 }}>
        <div className="card-header">
          <h3><i className="fas fa-chart-bar"></i> Score Distribution</h3>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
            {[
              { range: '0-20', count: 2, color: '#fca5a5' },
              { range: '21-40', count: 5, color: '#fdba74' },
              { range: '41-60', count: 12, color: '#fcd34d' },
              { range: '61-80', count: 28, color: '#86efac' },
              { range: '81-90', count: 35, color: '#6ee7b7' },
              { range: '91-100', count: 18, color: '#4f46e5' },
            ].map((item, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--gray-500)' }}>{item.count}</span>
                <div style={{
                  width: '100%', height: `${(item.count / 35) * 100}px`,
                  background: `linear-gradient(180deg, ${item.color}, ${item.color}dd)`,
                  borderRadius: '6px 6px 0 0', transition: 'var(--transition)',
                }}></div>
                <span style={{ fontSize: '0.6rem', color: 'var(--gray-400)', fontWeight: 500 }}>{item.range}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, padding: '14px 18px', background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Your score: </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>82%</span>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Top score: </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--warning)' }}>98.5%</span>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>Average: </span>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--success)' }}>74%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
