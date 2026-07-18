'use client';

import { useState } from 'react';
import { courses } from '@/data/mockData';

export default function CoursesPage() {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1>Courses &amp; Batches</h1>
          <p className="section-subtitle">Create and manage courses, batches, and faculty assignments</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-plus"></i> New Course</button>
          <button className="btn btn-outline"><i className="fas fa-layer-group"></i> New Batch</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab${activeTab === 'courses' ? ' active' : ''}`} onClick={() => setActiveTab('courses')}>Courses</button>
        <button className={`tab${activeTab === 'batches' ? ' active' : ''}`} onClick={() => setActiveTab('batches')}>Batches</button>
        <button className={`tab${activeTab === 'faculty' ? ' active' : ''}`} onClick={() => setActiveTab('faculty')}>Faculty</button>
      </div>

      {/* Courses */}
      {activeTab === 'courses' && (
        <div className="courses-grid">
          {courses.map((course, i) => (
            <div key={course.id} className="course-card animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className={`course-badge ${course.badgeClass}`}>{course.badge}</div>
              <div className="course-body">
                <h4>{course.name}</h4>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span><i className="fas fa-clock"></i> {course.duration}</span>
                  <span><i className="fas fa-rupee-sign"></i> {course.fee}</span>
                  <span><i className="fas fa-users"></i> {course.batches} Batches</span>
                </div>
                <div className="course-progress">
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${course.enrollment}%` }}></div></div>
                  <span>{course.enrollment}% enrolled</span>
                </div>
              </div>
              <div className="course-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: 4, padding: '12px 20px', borderTop: '1px solid var(--gray-100)' }}>
                <button className="btn-icon" title="Edit"><i className="fas fa-edit"></i></button>
                <button className="btn-icon" title="Manage"><i className="fas fa-cog"></i></button>
                <button className="btn-icon" title="Analytics"><i className="fas fa-chart-bar"></i></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Batches */}
      {activeTab === 'batches' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {[
            { name: 'Batch A1', status: 'Active', course: 'JEE Advanced 2026', faculty: 'Dr. Verma, Prof. Gupta', students: '42/50', schedule: 'Mon-Fri | 7:00 - 10:00 AM', room: 'Room 201, 202', fill: 84 },
            { name: 'Batch B1', status: 'Active', course: 'NEET UG 2026', faculty: 'Mrs. Sharma, Dr. Khan', students: '38/45', schedule: 'Mon-Sat | 8:00 AM - 12:00 PM', room: 'Room 105, Lab 1', fill: 84 },
            { name: 'Batch C2', status: 'Full', course: 'Foundation Course', faculty: 'Ms. Patel, Mr. Singh', students: '50/50', schedule: 'Mon-Fri | 4:00 - 7:00 PM', room: 'Room 301', fill: 100 },
            { name: 'Batch D1', status: 'Upcoming', course: 'CBSE Board (11-12)', faculty: 'Prof. Gupta, Ms. Rao', students: '12/40', schedule: 'Mon-Sat | 10:00 AM - 1:00 PM', room: 'Room 205', fill: 30 },
          ].map((batch, i) => (
            <div key={i} className="card-premium animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--gray-100)' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{batch.name}</h4>
                <span className={`batch-status ${batch.status.toLowerCase()}`} style={{
                  fontSize: '0.7rem', fontWeight: 600, padding: '4px 10px', borderRadius: 20,
                  background: batch.status === 'Active' ? '#ecfdf5' : batch.status === 'Full' ? '#fef2f2' : '#fef3c7',
                  color: batch.status === 'Active' ? 'var(--success)' : batch.status === 'Full' ? 'var(--danger)' : 'var(--warning)',
                }}>{batch.status}</span>
              </div>
              <div style={{ padding: '16px 20px' }}>
                {[
                  { icon: 'fa-book', text: batch.course },
                  { icon: 'fa-user-tie', text: batch.faculty },
                  { icon: 'fa-users', text: batch.students },
                  { icon: 'fa-clock', text: batch.schedule },
                  { icon: 'fa-door-open', text: batch.room },
                ].map((item, j) => (
                  <p key={j} style={{ fontSize: '0.82rem', color: 'var(--gray-600)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <i className={`fas ${item.icon}`} style={{ width: 16, color: 'var(--gray-400)' }}></i> {item.text}
                  </p>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderTop: '1px solid var(--gray-100)' }}>
                <div className="progress-bar" style={{ flex: 1 }}><div className="progress-fill" style={{ width: `${batch.fill}%`, background: 'linear-gradient(90deg, var(--success), var(--secondary))' }}></div></div>
                <button className="btn-icon"><i className="fas fa-edit"></i></button>
                <button className="btn-icon"><i className="fas fa-users-cog"></i></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Faculty */}
      {activeTab === 'faculty' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18 }}>
          {[
            { initials: 'DV', name: 'Dr. Amit Verma', subject: 'Physics — HOD', batches: 3, rating: 4.9, exp: '5 yrs' },
            { initials: 'PS', name: 'Mrs. Priya Sharma', subject: 'Chemistry', batches: 2, rating: 4.8, exp: '3 yrs' },
            { initials: 'RG', name: 'Prof. Rajesh Gupta', subject: 'Mathematics', batches: 4, rating: 4.9, exp: '8 yrs' },
            { initials: 'SK', name: 'Dr. Sana Khan', subject: 'Biology', batches: 2, rating: 4.7, exp: '4 yrs' },
          ].map((faculty, i) => (
            <div key={i} className="card-premium animate-fadeInUp" style={{ padding: '24px 20px', textAlign: 'center', animationDelay: `${i * 0.08}s` }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontWeight: 700, fontSize: '1.1rem',
                margin: '0 auto 12px',
                background: i === 0 ? 'var(--primary-bg)' : i === 1 ? '#ecfdf5' : i === 2 ? '#fef3c7' : '#fef2f2',
                color: i === 0 ? 'var(--primary)' : i === 1 ? 'var(--success)' : i === 2 ? 'var(--warning)' : 'var(--danger)',
              }}>{faculty.initials}</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 4 }}>{faculty.name}</h4>
              <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{faculty.subject}</div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, margin: '14px 0' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}><i className="fas fa-users" style={{ color: 'var(--gray-400)' }}></i> {faculty.batches} Batches</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}><i className="fas fa-star" style={{ color: '#f59e0b' }}></i> {faculty.rating}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: 4 }}><i className="fas fa-clock" style={{ color: 'var(--gray-400)' }}></i> {faculty.exp}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
                {['fa-phone', 'fa-envelope', 'fa-whatsapp'].map((icon, j) => (
                  <button key={j} className="btn-icon" style={{ background: 'var(--gray-50)', border: '1px solid var(--gray-200)' }}>
                    <i className={`fab ${icon}`}></i>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
