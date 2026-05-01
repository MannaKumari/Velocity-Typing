import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from 'recharts';

export default function StatsPage({ history }) {
  if (!history || history.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 20,
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px', fontSize: 32,
        }}>
          📊
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
          No Stats Yet
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
          Complete a typing test to see your performance history here.
        </p>
      </div>
    );
  }

  const best    = Math.max(...history.map(h => h.wpm));
  const avg     = Math.round(history.reduce((a, b) => a + b.wpm, 0) / history.length);
  const bestAcc = Math.max(...history.map(h => h.accuracy));
  const avgAcc  = Math.round(history.reduce((a, b) => a + b.accuracy, 0) / history.length);
  const totalTests = history.length;
  const totalTime  = history.reduce((a, b) => a + (b.timeSpent || 0), 0);

  const chartData = history.slice(-20).map((h, i) => ({
    test: `#${history.length - Math.min(20, history.length) + i + 1}`,
    wpm: h.wpm,
    accuracy: h.accuracy,
  }));

  const modeCount = history.reduce((acc, h) => {
    acc[h.mode] = (acc[h.mode] || 0) + 1;
    return acc;
  }, {});
  const modeData = Object.entries(modeCount).map(([mode, count]) => ({ mode, count }));

  const summaryCards = [
    { label: 'Best WPM',       value: best,                   color: 'var(--accent-pink)' },
    { label: 'Avg WPM',        value: avg,                    color: 'var(--accent-cyan)' },
    { label: 'Best Accuracy',  value: `${bestAcc}%`,          color: 'var(--accent-green)' },
    { label: 'Avg Accuracy',   value: `${avgAcc}%`,           color: 'var(--accent-cyan)' },
    { label: 'Total Tests',    value: totalTests,             color: 'var(--accent-yellow)' },
    { label: 'Time Practiced', value: `${Math.round(totalTime / 60)}m`, color: 'var(--text-primary)' },
  ];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 36 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, marginBottom: 6 }}>
          Your Statistics
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>Track your progress over time</p>
      </div>

      {/* Summary */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: 14, marginBottom: 28,
      }}>
        {summaryCards.map(card => (
          <div key={card.label} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '20px 18px',
          }}>
            <div style={{
              fontSize: 10, color: 'var(--text-secondary)',
              textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: 8,
            }}>
              {card.label}
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 700, color: card.color,
            }}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {/* WPM chart */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 16, padding: '28px 32px', marginBottom: 20,
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
          WPM Progress
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="wpmGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f72585" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f72585" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="test" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
            <YAxis               stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-bright)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 13 }} />
            <Area type="monotone" dataKey="wpm" stroke="#f72585" strokeWidth={2.5} fill="url(#wpmGrad2)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Accuracy chart */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 16, padding: '28px 32px', marginBottom: 20,
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
          Accuracy Progress
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#4cc9f0" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4cc9f0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="test"           stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
            <YAxis domain={[75, 100]}       stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-bright)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 13 }} />
            <Area type="monotone" dataKey="accuracy" stroke="#4cc9f0" strokeWidth={2.5} fill="url(#accGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '28px 24px',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
            Tests by Mode
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={modeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="mode" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <YAxis               tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-bright)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" fill="#7b2d8b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '28px 24px',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
            Recent Tests
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 180, overflowY: 'auto' }}>
            {history.slice(-10).reverse().map((h, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 8, fontSize: 13,
              }}>
                <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase' }}>
                  {h.mode}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-pink)', fontWeight: 700 }}>
                  {h.wpm} WPM
                </span>
                <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                  {h.accuracy}%
                </span>
                <span style={{ color: h.gradeColor || 'var(--accent-yellow)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                  {h.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
