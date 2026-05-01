import React, { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import ModeSelector from './components/ModeSelector.jsx';
import LiveStats from './components/LiveStats.jsx';
import TypingArea from './components/TypingArea.jsx';
import ResultsScreen from './components/ResultsScreen.jsx';
import StatsPage from './components/StatsPage.jsx';
import SettingsPage from './components/SettingsPage.jsx';
import { useTypingTest } from './hooks/useTypingTest.js';
import { calculateGrade } from './utils/grading.js';
import { applyTheme } from './utils/themes.js';

const FONT_SIZE_MAP = { sm: 17, md: 22, lg: 28 };

const DEFAULT_SETTINGS = {
  theme: 'default',
  fontSize: 'md',
  liveWpm: true,
};

function loadFromStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
}

function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export default function App() {
  const [page, setPage] = useState('home');
  const [mode, setMode] = useState('time');
  const [timeLimit, setTimeLimit] = useState(30);
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [history, setHistory] = useState(() => loadFromStorage('vt_history', []));
  const [settings, setSettings] = useState(() => loadFromStorage('vt_settings', DEFAULT_SETTINGS));
  const [cleared, setCleared] = useState(false);

  // Apply theme whenever it changes
  useEffect(() => {
    applyTheme(settings.theme);
  }, [settings.theme]);

  // Apply theme on first mount too
  useEffect(() => {
    applyTheme(settings.theme);
  }, []);

  const handleComplete = useCallback((stats) => {
    const grade = calculateGrade(stats.wpm, stats.accuracy);
    const entry = { ...stats, mode, grade: grade.grade, gradeColor: grade.color, date: Date.now() };
    setResults(entry);
    setShowResults(true);
    setHistory(prev => {
      const updated = [...prev, entry];
      saveToStorage('vt_history', updated);
      return updated;
    });
  }, [mode]);

  const {
    text, typed, started, finished,
    timeLeft, timeElapsed, wpm, accuracy,
    handleInput, reset,
  } = useTypingTest({ mode, timeLimit, onComplete: handleComplete });

  const handleRetry = useCallback(() => {
    setShowResults(false);
    setResults(null);
    reset();
  }, [reset]);

  const handleModeChange = useCallback((newMode) => {
    setMode(newMode);
    setShowResults(false);
    setResults(null);
  }, []);

  const handleTimeLimitChange = useCallback((val) => {
    setTimeLimit(val);
    setShowResults(false);
    setResults(null);
  }, []);

  const handleNavigate = useCallback((p) => {
    setPage(p);
    if (p === 'home') {
      setShowResults(false);
      setResults(null);
      reset();
    }
  }, [reset]);

  const handleSettingsChange = useCallback((newSettings) => {
    setSettings(newSettings);
    saveToStorage('vt_settings', newSettings);
    applyTheme(newSettings.theme);
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    saveToStorage('vt_history', []);
    setCleared(true);
    setTimeout(() => setCleared(false), 2500);
  }, []);

  // Tab to restart on home page
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Tab' && page === 'home') {
        e.preventDefault();
        handleRetry();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRetry, page]);

  const typingFontSize = FONT_SIZE_MAP[settings.fontSize] || 22;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header activePage={page} onNavigate={handleNavigate} />

      <main style={{
        flex: 1,
        maxWidth: page === 'home' ? 900 : 860,
        width: '100%',
        margin: '0 auto',
        padding: '40px 24px 60px',
      }}>

        {/* ── HOME ── */}
        {page === 'home' && !showResults && (
          <>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(34px, 5.5vw, 58px)',
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 14,
                letterSpacing: '-1px',
              }}>
                How fast can you{' '}
                <span style={{
                  background: 'linear-gradient(90deg, var(--grad-a), var(--accent-cyan))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  type?
                </span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7 }}>
                Pick a mode and start typing. We'll measure your speed,<br />
                accuracy, and show your weak keys.
              </p>
            </div>

            <div style={{ marginBottom: 28 }}>
              <ModeSelector
                mode={mode}
                timeLimit={timeLimit}
                onModeChange={handleModeChange}
                onTimeLimitChange={handleTimeLimitChange}
              />
            </div>

            {settings.liveWpm && (
              <div style={{ marginBottom: 20 }}>
                <LiveStats
                  wpm={wpm}
                  accuracy={accuracy}
                  timeLeft={timeLeft}
                  timeElapsed={timeElapsed}
                  mode={mode}
                  timeLimit={timeLimit}
                />
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <TypingArea
                text={text}
                typed={typed}
                started={started}
                finished={finished}
                onInput={handleInput}
                mode={mode}
                fontSize={typingFontSize}
              />
            </div>

            <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
              Press{' '}
              <kbd style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 4,
                padding: '2px 7px',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'var(--text-secondary)',
              }}>
                Tab
              </kbd>
              {' '}to restart
            </div>
          </>
        )}

        {/* ── RESULTS ── */}
        {page === 'home' && showResults && (
          <ResultsScreen results={results} mode={mode} onRetry={handleRetry} />
        )}

        {/* ── STATS ── */}
        {page === 'stats' && <StatsPage history={history} />}

        {/* ── SETTINGS ── */}
        {page === 'settings' && (
          <SettingsPage
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onClearHistory={handleClearHistory}
            cleared={cleared}
          />
        )}
      </main>
    </div>
  );
}
