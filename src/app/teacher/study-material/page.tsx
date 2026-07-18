'use client';

import { useState } from 'react';
import { studyMaterials } from '@/data/mockData';

export default function StudyMaterialPage() {
  const [activeCat, setActiveCat] = useState('All');

  const iconMap: Record<string, string> = { pdf: 'fa-file-pdf', video: 'fa-video', assignment: 'fa-file-pen', 'ai-gen': 'fa-robot' };
  const bgMap: Record<string, string> = { pdf: '#fef2f2', video: '#e0f2fe', assignment: '#fef3c7', 'ai-gen': 'var(--accent-light)' };
  const colorMap: Record<string, string> = { pdf: 'var(--danger)', video: 'var(--secondary)', assignment: 'var(--warning)', 'ai-gen': 'var(--accent)' };
  const actionIcon = (type: string) => type === 'video' ? 'fa-play' : type === 'ai-gen' ? 'fa-magic' : 'fa-download';

  const categories = ['All', 'PDF Notes', 'Video Lectures', 'Assignments', 'AI Generated'];
  const filtered = activeCat === 'All' ? studyMaterials : studyMaterials.filter(m =>
    (activeCat === 'PDF Notes' && m.type === 'pdf') ||
    (activeCat === 'Video Lectures' && m.type === 'video') ||
    (activeCat === 'Assignments' && m.type === 'assignment') ||
    (activeCat === 'AI Generated' && m.type === 'ai-gen')
  );

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-folder-open" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Study Material</h1>
          <p className="section-subtitle">Upload, organize, and manage all study resources</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-cloud-upload-alt"></i> Upload Material</button>
          <button className="btn btn-accent"><i className="fas fa-robot"></i> AI Generate</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { value: 42, label: 'Total Files', icon: 'fa-files', color: 'var(--primary)', bg: 'var(--primary-bg)' },
          { value: 18, label: 'PDF Notes', icon: 'fa-file-pdf', color: 'var(--danger)', bg: '#fef2f2' },
          { value: 12, label: 'Video Lectures', icon: 'fa-video', color: 'var(--secondary)', bg: '#e0f2fe' },
          { value: 8, label: 'AI Generated', icon: 'fa-robot', color: 'var(--accent)', bg: 'var(--accent-light)' },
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

      {/* Categories */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        {categories.map((cat, i) => (
          <button key={i} onClick={() => setActiveCat(cat)}
            className={`btn btn-sm`}
            style={{ borderRadius: 20, ...(activeCat === cat ? {} : { background: 'white', color: 'var(--gray-600)', border: '1px solid var(--gray-200)' }) }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Materials List */}
      <div className="card">
        <div className="card-header">
          <h3><i className="fas fa-list"></i> All Materials</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <select className="chart-select"><option>Sort by: Date</option><option>Name</option><option>Type</option></select>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filtered.map((mat, i) => (
            <div key={mat.id} className="animate-fadeIn" style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-100)' : 'none',
              transition: 'var(--transition)',
            }}>
              <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', background: bgMap[mat.type], color: colorMap[mat.type], flexShrink: 0 }}>
                <i className={`fas ${iconMap[mat.type]}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{mat.title}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--gray-500)' }}>{mat.desc}</div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn-icon"><i className="fas fa-pen"></i></button>
                <button className="btn-icon"><i className={`fas ${actionIcon(mat.type)}`}></i></button>
                <button className="btn-icon"><i className="fas fa-trash" style={{ color: 'var(--danger)' }}></i></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drag-drop upload area */}
      <div style={{
        marginTop: 20, border: '2px dashed var(--gray-300)', borderRadius: 'var(--radius-lg)',
        padding: 40, textAlign: 'center', transition: 'var(--transition)', cursor: 'pointer',
        background: 'var(--gray-50)',
      }}>
        <i className="fas fa-cloud-upload-alt" style={{ fontSize: '3rem', color: 'var(--gray-300)', marginBottom: 16 }}></i>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--gray-500)', marginBottom: 8 }}>Upload Study Material</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginBottom: 16 }}>Drag & drop files or click to browse. Supports PDF, MP4, DOC, PPT up to 100MB</p>
        <button className="btn btn-primary btn-lg"><i className="fas fa-upload"></i> Browse Files</button>
      </div>
    </div>
  );
}
