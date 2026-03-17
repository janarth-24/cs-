import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, Tag } from 'lucide-react';

const mockMessages = [
  { id: 1, sender: 'Prof. Smith', role: 'teacher', content: 'Welcome to Advanced Math!', timestamp: '10:00 AM', tags: [] },
  { id: 2, sender: 'Alex Student', role: 'student', content: 'Here is the link to the study guide @important', timestamp: '10:05 AM', tags: ['important'] },
];

const ChatRoom = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState(mockMessages);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Regex parser for @tags
  const extractTags = (text) => {
    const regex = /(?:^|\s)(@\w+)/g;
    const matches = text.match(regex);
    return matches ? matches.map(m => m.trim().substring(1)) : []; // Remove the @ and trim
  };

  // Format message to highlight tags
  const renderMessageContent = (text) => {
    const parts = text.split(/(?:^|\s)(@\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('@')) {
        return (
          <span key={index} style={{ 
            color: 'var(--color-primary)', 
            fontWeight: 600, 
            backgroundColor: 'var(--color-primary-light)',
            padding: '0 0.25rem',
            borderRadius: 'var(--border-radius-sm)',
            cursor: 'pointer'
          }}>
            {part}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const tags = extractTags(inputText);
    
    const newMessage = {
      id: Date.now(),
      sender: user.name,
      role: user.role,
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      tags
    };

    setMessages([...messages, newMessage]);
    setInputText('');

    // Simulate backend Smart Auto-Save trigger
    if (tags.length > 0) {
      console.log(`[Backend Hook Fired]: Saved message ${newMessage.id} referencing tags:`, tags);
      // In production: api.post('/messages', newMessage) concurrently triggers `insert into saved_tags`
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', maxWidth: '900px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ margin: 0 }}>Class Discussion</h1>
          <p style={{ color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>Advanced Mathematics • Real-time Chat</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontSize: '0.875rem', fontWeight: 500 }}>
          <Tag size={16} />
          Use @tagging to auto-save important notes
        </div>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
        
        {/* Message Log */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg) => {
            const isMe = msg.sender === user?.name;
            return (
              <div key={msg.id} style={{ 
                alignSelf: isMe ? 'flex-end' : 'flex-start',
                maxWidth: '75%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: isMe ? 'flex-end' : 'flex-start'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                  {msg.sender} {msg.role === 'teacher' && <span style={{ backgroundColor: '#eef2ff', color: 'var(--color-primary)', padding: '0.1rem 0.3rem', borderRadius: '4px', marginLeft: '0.25rem' }}>Teacher</span>} • {msg.timestamp}
                </span>
                <div style={{ 
                  backgroundColor: isMe ? 'var(--color-primary)' : 'var(--bg-hover)',
                  color: isMe ? 'white' : 'var(--text-primary)',
                  padding: '0.75rem 1rem',
                  borderRadius: isMe ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  {isMe ? msg.content : renderMessageContent(msg.content)}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.75rem' }}>
            <input 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message... use @important to tag it"
              style={{
                flex: 1,
                padding: '0.875rem 1.25rem',
                borderRadius: '999px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                backgroundColor: 'var(--bg-primary)',
                fontSize: '0.875rem'
              }}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ borderRadius: '50%', width: '44px', height: '44px', padding: 0 }}
              disabled={!inputText.trim()}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

    </div>
  );
};

export default ChatRoom;
