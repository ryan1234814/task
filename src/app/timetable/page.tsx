'use client';

export default function TimetablePage() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayDates = ['Apr 14', 'Apr 15', 'Apr 16', 'Apr 17', 'Apr 18', 'Apr 19'];

  const slots = [
    { time: '7:00 - 8:00', entries: [
      { subject: 'Physics', batch: 'A1', faculty: 'Dr. Verma', type: 'physics' },
      { subject: 'Physics', batch: 'A1', faculty: 'Dr. Verma', type: 'physics' },
      { subject: 'Chemistry', batch: 'B1', faculty: 'Mrs. Sharma', type: 'chem' },
      { subject: 'Maths', batch: 'A1', faculty: 'Prof. Gupta', type: 'math' },
      { subject: 'Physics', batch: 'A1', faculty: 'Dr. Verma', type: 'physics' },
      { subject: 'Test', batch: 'A1', faculty: 'Weekly Test', type: 'test' },
    ]},
    { time: '8:00 - 9:00', entries: [
      { subject: 'Maths', batch: 'A2', faculty: 'Prof. Gupta', type: 'math' },
      null,
      { subject: 'Physics', batch: 'A2', faculty: 'Dr. Verma', type: 'physics' },
      { subject: 'Maths', batch: 'A2', faculty: 'Prof. Gupta', type: 'math' },
      { subject: 'Chemistry', batch: 'B1', faculty: 'Mrs. Sharma', type: 'chem' },
      { subject: 'Biology', batch: 'B1', faculty: 'Dr. Khan', type: 'bio' },
    ]},
    { time: '9:00 - 10:00', entries: [
      { subject: 'Chemistry', batch: 'B2', faculty: 'Mrs. Sharma', type: 'chem' },
      { subject: 'Biology', batch: 'B2', faculty: 'Dr. Khan', type: 'bio' },
      { subject: 'Maths', batch: 'A1', faculty: 'Prof. Gupta', type: 'math' },
      { subject: 'Biology', batch: 'B2', faculty: 'Dr. Khan', type: 'bio' },
      { subject: 'Physics', batch: 'A2', faculty: 'Dr. Verma', type: 'physics' },
      { subject: 'Maths', batch: 'A1', faculty: 'Prof. Gupta', type: 'math' },
    ]},
    { time: '10:00 - 11:00', entries: [
      { subject: 'Biology', batch: 'B1', faculty: 'Dr. Khan', type: 'bio' },
      { subject: 'Chemistry', batch: 'A1', faculty: 'Mrs. Sharma', type: 'chem' },
      null,
      { subject: 'Chemistry', batch: 'A1', faculty: 'Mrs. Sharma', type: 'chem' },
      { subject: 'Biology', batch: 'B1', faculty: 'Dr. Khan', type: 'bio' },
      { subject: 'Doubt Session', batch: 'All', faculty: 'Open', type: 'doubt' },
    ]},
  ];

  const typeColors: Record<string, string> = {
    physics: '#eef2ff', chem: '#fef3c7', math: '#ecfdf5',
    bio: '#fef2f2', test: '#f3e8ff', doubt: '#e0f2fe',
  };

  return (
    <div className="animate-fadeIn">
      <div className="section-header">
        <div>
          <h1>Class Timetable</h1>
          <p className="section-subtitle">Weekly and monthly schedules with faculty and classroom assignments</p>
        </div>
        <div className="section-actions">
          <button className="btn btn-primary"><i className="fas fa-plus"></i> Add Schedule</button>
          <button className="btn btn-outline"><i className="fas fa-print"></i> Print</button>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn-icon"><i className="fas fa-chevron-left"></i></button>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="fas fa-calendar-week" style={{ color: 'var(--primary)' }}></i> Week 16 — Apr 14–19, 2026
          </h3>
          <button className="btn-icon"><i className="fas fa-chevron-right"></i></button>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {['Weekly', 'Monthly'].map((v, i) => (
            <button key={i} className={`${i === 0 ? 'btn-primary' : 'btn-outline'} btn btn-sm`}>{v}</button>
          ))}
          <select style={{ padding: '6px 10px', border: '1px solid var(--gray-200)', borderRadius: 6, fontSize: '0.8rem', fontFamily: 'inherit', color: 'var(--gray-600)', background: 'white' }}>
            <option>All Batches</option>
            <option>Batch A1</option>
            <option>Batch B1</option>
          </select>
        </div>
      </div>

      {/* Timetable Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: '80px repeat(6, 1fr)', gap: 4,
        background: 'white', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--gray-100)', padding: 16, overflowX: 'auto',
      }}>
        <div style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-500)', padding: 8, textTransform: 'uppercase' }}>Time</div>
        {days.map((day, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-500)', padding: 8, textTransform: 'uppercase' }}>
            {day}<br /><span style={{ fontWeight: 400, color: 'var(--gray-400)', fontSize: '0.72rem' }}>{dayDates[i]}</span>
          </div>
        ))}

        {slots.map((slot, si) => (
          <>
            <div key={`time-${si}`} style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--gray-500)', padding: 8, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
              {slot.time}
            </div>
            {slot.entries.map((entry, ei) => (
              <div key={`slot-${si}-${ei}`} style={{
                minHeight: 70, padding: 8, borderRadius: 8, display: 'flex', flexDirection: 'column',
                gap: 2, cursor: entry ? 'pointer' : 'default', transition: 'var(--transition)',
                background: entry ? typeColors[entry.type] : 'var(--gray-50)',
              }}>
                {entry ? (
                  <>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dark)' }}>{entry.subject}</span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--gray-500)' }}>{entry.batch}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--gray-400)' }}>{entry.faculty}</span>
                  </>
                ) : null}
              </div>
            ))}
          </>
        ))}
      </div>
    </div>
  );
}
