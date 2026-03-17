import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Video, Mic, MicOff, VideoOff, Maximize, PhoneOff, Users } from 'lucide-react';

const LiveClassRoom = () => {
  const { user } = useAuth();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [inSession, setInSession] = useState(false);

  // Mock connecting to WebRTC signaling server
  const handleJoin = () => {
    setInSession(true);
  };

  const handleLeave = () => {
    setInSession(false);
  };

  if (!inSession) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 120px)' }}>
        <div className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ width: '64px', height: '64px', backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
             <Video size={32} />
          </div>
          <h2 style={{ marginBottom: '0.5rem' }}>Advanced Math</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
             {user?.role === 'teacher' ? 'Start a new live session' : 'The teacher has not started the session yet.'}
          </p>
          
          <button 
             className="btn btn-primary" 
             style={{ width: '100%', padding: '0.75rem', fontSize: '1rem' }}
             onClick={handleJoin}
          >
             {user?.role === 'teacher' ? 'Initialize Session' : 'Wait for Host & Join'}
          </button>
        </div>
      </div>
    );
  }

  // Active Session UI
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', backgroundColor: 'var(--text-primary)', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden' }}>
      
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', zIndex: 10 }}>
        <div>
           <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Advanced Math • Live</h3>
           <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.8 }}>Prof. Smith</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <Users size={16} /> 24 present
           </div>
           <button style={{ color: 'white' }}><Maximize size={20} /></button>
        </div>
      </div>

      {/* Main Grid View */}
      <div style={{ flex: 1, padding: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem', position: 'relative' }}>
        
        {/* Main Speaker / Screen Share */}
        <div style={{ backgroundColor: '#1e293b', borderRadius: 'var(--border-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
           <p style={{ color: 'white', opacity: 0.5 }}>Teacher's Screen Link (WebRTC)</p>
           <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.875rem' }}>
             Prof. Smith (Host)
           </div>
        </div>

        {/* Self View (Student) */}
        {user?.role === 'student' && (
           <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', width: '200px', height: '150px', backgroundColor: '#334155', borderRadius: 'var(--border-radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}>
              {isVideoOff ? <VideoOff size={32} color="white" opacity={0.5} /> : <p style={{ color: 'white', opacity: 0.5 }}>Your Camera</p>}
           </div>
        )}
      </div>

      {/* Control Bar */}
      <div style={{ padding: '1rem', backgroundColor: 'var(--text-primary)', display: 'flex', justifyContent: 'center', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: isMuted ? 'var(--color-danger)' : 'rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
        >
          {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <button 
           onClick={() => setIsVideoOff(!isVideoOff)}
          style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: isVideoOff ? 'var(--color-danger)' : 'rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }}
        >
          {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
        </button>
        <button 
          onClick={handleLeave}
          style={{ width: '64px', height: '48px', borderRadius: '24px', backgroundColor: 'var(--color-danger)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: '2rem' }}
        >
          <PhoneOff size={20} />
        </button>
      </div>

    </div>
  );
};

export default LiveClassRoom;
