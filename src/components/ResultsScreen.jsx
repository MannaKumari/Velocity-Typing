import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { calculateGrade, generateAdvice, formatTime } from '../utils/grading.js';
import KeyboardHeatmap from './KeyboardHeatmap.jsx';

function StatBig({ label, value, color }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      padding: '20px 24px',
      flex: 1,
      minWidth: 120,
    }}>
      <div style={{
        fontSize: 11, letterSpacing: '2px', color: 'var(--text-secondary)',
        textTransform: 'uppercase', fontWeight: 600, marginBottom: 8,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 38, fontWeight: 700,
        color: color || 'var(--text-primary)', lineHeight: 1,
      }}>
        {value}
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-secondary)', border: '1px solid var(--border-bright)',
        borderRadius: 8, padding: '10px 14px', fontSize: 13, fontFamily: 'var(--font-mono)',
      }}>
        <div style={{ color: 'var(--text-secondary)' }}>t: {label}s</div>
        <div style={{ color: '#b48eff', fontWeight: 700 }}>{payload[0].value} WPM</div>
      </div>
    );
  }
  return null;
};

const PRIORITY_STYLE = {
  high:   { bg: 'rgba(247,37,133,0.06)',  border: 'rgba(247,37,133,0.2)',  tagBg: 'rgba(247,37,133,0.18)', tagColor: '#f72585' },
  medium: { bg: 'rgba(76,201,240,0.06)',  border: 'rgba(76,201,240,0.15)', tagBg: 'rgba(76,201,240,0.15)',  tagColor: '#4cc9f0' },
  low:    { bg: 'rgba(255,255,255,0.025)', border: 'var(--border)',          tagBg: 'rgba(255,255,255,0.08)', tagColor: 'var(--text-secondary)' },
};

export default function ResultsScreen({ results, mode, onRetry }) {
  if (!results) return null;

  const {
    wpm, accuracy, errorCount, correctCount,
    wpmHistory, keyErrors, keyCorrect, timeSpent,
  } = results;

  const grade   = calculateGrade(wpm, accuracy);
  const advice  = generateAdvice({
    wpm, accuracy,
    errorKeys: Object.keys(keyErrors).filter(k => keyErrors[k] > 0),
    mode,
    timeSpent,
  });

  const rawWpm = Math.round((correctCount + errorCount) / 5 / Math.max(timeSpent / 60, 0.01));

  return (
    <div style={{ animation: 'scaleIn 0.45s ease' }}>

      {/* Grade Banner */}
      <div style={{
        background: `linear-gradient(135deg, ${grade.color}16, ${grade.color}06)`,
        border: `1px solid ${grade.color}38`,
        borderRadius: 20,
        padding: '32px 40px',
        marginBottom: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{
            fontSize: 11, letterSpacing: '3px', color: 'var(--text-secondary)',
            textTransform: 'uppercase', marginBottom: 8,
          }}>
            Test Complete
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 800, marginBottom: 4 }}>
            {grade.label}
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
            {grade.description}
          </div>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 88,
          fontWeight: 800,
          color: grade.color,
          lineHeight: 1,
          textShadow: `0 0 50px ${grade.color}55`,
          minWidth: 110,
          textAlign: 'center',
        }}>
          {grade.grade}
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <StatBig label="WPM"      value={wpm}                                   color="var(--accent-pink)" />
        <StatBig label="Accuracy" value={`${accuracy}%`}                        color="var(--accent-cyan)" />
        <StatBig label="Raw"      value={rawWpm}                                 color="var(--accent-pink)" />
        <StatBig label="Chars"    value={`${correctCount}/${correctCount + errorCount}`} color="var(--accent-green)" />
        <StatBig label="Time"     value={formatTime(timeSpent)}                  color="var(--text-primary)" />
      </div>

      {/* Speed Over Time */}
      {wpmHistory.length > 2 && (
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '28px 32px', marginBottom: 20,
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
            Speed Over Time
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={wpmHistory} margin={{ top: 5, right: 10, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#b48eff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#b48eff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <YAxis               stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="wpm" stroke="#b48eff" strokeWidth={2.5} fill="url(#wpmGradient)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Keyboard Heatmap */}
      <div style={{ marginBottom: 20 }}>
        <KeyboardHeatmap keyErrors={keyErrors} keyCorrect={keyCorrect} />
      </div>

      {/* Advice */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 16, padding: '28px 32px', marginBottom: 28,
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 20 }}>
          Performance Analysis
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {advice.map((item, i) => {
            const s = PRIORITY_STYLE[item.priority];
            return (
              <div key={i} style={{
                background: s.bg,
                border: `1px solid ${s.border}`,
                borderRadius: 12,
                padding: '16px 20px',
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
                animation: `slideIn 0.3s ease ${i * 0.08}s both`,
              }}>
                <span style={{
                  background: s.tagBg,
                  color: s.tagColor,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  padding: '3px 9px',
                  borderRadius: 20,
                  whiteSpace: 'nowrap',
                  marginTop: 2,
                  flexShrink: 0,
                }}>
                  {item.tag}
                </span>
                <div>
                  <div style={{
                    fontWeight: 600, marginBottom: 5,
                    color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 15,
                  }}>
                    {item.title}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.65 }}>
                    {item.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Retry */}
      <div style={{ textAlign: 'center' }}>
        <button
          onClick={onRetry}
          style={{
            background: 'linear-gradient(135deg, #f72585, #7b2d8b)',
            color: '#fff',
            padding: '14px 44px',
            borderRadius: 12,
            fontSize: 16,
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            boxShadow: '0 6px 28px rgba(247,37,133,0.35)',
            transition: 'all 0.2s',
            letterSpacing: '0.5px',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 36px rgba(247,37,133,0.45)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(247,37,133,0.35)'; }}
        >
          Try Again
        </button>
        <div style={{ marginTop: 12, fontSize: 13, color: 'var(--text-secondary)' }}>
          or press{' '}
          <kbd style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 4, padding: '2px 7px',
            fontFamily: 'var(--font-mono)', fontSize: 11,
          }}>
            Tab
          </kbd>
          {' '}to restart
        </div>
      </div>
    </div>
  );
}
