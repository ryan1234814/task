'use client';

import { useState } from 'react';
import { aiTools } from '@/data/mockData';

export default function AIToolsPage() {
  const [generating, setGenerating] = useState(false);
  const [evaluating, setEvaluating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2500);
  };

  const handleEvaluate = () => {
    setEvaluating(true);
    setTimeout(() => setEvaluating(false), 3000);
  };

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1><i className="fas fa-robot" style={{ color: 'var(--accent)', marginRight: 8 }}></i> AI-Powered Tools</h1>
          <p className="section-subtitle">Leverage artificial intelligence to enhance teaching and assessment</p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        {[
          { value: '12', label: 'Tests Generated', icon: 'fa-file-pen', color: 'var(--primary)', bg: 'var(--primary-bg)' },
          { value: '486', label: 'Questions Created', icon: 'fa-question-circle', color: 'var(--success)', bg: '#ecfdf5' },
          { value: '8', label: 'Evaluations Run', icon: 'fa-brain', color: 'var(--accent)', bg: 'var(--accent-light)' },
          { value: '94%', label: 'AI Accuracy', icon: 'fa-check-circle', color: 'var(--secondary)', bg: '#e0f2fe' },
        ].map((stat, i) => (
          <div key={i} className="card-premium animate-fadeInUp" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 20, animationDelay: `${i * 0.08}s` }}>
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

      {/* AI Tool Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
        {/* Test Generator */}
        <div className="card-premium animate-fadeInUp">
          <div style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', padding: '24px 24px 20px', color: 'white',
          }}>
            <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 14 }}>
              <i className="fas fa-robot"></i>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>AI Test Generator</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>Generate custom tests from uploaded study material using AI</p>
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Select Source Material</label>
              <select style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem' }}>
                <option>Electrostatics Complete Notes (PDF)</option>
                <option>Organic Chemistry Part 1 (Video)</option>
                <option>Calculus Practice Set (Assignment)</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Question Type</label>
                <select style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem' }}>
                  <option>MCQs</option>
                  <option>True/False</option>
                  <option>Fill in Blanks</option>
                  <option>Mixed</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Difficulty</label>
                <select style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem' }}>
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                  <option>Mixed</option>
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Number of Questions</label>
              <input type="range" min={5} max={50} defaultValue={25} style={{ width: '100%' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--gray-400)' }}>
                <span>5</span><span>25</span><span>50</span>
              </div>
            </div>
            <button className="btn btn-accent btn-lg" style={{ width: '100%' }} onClick={handleGenerate} disabled={generating}>
              {generating ? (
                <><i className="fas fa-spinner fa-spin"></i> Generating...</>
              ) : (
                <><i className="fas fa-magic"></i> Generate Test</>
              )}
            </button>
            {generating && (
              <div style={{ marginTop: 12, padding: 12, background: 'var(--accent-light)', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: 'var(--accent)' }}>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: 8 }}></i>
                AI is analyzing your material and generating questions...
              </div>
            )}
          </div>
        </div>

        {/* Evaluation Engine */}
        <div className="card-premium animate-fadeInUp stagger-1">
          <div style={{
            background: 'linear-gradient(135deg, #059669, #0d9488)', padding: '24px 24px 20px', color: 'white',
          }}>
            <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 14 }}>
              <i className="fas fa-brain"></i>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>AI Evaluation Engine</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>Auto-grade subjective answers with intelligent evaluation</p>
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Select Test to Evaluate</label>
              <select style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem' }}>
                <option>Weekly Physics Test — Batch A1</option>
                <option>NEET Chemistry Mock — Batch B1</option>
                <option>Mathematics Mains — Batch A1</option>
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Upload Answer Sheets</label>
              <div style={{
                border: '2px dashed var(--gray-300)', borderRadius: 'var(--radius-sm)',
                padding: 24, textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)',
                background: 'var(--gray-50)',
              }}>
                <i className="fas fa-file-upload" style={{ fontSize: '1.5rem', color: 'var(--gray-300)', marginBottom: 8 }}></i>
                <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>Drag & drop answer sheets or click to browse</p>
                <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: 4 }}>PDF, DOC, Images (max 20MB)</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              {['Keyword Analysis', 'Grammar Check', 'Plagiarism Scan', 'Feedback'].map((feat, i) => (
                <span key={i} style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: 12, background: 'var(--gray-100)', color: 'var(--gray-600)' }}>
                  <i className={`fas ${i === 0 ? 'fa-key' : i === 1 ? 'fa-spell-check' : i === 2 ? 'fa-copy' : 'fa-comment'}`} style={{ marginRight: 4 }}></i>
                  {feat}
                </span>
              ))}
            </div>
            <button className="btn btn-success btn-lg" style={{ width: '100%' }} onClick={handleEvaluate} disabled={evaluating}>
              {evaluating ? (
                <><i className="fas fa-spinner fa-spin"></i> Evaluating...</>
              ) : (
                <><i className="fas fa-play"></i> Start Evaluation</>
              )}
            </button>
            {evaluating && (
              <div style={{ marginTop: 12, padding: 12, background: '#ecfdf5', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: 'var(--success)' }}>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: 8 }}></i>
                AI is evaluating 45 answer sheets...
              </div>
            )}
          </div>
        </div>

        {/* Smart Study Planner */}
        <div className="card-premium animate-fadeInUp stagger-2">
          <div style={{
            background: 'linear-gradient(135deg, #d97706, #ea580c)', padding: '24px 24px 20px', color: 'white',
          }}>
            <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 14 }}>
              <i className="fas fa-calendar-alt"></i>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>Smart Study Planner</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>AI-powered schedule optimization for each student</p>
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Select Student</label>
              <select style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontFamily: 'inherit', fontSize: '0.85rem' }}>
                <option>Rahul Sharma — Batch A1</option>
                <option>Priya Patel — Batch B1</option>
                <option>Arjun Kumar — Batch C2</option>
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Focus Areas</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Aptitude'].map((sub, i) => (
                  <span key={i} style={{
                    padding: '6px 14px', border: '1px solid var(--gray-200)', borderRadius: 20,
                    fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition)',
                    background: i < 2 ? 'var(--primary-bg)' : 'white',
                    color: i < 2 ? 'var(--primary)' : 'var(--gray-600)',
                    fontWeight: i < 2 ? 600 : 400,
                  }}>{sub}</span>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--dark)', display: 'block', marginBottom: 6 }}>Study Hours per Day</label>
              <div style={{ display: 'flex', gap: 8 }}>
                {[2, 3, 4, 5, 6].map((h, i) => (
                  <button key={i} style={{
                    flex: 1, padding: '8px', border: `1px solid ${i === 2 ? 'var(--primary)' : 'var(--gray-200)'}`,
                    borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: i === 2 ? 600 : 400,
                    background: i === 2 ? 'var(--primary-bg)' : 'white',
                    color: i === 2 ? 'var(--primary)' : 'var(--gray-600)',
                    cursor: 'pointer', fontFamily: 'inherit',
                  }}>{h}h</button>
                ))}
              </div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', background: 'linear-gradient(135deg, #d97706, #ea580c)' }}>
              <i className="fas fa-magic"></i> Generate Plan
            </button>
          </div>
        </div>
      </div>

      {/* Usage History */}
      <div className="card animate-fadeInUp" style={{ marginTop: 24 }}>
        <div className="card-header">
          <h3><i className="fas fa-history"></i> AI Tool Usage History</h3>
          <a href="#" className="card-link">View All</a>
        </div>
        <div style={{ padding: '8px 0' }}>
          {[
            { tool: 'AI Test Generator', action: 'Generated "Thermodynamics MCQs"', time: '2 hours ago', status: 'Completed', icon: 'fa-robot', color: 'var(--accent)', bg: 'var(--accent-light)' },
            { tool: 'AI Evaluation Engine', action: 'Evaluated "Physics Test — Batch A1"', time: '5 hours ago', status: 'Completed', icon: 'fa-brain', color: 'var(--success)', bg: '#ecfdf5' },
            { tool: 'Smart Study Planner', action: 'Created plan for Rahul Sharma', time: '1 day ago', status: 'Completed', icon: 'fa-calendar-alt', color: 'var(--warning)', bg: '#fef3c7' },
            { tool: 'AI Test Generator', action: 'Generated "Chemistry Quiz — B1"', time: '2 days ago', status: 'Completed', icon: 'fa-robot', color: 'var(--accent)', bg: 'var(--accent-light)' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 22px',
              borderBottom: '1px solid var(--gray-100)', transition: 'var(--transition)',
            }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', background: item.bg, color: item.color }}>
                <i className={`fas ${item.icon}`}></i>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--gray-700)' }}>
                  <strong style={{ color: 'var(--dark)' }}>{item.tool}</strong> — {item.action}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{item.time}</span>
              </div>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: '#ecfdf5', color: 'var(--success)' }}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
