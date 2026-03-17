import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, MessageSquare, Video, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Subjects', path: '/subjects', icon: <BookOpen size={20} /> },
    { name: 'Assignments', path: '/assignments', icon: <ClipboardList size={20} /> },
    { name: 'Messages', path: '/messages', icon: <MessageSquare size={20} /> },
    { name: 'Live Class', path: '/live', icon: <Video size={20} /> },
  ];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      backgroundColor: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10
    }}>
      <div style={{ 
        height: 'var(--header-height)', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 1.5rem',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          backgroundColor: 'var(--color-primary)', 
          borderRadius: 'var(--border-radius-sm)',
          marginRight: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          Z
        </div>
        <h2 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--text-primary)' }}>Zinnax</h2>
      </div>

      <nav style={{ flex: 1, padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <p style={{ 
          fontSize: '0.75rem', 
          textTransform: 'uppercase', 
          color: 'var(--text-muted)',
          fontWeight: 600,
          paddingLeft: '0.5rem',
          marginBottom: '0.5rem'
        }}>
          Menu
        </p>
        
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--border-radius-md)',
              color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
              backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
              fontWeight: isActive ? 600 : 500,
              transition: 'all 0.2s ease'
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
         <NavLink
            to="/settings"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--border-radius-md)',
              color: 'var(--text-secondary)',
              fontWeight: 500,
              transition: 'all 0.2s ease'
            }}
          >
            <Settings size={20} />
            Settings
          </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
