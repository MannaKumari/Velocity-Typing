import React from 'react';
import { THEMES } from '../utils/themes.js';

const FONT_SIZES = [
  { id: 'sm', label: 'Small',  px: 17 },
  { id: 'md', label: 'Medium', px: 22 },
  { id: 'lg', label: 'Large',  px: 28 },
];

export default function SettingsPage({ settings, onSettingsChange, onClearHistory, cleared }) {
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 6 }}>
          Settings
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>Customize your typing experience</p>
      </div>

      {/* Theme */}
      <Section title="Theme" desc="Choose your color palette — applies instantly">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {Object.entries(THEMES).map(([id, theme]) => {
            const isActive = settings.theme === id;
            return (
              <button
                key={id}
                onClick={() => onSettingsChange({ ...settings, theme: id })}
                style={{
                  background: isActive ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                  border: `2px solid ${isActive ? 'var(--accent-pink)' : 'var(--border)'}`,
                  borderRadius: 12,
                  padding: '12px 18px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  minWidth: 110,
                  outline: 'none',
                }}
              >
                <div style={{ display: 'flex', gap: 5 }}>
                  {theme.colors.map((c, i) => (
                    <div key={i} style={{
                      width: 16, height: 16, borderRadius: '50%',
                      background: c, border: '1px solid rgba(255,255,255,0.12)',
                    }} />
                  ))}
                </div>
                <span style={{
                  fontSize: 13,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: isActive ? 600 : 400,
                }}>
                  {theme.label}
                </span>
              </button>
            );
          })}
        </div>
      </Section>

      {/* Font Size */}
      <Section title="Typing Font Size" desc="Changes the size of text in the typing area">
        <div style={{ display: 'flex', gap: 10 }}>
          {FONT_SIZES.map(f => {
            const isActive = settings.fontSize === f.id;
            return (
              <button
                key={f.id}
                onClick={() => onSettingsChange({ ...settings, fontSize: f.id })}
                style={{
                  background: isActive
                    ? 'linear-gradient(135deg, var(--grad-a), var(--grad-b))'
                    : 'var(--bg-card)',
                  border: `1px solid ${isActive ? 'transparent' : 'var(--border)'}`,
                  borderRadius: 10,
                  padding: '10px 26px',
                  cursor: 'pointer',
                  color: isActive ? '#fff' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)',
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.2s',
                  outline: 'none',
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
          Current: {FONT_SIZES.find(f => f.id === settings.fontSize)?.px}px
        </p>
      </Section>

      {/* Live WPM */}
      <Section title="Live WPM Counter" desc="Show or hide WPM / accuracy stats while typing">
        <Toggle
          value={settings.liveWpm}
          onChange={v => onSettingsChange({ ...settings, liveWpm: v })}
          label={settings.liveWpm ? 'Visible' : 'Hidden'}
        />
      </Section>

      {/* Clear History */}
      <Section title="Test History" desc="Delete all your saved test results permanently">
        <button
          onClick={onClearHistory}
          style={{
            background: cleared ? 'rgba(6,214,160,0.12)' : 'rgba(247,37,133,0.08)',
            border: `1px solid ${cleared ? 'rgba(6,214,160,0.4)' : 'rgba(247,37,133,0.3)'}`,
            borderRadius: 10,
            padding: '10px 26px',
            color: cleared ? 'var(--accent-green)' : 'var(--accent-pink)',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            fontWeight: 500,
            transition: 'all 0.2s',
            outline: 'none',
          }}
        >
          {cleared ? 'Cleared successfully!' : 'Clear All History'}
        </button>
      </Section>
    </div>
  );
}

function Section({ title, desc, children }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 16,
      padding: '24px 28px',
      marginBottom: 16,
    }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 17,
        marginBottom: 4,
        color: 'var(--text-primary)',
      }}>
        {title}
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 18 }}>{desc}</p>
      {children}
    </div>
  );
}

function Toggle({ value, onChange, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div
        onClick={() => onChange(!value)}
        style={{
          width: 50, height: 27, borderRadius: 14,
          background: value
            ? 'linear-gradient(135deg, var(--grad-a), var(--grad-b))'
            : 'var(--bg-secondary)',
          border: `1px solid ${value ? 'transparent' : 'var(--border)'}`,
          cursor: 'pointer',
          position: 'relative',
          transition: 'all 0.25s',
          flexShrink: 0,
        }}
      >
        <div style={{
          position: 'absolute',
          top: 4,
          left: value ? 26 : 4,
          width: 17, height: 17,
          borderRadius: '50%',
          background: '#fff',
          transition: 'left 0.25s',
          boxShadow: '0 2px 6px rgba(0,0,0,0.35)',
        }} />
      </div>
      <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{label}</span>
    </div>
  );
}
