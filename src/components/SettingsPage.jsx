import React, { useState } from 'react';
import Papa from 'papaparse';
import { useAuth } from '../context/AuthContext';
import { UploadCloud, CheckCircle, AlertTriangle } from 'lucide-react';

const SettingsPage = () => {
  const { user, login } = useAuth();
  const [uploadStatus, setUploadStatus] = useState('idle'); // idle, uploading, success, error
  const [uploadResult, setUploadResult] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadStatus('uploading');

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data;
        
        // Validate columns
        if (data.length > 0 && !data[0].Name && !data[0].Email) {
           setUploadStatus('error');
           setUploadResult('Invalid CSV format. Expected columns: Name, Email');
           return;
        }

        // Simulate Batch API Call (optimizing for Anigravity limitations)
        setTimeout(() => {
          console.log(`[Backend API] Batch Insert Triggered for ${data.length} users:`, data);
          setUploadStatus('success');
          setUploadResult(`Successfully processed ${data.length} students. Accounts generated.`);
        }, 1500);
      },
      error: (error) => {
        setUploadStatus('error');
        setUploadResult(error.message);
      }
    });
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.25rem' }}>Settings</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Manage your account and platform preferences.</p>

      {/* Development Utility: Role Switcher */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
          Role Switcher (Dev Mode)
        </h3>
        <p style={{ fontSize: '0.875rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
          Currently logged in as: <strong>{user?.name} ({user?.role})</strong>
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className="btn btn-outline" 
            onClick={() => login('teacher')}
            style={{ 
              backgroundColor: user?.role === 'teacher' ? 'var(--bg-hover)' : 'transparent',
              borderColor: user?.role === 'teacher' ? 'var(--color-primary)' : 'var(--border-color)'
            }}
          >
            Switch to Teacher
          </button>
          <button 
            className="btn btn-outline" 
            onClick={() => login('student')}
            style={{ 
               backgroundColor: user?.role === 'student' ? 'var(--bg-hover)' : 'transparent',
               borderColor: user?.role === 'student' ? 'var(--color-primary)' : 'var(--border-color)'
            }}
          >
            Switch to Student
          </button>
        </div>
      </div>

      {user?.role === 'teacher' && (
        <div className="card">
          <h3 style={{ marginBottom: '0.5rem' }}>Batch Student Import</h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Upload a CSV file containing <code style={{ backgroundColor: 'var(--bg-hover)', padding: '0.125rem 0.25rem', borderRadius: '4px' }}>Name, Email</code> to automatically generate accounts and send invite emails.
          </p>

          <label 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '3rem 2rem', 
              border: '2px dashed var(--border-color)', 
              borderRadius: 'var(--border-radius-lg)',
              backgroundColor: uploadStatus === 'uploading' ? 'var(--bg-hover)' : 'var(--bg-primary)',
              cursor: uploadStatus === 'uploading' ? 'wait' : 'pointer',
              transition: 'all 0.2s ease',
              textAlign: 'center'
            }}
            onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
            onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--border-color)'; }}
            onDrop={(e) => {
               e.preventDefault();
               e.currentTarget.style.borderColor = 'var(--border-color)';
               if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  handleFileUpload({ target: { files: e.dataTransfer.files } });
               }
            }}
          >
            <UploadCloud size={32} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <span style={{ fontWeight: 500, marginBottom: '0.5rem' }}>Click to upload or drag and drop</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CSV files only (Max 1000 rows)</span>
            
            <input 
              type="file" 
              accept=".csv" 
              style={{ display: 'none' }} 
              onChange={handleFileUpload}
              disabled={uploadStatus === 'uploading'}
            />
          </label>

          {/* Status Feedback */}
          {uploadStatus === 'success' && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#d1fae5', color: 'var(--color-success)', borderRadius: 'var(--border-radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
              <CheckCircle size={18} /> {uploadResult}
            </div>
          )}
          {uploadStatus === 'error' && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fee2e2', color: 'var(--color-danger)', borderRadius: 'var(--border-radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
               <AlertTriangle size={18} /> {uploadResult}
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default SettingsPage;
