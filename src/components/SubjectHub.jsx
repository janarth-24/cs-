import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Users } from 'lucide-react';

// Mock DB single-fetch Data
const mockSubjectData = [
  {
    id: 's-1',
    name: 'Advanced Mathematics',
    teacher: 'Prof. Smith',
    themeColor: '#4338ca', // Indigo
    studentCount: 24,
    recentAnnouncements: [
      { id: 'a-1', content: 'Chapter 4 Test on Friday', date: '2h ago' },
    ],
    upcomingAssignments: [
      { id: 'as-1', title: 'Problem Set 3', due: 'Tomorrow' }
    ]
  },
  {
    id: 's-2',
    name: 'World History',
    teacher: 'Dr. Jones',
    themeColor: '#10b981', // Emerald
    studentCount: 32,
    recentAnnouncements: [],
    upcomingAssignments: [
      { id: 'as-2', title: 'Essay Draft', due: 'Next Week' }
    ]
  }
];

const SubjectHub = () => {
  const { user } = useAuth();
  
  // In a real app, this would be a single SWR fetch to `/api/subjects?include=announcements,assignments`
  const subjects = mockSubjectData;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0 }}>Subject Hub</h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
            {user?.role === 'teacher' ? 'Manage your classes and content' : 'View your enrolled subjects'}
          </p>
        </div>
        
        {user?.role === 'teacher' && (
          <button className="btn btn-primary">
            + Create Subject
          </button>
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '1.5rem' 
      }}>
        {subjects.map(subject => (
          <div key={subject.id} className="card" style={{ 
            display: 'flex', 
            flexDirection: 'column',
            overflow: 'hidden',
            padding: 0,
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
             e.currentTarget.style.transform = 'translateY(-4px)';
             e.currentTarget.style.boxShadow = 'var(--shadow-md)';
          }}
          onMouseLeave={(e) => {
             e.currentTarget.style.transform = 'none';
             e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
          }}
          >
            {/* Subject Header */}
            <div style={{ 
              backgroundColor: subject.themeColor, 
              color: 'white', 
              padding: '1.5rem',
              position: 'relative'
            }}>
              <h3 style={{ color: 'inherit', margin: '0 0 0.5rem 0' }}>{subject.name}</h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '0.875rem' }}>{subject.teacher}</p>
              
              <div style={{ 
                position: 'absolute', 
                top: '1.5rem', 
                right: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '0.25rem 0.5rem',
                borderRadius: 'var(--border-radius-md)',
                fontSize: '0.75rem',
                fontWeight: 500
              }}>
                <Users size={14} />
                {subject.studentCount}
              </div>
            </div>

            {/* Subject Body - Single Fetch Optimization Visualized */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              
              <div>
                <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Latest Update
                </p>
                {subject.recentAnnouncements.length > 0 ? (
                  <div style={{ 
                    backgroundColor: 'var(--bg-hover)', 
                    padding: '0.75rem', 
                    borderRadius: 'var(--border-radius-md)',
                    borderLeft: `3px solid ${subject.themeColor}`
                  }}>
                     <p style={{ fontSize: '0.875rem', margin: 0, fontWeight: 500 }}>{subject.recentAnnouncements[0].content}</p>
                     <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>{subject.recentAnnouncements[0].date}</p>
                  </div>
                ) : (
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0, fontStyle: 'italic' }}>No recent announcements.</p>
                )}
              </div>

              <div>
                 <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.5rem' }}>
                  Action Needed
                </p>
                {subject.upcomingAssignments.length > 0 ? (
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                     <span style={{ fontWeight: 500 }}>{subject.upcomingAssignments[0].title}</span>
                     <span style={{ 
                       color: 'var(--color-warning)', 
                       backgroundColor: '#fef3c7', 
                       padding: '0.125rem 0.375rem', 
                       borderRadius: 'var(--border-radius-sm)',
                       fontSize: '0.75rem',
                       fontWeight: 600
                     }}>
                       Due {subject.upcomingAssignments[0].due}
                     </span>
                   </div>
                ) : (
                   <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>All caught up!</p>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectHub;
