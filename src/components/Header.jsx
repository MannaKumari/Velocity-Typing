import React from 'react';

const NAV_ITEMS = [
  { id: 'home',     label: 'Home'     },
  { id: 'stats',    label: 'Stats'    },
  { id: 'settings', label: 'Settings' },
];

export default function Header({ activePage, onNavigate }) {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '18px 40px',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      background: 'rgba(10,10,15,0.88)',
      backdropFilter: 'blur(18px)',
      zIndex: 100,
    }}>
      {/* Logo */}
      <div
        onClick={() => onNavigate('home')}
        style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
      >
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'linear-gradient(135deg, var(--grad-a), var(--grad-b))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          flexShrink: 0,
        }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="14" rx="2" stroke="white" strokeWidth="1.8"/>
            <path d="M6 10h2M10 10h2M14 10h2M18 10h.01M6 14h2M10 14h6"
              stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 22,
            background: 'linear-gradient(90deg, var(--grad-a), var(--accent-cyan))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px',
          }}>
            Velocity
          </div>
          <div style={{
            fontSize: 9, letterSpacing: '3px',
            color: 'var(--text-secondary)',
            fontWeight: 600, textTransform: 'uppercase',
          }}>
            Typing Speed Test
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{
        display: 'flex', gap: 4,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12, padding: 4,
      }}>
        {NAV_ITEMS.map(item => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                padding: '8px 20px',
                borderRadius: 9,
                fontSize: 14,
                fontFamily: 'var(--font-body)',
                fontWeight: isActive ? 600 : 400,
                background: isActive
                  ? 'linear-gradient(135deg, var(--grad-a), var(--grad-b))'
                  : 'transparent',
                color: isActive ? '#fff' : 'var(--text-secondary)',
                boxShadow: isActive ? '0 4px 14px rgba(0,0,0,0.3)' : 'none',
                transition: 'all 0.2s',
                cursor: 'pointer',
                border: 'none',
                outline: 'none',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
