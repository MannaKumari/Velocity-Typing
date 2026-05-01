import React from 'react';
import { getKeyboardHeatmap } from '../utils/grading.js';

const KEYBOARD_ROWS = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m'],
];

const LEVEL_COLORS = {
  0: { bg: 'rgba(247,37,133,0.25)', border: 'rgba(247,37,133,0.5)', text: '#f72585' },
  1: { bg: 'rgba(255,107,53,0.2)', border: 'rgba(255,107,53,0.4)', text: '#ff9f1c' },
  2: { bg: 'rgba(76,201,240,0.15)', border: 'rgba(76,201,240,0.35)', text: '#4cc9f0' },
  3: { bg: 'rgba(6,214,160,0.2)', border: 'rgba(6,214,160,0.45)', text: '#06d6a0' },
  null: { bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.08)', text: '#3a3a55' },
};

export default function KeyboardHeatmap({ keyErrors, keyCorrect }) {
  const heatmap = getKeyboardHeatmap(keyErrors, keyCorrect);
  const keyMap = Object.fromEntries(heatmap.map(k => [k.key, k]));

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 16,
      padding: '28px 32px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18 }}>
          Keyboard Heatmap
        </h3>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-secondary)' }}>
          {[
            { color: "#f72585", label: "Poor" },
            { color: '#ff9f1c', label: 'Weak' },
            { color: '#4cc9f0', label: 'Good' },
            { color: '#06d6a0', label: 'Great' },
          ].map(({ color, label }) => (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, display: 'inline-block' }} />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        {KEYBOARD_ROWS.map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 8 }}>
            {row.map(key => {
              const data = keyMap[key];
              const level = data?.total > 0 ? data.level : null;
              const colors = LEVEL_COLORS[level];

              return (
                <div
                  key={key}
                  title={data?.total > 0 ? `${key.toUpperCase()}: ${data.accuracy}% accuracy (${data.total} hits)` : key.toUpperCase()}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'default',
                    transition: 'all 0.2s',
                    position: 'relative',
                  }}
                >
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: 14,
                    color: colors.text,
                    textTransform: 'uppercase',
                  }}>
                    {key}
                  </span>
                  {data?.total > 0 && (
                    <span style={{
                      fontSize: 8,
                      color: colors.text,
                      opacity: 0.7,
                    }}>
                      {data.accuracy}%
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
