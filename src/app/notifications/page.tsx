'use client';

import { notifications } from '@/data/mockData';

export default function NotificationsPage() {
  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1>Communications &amp; Notifications</h1>
          <p className="section-subtitle">Send announcements, reminders, and broadcast messages</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-bullhorn"></i> Send Announcement</button>
          <button className="btn btn-success"><i className="fab fa-whatsapp"></i> WhatsApp Broadcast</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
        {[
          { icon: 'fa-paper-plane', value: '1,247', label: 'Messages Sent Today', bg: 'var(--primary-bg)', color: 'var(--primary)' },
          { icon: 'fa-check-double', value: '94%', label: 'Delivery Rate', bg: '#ecfdf5', color: 'var(--success)' },
          { icon: 'fab fa-whatsapp', value: '856', label: 'WhatsApp Sent', bg: '#fef3c7', color: 'var(--warning)' },
          { icon: 'fa-clock', value: '3', label: 'Scheduled', bg: '#f3e8ff', color: 'var(--accent)' },
        ].map((stat, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, animationDelay: `${i * 0.08}s` }}>
            <i className={`fas ${stat.icon}`} style={{
              fontSize: '1.5rem', width: 48, height: 48, borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: stat.bg, color: stat.color, flexShrink: 0,
            }}></i>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--dark)' }}>{stat.value}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Compose */}
      <div className="card animate-fadeInUp">
        <div className="card-header">
          <h3><i className="fas fa-edit"></i> Quick Compose</h3>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', marginBottom: 8 }}>Send To</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['All Students', 'Batch A1', 'Parents'].map((chip, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px',
                  background: 'var(--primary-bg)', color: 'var(--primary)', borderRadius: 20,
                  fontSize: '0.8rem', fontWeight: 500,
                }}>
                  {chip} <i className="fas fa-times" style={{ fontSize: '0.7rem', cursor: 'pointer', opacity: 0.7 }}></i>
                </span>
              ))}
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px',
                background: 'var(--gray-100)', color: 'var(--gray-500)', borderRadius: 20,
                fontSize: '0.8rem', cursor: 'pointer',
              }}><i className="fas fa-plus"></i> Add</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
            {['Announcement', 'Urgent', 'WhatsApp', 'Email'].map((type, i) => (
              <button key={i} className={`${i === 0 ? 'btn-primary' : 'btn-outline'} btn btn-sm`}>
                <i className={`fas ${i === 0 ? 'fa-bullhorn' : i === 1 ? 'fa-exclamation-triangle' : i === 2 ? 'fab fa-whatsapp' : 'fa-envelope'}`}></i>
                {type}
              </button>
            ))}
          </div>

          <input type="text" placeholder="Subject / Title" style={{
            width: '100%', padding: '12px 14px', border: '1px solid var(--gray-200)',
            borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem', marginBottom: 14,
          }} />
          <textarea placeholder="Write your message here..." rows={4} style={{
            width: '100%', padding: '12px 14px', border: '1px solid var(--gray-200)',
            borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem',
            resize: 'vertical', marginBottom: 14,
          }}></textarea>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {['fa-paperclip', 'fa-image', 'fa-file'].map((icon, i) => (
                <button key={i} className="btn-icon"><i className={`fas ${icon}`}></i></button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-outline">Schedule</button>
              <button className="btn btn-primary"><i className="fas fa-paper-plane"></i> Send Now</button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Notifications */}
      <div className="card animate-fadeInUp" style={{ marginTop: 20 }}>
        <div className="card-header">
          <h3><i className="fas fa-history"></i> Recent Communications</h3>
          <a href="#" className="card-link">View All</a>
        </div>
        <div style={{ padding: '4px 0' }}>
          {notifications.map((notif, i) => (
            <div key={notif.id} className="animate-fadeIn" style={{
              display: 'flex', alignItems: 'flex-start', gap: 14, padding: '16px 22px',
              borderBottom: i < notifications.length - 1 ? '1px solid var(--gray-100)' : 'none',
              transition: 'var(--transition)',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', flexShrink: 0,
                background: notif.iconClass === 'notif-whatsapp' ? '#ecfdf5' :
                  notif.iconClass === 'notif-announcement' ? 'var(--primary-bg)' :
                  notif.iconClass === 'notif-result' ? '#f3e8ff' :
                  notif.iconClass === 'notif-attendance' ? '#e0f2fe' : '#fef3c7',
                color: notif.iconClass === 'notif-whatsapp' ? 'var(--success)' :
                  notif.iconClass === 'notif-announcement' ? 'var(--primary)' :
                  notif.iconClass === 'notif-result' ? 'var(--accent)' :
                  notif.iconClass === 'notif-attendance' ? 'var(--secondary)' : 'var(--warning)',
              }}>
                <i className={notif.icon}></i>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--gray-700)', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--dark)' }}>{notif.title}</strong> — {notif.desc}
                </p>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: 2, display: 'block' }}>{notif.time}</span>
              </div>
              <span style={{
                fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                background: notif.statusClass === 'sent' ? '#ecfdf5' : 'var(--gray-100)',
                color: notif.statusClass === 'sent' ? 'var(--success)' : 'var(--gray-500)',
                whiteSpace: 'nowrap',
              }}>{notif.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
