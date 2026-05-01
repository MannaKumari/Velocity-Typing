import React from 'react';

const MODES = [
  { id: 'time', icon: '⏱', label: 'Time' },
  { id: 'words', icon: '#', label: 'Words' },
  { id: 'quote', icon: '❝', label: 'Quote' },
  { id: 'code', icon: '</>', label: 'Code' },
];

const TIME_OPTIONS = [15, 30, 60, 120];
const WORD_OPTIONS = [10, 25, 50, 100];

export default function ModeSelector({ mode, timeLimit, onModeChange, onTimeLimitChange }) {
  const options = mode === 'words' ? WORD_OPTIONS : TIME_OPTIONS;
  const showOptions = mode === 'time' || mode === 'words';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      padding: '6px',
      width: 'fit-content',
      margin: '0 auto',
    }}>
      {MODES.map(m => (
        <button
          key={m.id}
          onClick={() => onModeChange(m.id)}
          style={{
            padding: '8px 18px',
            borderRadius: 10,
            fontSize: 14,
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            background: mode === m.id ? 'linear-gradient(135deg, #f72585, #7b2d8b)' : 'transparent',
            color: mode === m.id ? '#fff' : 'var(--text-secondary)',
            boxShadow: mode === m.id ? '0 4px 15px rgba(247,37,133,0.3)' : 'none',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span style={{ fontSize: 12 }}>{m.icon}</span>
          {m.label}
        </button>
      ))}

      {showOptions && (
        <>
          <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 4px' }} />
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => onTimeLimitChange(opt)}
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                fontSize: 14,
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                background: timeLimit === opt ? 'var(--accent-cyan)' : 'transparent',
                color: timeLimit === opt ? '#000' : 'var(--text-secondary)',
                transition: 'all 0.2s',
              }}
            >
              {opt}
            </button>
          ))}
        </>
      )}
    </div>
  );
}
