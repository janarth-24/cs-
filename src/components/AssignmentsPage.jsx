import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const mockAssignments = [
  { id: 1, subject: 'Advanced Mathematics', title: 'Problem Set 3', status: 'pending', due: 'Tomorrow, 11:59 PM' },
  { id: 2, subject: 'World History', title: 'Essay Draft', status: 'pending', due: 'Next Week' },
  { id: 3, subject: 'Advanced Mathematics', title: 'Midterm Prep', status: 'submitted', due: 'Past' },
];

const AssignmentsPage = () => {
  const { user } = useAuth();
  
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0 }}>Assignments</h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>
            {user?.role === 'teacher' ? 'Manage and grade coursework' : 'Track your upcoming tasks'}
          </p>
        </div>
        
        {user?.role === 'teacher' && (
          <button className="btn btn-primary">
            + New Assignment
          </button>
        )}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-hover)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Task</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Subject</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Due Date</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Status</th>
              <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {mockAssignments.map((task) => (
              <tr key={task.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }}>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{task.title}</td>
                <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{task.subject}</td>
                <td style={{ padding: '1rem', fontSize: '0.875rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: task.status === 'submitted' ? 'var(--text-muted)' : 'var(--color-warning)' }}>
                    <Clock size={14} />
                    {task.due}
                  </div>
                </td>
                <td style={{ padding: '1rem' }}>
                  {task.status === 'submitted' ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#d1fae5', color: 'var(--color-success)', padding: '0.25rem 0.5rem', borderRadius: 'var(--border-radius-sm)', fontSize: '0.75rem', fontWeight: 600 }}>
                      <CheckCircle size={12} /> Submitted
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', backgroundColor: 'var(--bg-hover)', color: 'var(--text-secondary)', padding: '0.25rem 0.5rem', borderRadius: 'var(--border-radius-sm)', fontSize: '0.75rem', fontWeight: 600 }}>
                      <Calendar size={12} /> Pending
                    </span>
                  )}
                </td>
                <td style={{ padding: '1rem' }}>
                  {user?.role === 'student' && task.status === 'pending' && (
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                      Submit
                    </button>
                  )}
                  {user?.role === 'teacher' && (
                     <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                      Review
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignmentsPage;
