'use client';

import { students } from '@/data/mockData';

export default function StudentsPage() {
  const attClass = (level: string) => {
    if (level === 'high') return '#ecfdf5';
    if (level === 'medium') return '#fef3c7';
    return '#fef2f2';
  };
  const attColor = (level: string) => {
    if (level === 'high') return 'var(--success)';
    if (level === 'medium') return 'var(--warning)';
    return 'var(--danger)';
  };
  const feeColor = (status: string) => {
    if (status === 'paid') return '#ecfdf5';
    if (status === 'pending') return '#fef3c7';
    return '#fef2f2';
  };
  const feeTextColor = (status: string) => {
    if (status === 'paid') return 'var(--success)';
    if (status === 'pending') return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1>Student Management</h1>
          <p className="section-subtitle">Admissions, enrollment, profiles, and academic records</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-user-plus"></i> Add Student</button>
          <button className="btn btn-outline"><i className="fas fa-file-import"></i> Import</button>
          <button className="btn btn-outline"><i className="fas fa-filter"></i> Filter</button>
        </div>
      </div>

      {/* Search & Filters */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
        <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 10, background: 'white', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
          <i className="fas fa-search" style={{ color: 'var(--gray-400)' }}></i>
          <input type="text" placeholder="Search by name, ID, or contact..." style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.85rem', fontFamily: 'inherit', background: 'transparent', color: 'var(--gray-700)' }} />
        </div>
        {['All Courses', 'All Batches', 'Status: All'].map((placeholder, i) => (
          <select key={i} style={{ padding: '10px 14px', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', background: 'white', fontSize: '0.82rem', fontFamily: 'inherit', color: 'var(--gray-600)', minWidth: 140 }}>
            <option>{placeholder}</option>
          </select>
        ))}
      </div>

      {/* Students Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Batch</th>
              <th>Attendance</th>
              <th>Fees Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, i) => (
              <tr key={student.id} className="animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
                <td><input type="checkbox" /></td>
                <td><span style={{ fontSize: '0.8rem', color: 'var(--gray-500)', fontWeight: 500, fontFamily: "'Courier New', monospace" }}>{student.id}</span></td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%', display: 'flex', alignItems: 'center',
                      justifyContent: 'center', fontSize: '0.7rem', fontWeight: 600, flexShrink: 0,
                      background: i === 0 ? 'var(--primary-bg)' : i === 1 ? '#ecfdf5' : i === 2 ? '#fef3c7' : i === 3 ? '#fef2f2' : '#f3e8ff',
                      color: i === 0 ? 'var(--primary)' : i === 1 ? 'var(--success)' : i === 2 ? 'var(--warning)' : i === 3 ? 'var(--danger)' : 'var(--accent)',
                    }}>{student.initials}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--dark)', fontSize: '0.85rem' }}>{student.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{student.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontSize: '0.82rem' }}>{student.course}</td>
                <td>
                  <span style={{
                    fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20,
                    background: student.batchTag === 'a1' || student.batchTag === 'a2' ? 'var(--primary-bg)' : student.batchTag === 'b1' ? '#ecfdf5' : student.batchTag === 'c2' ? '#fef3c7' : '#fef2f2',
                    color: student.batchTag === 'a1' || student.batchTag === 'a2' ? 'var(--primary)' : student.batchTag === 'b1' ? 'var(--success)' : student.batchTag === 'c2' ? 'var(--warning)' : 'var(--danger)',
                  }}>{student.batch}</span>
                </td>
                <td>
                  <span style={{
                    fontSize: '0.78rem', fontWeight: 600, padding: '4px 10px', borderRadius: 20,
                    background: attClass(student.attendanceLevel),
                    color: attColor(student.attendanceLevel),
                  }}>{student.attendance}%</span>
                </td>
                <td>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 600, padding: '4px 10px', borderRadius: 20,
                    background: feeColor(student.feesStatus),
                    color: feeTextColor(student.feesStatus),
                  }}>{student.feesStatus.charAt(0).toUpperCase() + student.feesStatus.slice(1)}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 2 }}>
                    <button className="btn-icon" title="View Profile"><i className="fas fa-eye"></i></button>
                    <button className="btn-icon" title="Edit"><i className="fas fa-edit"></i></button>
                    <button className="btn-icon" title="More"><i className="fas fa-ellipsis-v"></i></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px', background: 'white', borderTop: '1px solid var(--gray-100)', borderRadius: '0 0 var(--radius-md) var(--radius-md)' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>Showing {students.length} of 1,284 students</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button className="btn-icon"><i className="fas fa-chevron-left"></i></button>
          <span style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontSize: '0.8rem', background: 'var(--primary)', color: 'white', cursor: 'pointer' }}>1</span>
          <span style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontSize: '0.8rem', cursor: 'pointer' }}>2</span>
          <span style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontSize: '0.8rem', cursor: 'pointer' }}>3</span>
          <span>...</span>
          <span style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontSize: '0.8rem', cursor: 'pointer' }}>129</span>
          <button className="btn-icon"><i className="fas fa-chevron-right"></i></button>
        </div>
      </div>
    </div>
  );
}
