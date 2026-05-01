import React, { useRef, useEffect, useCallback } from 'react';

export default function TypingArea({ text, typed, started, finished, onInput, mode, fontSize }) {
  const inputRef = useRef(null);
  const displayRef = useRef(null);

  useEffect(() => {
    if (!finished) inputRef.current?.focus();
  }, [finished]);

  useEffect(() => {
    if (displayRef.current) {
      const cursor = displayRef.current.querySelector('.cursor-char');
      if (cursor) cursor.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }, [typed]);

  const renderText = useCallback(() => {
    return text.split('').map((char, i) => {
      let className = '';
      let style = {};

      if (i < typed.length) {
        if (typed[i] === char) {
          style.color = 'var(--correct)';
        } else {
          style.color = 'var(--incorrect)';
          style.background = 'rgba(247,37,133,0.15)';
          style.borderRadius = '3px';
        }
      } else if (i === typed.length) {
        className = 'cursor-char';
        style.borderLeft = '2px solid var(--cursor)';
        style.color = 'var(--text-primary)';
      } else {
        style.color = 'var(--text-muted)';
      }

      return (
        <span key={i} className={className} style={style}>
          {char === ' ' && i < typed.length && typed[i] !== ' ' ? '·' : char}
        </span>
      );
    });
  }, [text, typed]);

  // font size: use prop (set by settings), fallback by mode
  const resolvedSize = fontSize || (mode === 'code' ? 16 : 22);

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      style={{
        position: 'relative',
        background: 'var(--bg-card)',
        border: `1px solid ${started ? 'var(--border-bright)' : 'var(--border)'}`,
        borderRadius: 16,
        padding: '36px 40px',
        cursor: 'text',
        minHeight: 200,
        transition: 'border-color 0.2s',
      }}
    >
      {!started && !finished && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-bright)',
          borderRadius: 8,
          padding: '6px 14px',
          fontSize: 12,
          color: 'var(--text-secondary)',
          whiteSpace: 'nowrap',
          zIndex: 10,
          pointerEvents: 'none',
        }}>
          Click here and start typing
        </div>
      )}

      <div
        ref={displayRef}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: resolvedSize,
          lineHeight: 1.85,
          letterSpacing: mode === 'code' ? '0.01em' : '0.03em',
          userSelect: 'none',
          maxHeight: 240,
          overflow: 'hidden',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {renderText()}
      </div>

      <input
        ref={inputRef}
        value={typed}
        onChange={e => onInput(e.target.value)}
        disabled={finished}
        style={{
          position: 'absolute',
          opacity: 0,
          top: 0, left: 0,
          width: '100%', height: '100%',
          cursor: 'text',
          caretColor: 'transparent',
        }}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />
    </div>
  );
}
