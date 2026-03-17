import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import SubjectHub from './components/SubjectHub';
import AssignmentsPage from './components/AssignmentsPage';
import ChatRoom from './components/ChatRoom';
import SettingsPage from './components/SettingsPage';
import LiveClassRoom from './components/LiveClassRoom';
import { AuthProvider } from './context/AuthContext';
import './App.css';

// Layout wrapper
const AppLayout = ({ children }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: 'var(--sidebar-width)' }}>
        <Navbar />
        <main style={{ padding: '2rem', flex: 1, backgroundColor: 'var(--bg-primary)' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

// Placeholder Pages
const Dashboard = () => <div><h1>Dashboard</h1><p>Welcome to Zinnax Classroom</p></div>;

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/subjects" element={<SubjectHub />} />
            <Route path="/assignments" element={<AssignmentsPage />} />
            <Route path="/messages" element={<ChatRoom />} />
            <Route path="/live" element={<LiveClassRoom />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </AppLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;
