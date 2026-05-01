import React from 'react';

function StatCard({ label, value, unit, color }) {
  return (
    <div style={{
      flex: 1,
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: '18px 24px',
      textAlign: 'center',
    }}>
      <div style={{
        fontSize: 11,
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: 'var(--text-secondary)',
        marginBottom: 8,
        fontWeight: 600,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 36,
        fontWeight: 700,
        color: color || 'var(--text-primary)',
        lineHeight: 1,
      }}>
        {value}<span style={{ fontSize: 16, color: 'var(--text-secondary)', marginLeft: 2 }}>{unit}</span>
      </div>
    </div>
  );
}

export default function LiveStats({ wpm, accuracy, timeLeft, mode, timeLimit, timeElapsed }) {
  const displayTime = mode === 'time' ? timeLeft : timeElapsed;
  const timeLabel = mode === 'time' ? 'TIME' : 'ELAPSED';

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <StatCard label="WPM" value={wpm} color={wpm > 60 ? 'var(--accent-pink)' : wpm > 30 ? 'var(--accent-cyan)' : 'var(--text-primary)'} />
      <StatCard label="ACC" value={accuracy} unit="%" color={accuracy === 100 ? 'var(--correct)' : accuracy < 85 ? 'var(--incorrect)' : 'var(--accent-cyan)'} />
      <StatCard label={timeLabel} value={displayTime} unit="s" />
    </div>
  );
}
