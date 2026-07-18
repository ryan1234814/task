'use client';

import { useState } from 'react';
import { studyMaterials } from '@/data/mockData';

export default function StudyGuidePage() {
  const [activeSubject, setActiveSubject] = useState('All');

  const subjects = [
    { name: 'All', icon: 'fa-layer-group', color: '#4f46e5' },
    { name: 'Physics', icon: 'fa-atom', color: '#4f46e5' },
    { name: 'Chemistry', icon: 'fa-flask', color: '#0ea5e9' },
    { name: 'Mathematics', icon: 'fa-calculator', color: '#10b981' },
    { name: 'Biology', icon: 'fa-dna', color: '#f59e0b' },
  ];

  const subjectMaterials: Record<string, { title: string; items: number; progress: number; icon: string; color: string }[]> = {
    'All': [
      { title: 'Physics Complete Bundle', items: 12, progress: 75, icon: 'fa-atom', color: '#4f46e5' },
      { title: 'Chemistry Formula Sheets', items: 8, progress: 50, icon: 'fa-flask', color: '#0ea5e9' },
      { title: 'Mathematics Problem Bank', items: 15, progress: 30, icon: 'fa-calculator', color: '#10b981' },
      { title: 'Biology Diagrams & Notes', items: 10, progress: 60, icon: 'fa-dna', color: '#f59e0b' },
    ],
    'Physics': [
      { title: 'Mechanics Fundamentals', items: 5, progress: 100, icon: 'fa-atom', color: '#4f46e5' },
      { title: 'Thermodynamics Notes', items: 3, progress: 80, icon: 'fa-fire', color: '#4f46e5' },
      { title: 'Optics Problem Set', items: 4, progress: 25, icon: 'fa-lightbulb', color: '#4f46e5' },
    ],
    'Chemistry': [
      { title: 'Organic Chem Reactions', items: 6, progress: 40, icon: 'fa-flask', color: '#0ea5e9' },
      { title: 'Periodic Table Guide', items: 2, progress: 90, icon: 'fa-border-all', color: '#0ea5e9' },
      { title: 'Chemical Bonding Notes', items: 4, progress: 60, icon: 'fa-bond', color: '#0ea5e9' },
    ],
    'Mathematics': [
      { title: 'Calculus Problem Bank', items: 5, progress: 35, icon: 'fa-calculator', color: '#10b981' },
      { title: 'Algebra Formulas', items: 3, progress: 70, icon: 'fa-square-root-variable', color: '#10b981' },
      { title: 'Geometry Theorems', items: 4, progress: 20, icon: 'fa-shapes', color: '#10b981' },
    ],
    'Biology': [
      { title: 'Human Physiology Notes', items: 4, progress: 80, icon: 'fa-dna', color: '#f59e0b' },
      { title: 'Genetics Study Pack', items: 3, progress: 45, icon: 'fa-dna', color: '#f59e0b' },
      { title: 'Ecology Quick Guide', items: 2, progress: 60, icon: 'fa-leaf', color: '#f59e0b' },
    ],
  };

  const currentMaterials = subjectMaterials[activeSubject] || subjectMaterials['All'];

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-book" style={{ color: 'var(--primary)', marginRight: 8 }}></i> Study Guide</h1>
          <p className="section-subtitle">Organized study resources by subject</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-search"></i> Search Resources</button>
        </div>
      </div>

      {/* Subject Tabs */}
      <div className="tabs" style={{ marginBottom: 24 }}>
        {subjects.map((subj, i) => (
          <button
            key={subj.name}
            className={`tab ${activeSubject === subj.name ? 'active' : ''}`}
            onClick={() => setActiveSubject(subj.name)}
          >
            <i className={`fas ${subj.icon}`} style={{ marginRight: 6, color: activeSubject === subj.name ? subj.color : undefined }}></i>
            {subj.name}
          </button>
        ))}
      </div>

      {/* Study Progress Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14, marginBottom: 24 }}>
        {currentMaterials.map((mat, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ padding: 18, animationDelay: `${i * 0.06}s` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
                background: `${mat.color}15`, color: mat.color,
              }}>
                <i className={`fas ${mat.icon}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--dark)' }}>{mat.title}</h4>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{mat.items} resources</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="progress-bar" style={{ flex: 1, height: 8 }}>
                <div className="progress-fill" style={{
                  width: `${mat.progress}%`, background: `linear-gradient(90deg, ${mat.color}, ${mat.color}88)`,
                  height: 8, borderRadius: 4,
                }}></div>
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: mat.color, minWidth: 36, textAlign: 'right' }}>{mat.progress}%</span>
            </div>
            <button className="btn btn-sm btn-outline" style={{ marginTop: 12, width: '100%' }}>
              <i className="fas fa-eye"></i> View Resources
            </button>
          </div>
        ))}
      </div>

      {/* Recent Materials */}
      <div className="card animate-fadeInUp">
        <div className="card-header">
          <h3><i className="fas fa-history"></i> Recently Accessed</h3>
        </div>
        <div style={{ padding: '4px 0' }}>
          {studyMaterials.slice(0, 6).map((mat, i) => (
            <div key={mat.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
              borderBottom: i < 5 ? '1px solid var(--gray-100)' : 'none',
              transition: 'var(--transition)',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
                background: mat.type === 'pdf' ? '#fef2f2' : mat.type === 'video' ? '#e0f2fe' : mat.type === 'assignment' ? '#fef3c7' : 'var(--accent-light)',
                color: mat.type === 'pdf' ? 'var(--danger)' : mat.type === 'video' ? 'var(--secondary)' : mat.type === 'assignment' ? 'var(--warning)' : 'var(--accent)',
              }}>
                <i className={`fas ${mat.type === 'pdf' ? 'fa-file-pdf' : mat.type === 'video' ? 'fa-video' : mat.type === 'assignment' ? 'fa-file-pen' : 'fa-robot'}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--dark)' }}>{mat.title}</div>
                <div style={{ fontSize: '0.73rem', color: 'var(--gray-400)' }}>{mat.desc}</div>
              </div>
              <button className="btn btn-sm btn-primary"><i className="fas fa-play"></i> Open</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
