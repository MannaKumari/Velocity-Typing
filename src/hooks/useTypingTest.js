import { useState, useEffect, useRef, useCallback } from 'react';
import { generateWords, getRandomQuote, getRandomCode } from '../data/words.js';

export function useTypingTest({ mode, timeLimit, onComplete }) {
  const [text, setText] = useState('');
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [wpmHistory, setWpmHistory] = useState([]);
  const [keyErrors, setKeyErrors] = useState({});
  const [keyCorrect, setKeyCorrect] = useState({});
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const timerRef = useRef(null);
  const wpmTimerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Generate text based on mode
  const generateText = useCallback(() => {
    if (mode === 'time' || mode === 'words') {
      return generateWords(mode === 'words' ? timeLimit : 80);
    } else if (mode === 'quote') {
      const q = getRandomQuote();
      return q.text;
    } else if (mode === 'code') {
      const c = getRandomCode();
      return c.text;
    }
    return generateWords(80);
  }, [mode, timeLimit]);

  // Reset test
  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(wpmTimerRef.current);
    setTyped('');
    setStarted(false);
    setFinished(false);
    setTimeLeft(timeLimit);
    setTimeElapsed(0);
    setWpmHistory([]);
    setKeyErrors({});
    setKeyCorrect({});
    setCurrentWordIndex(0);
    setErrorCount(0);
    setCorrectCount(0);
    startTimeRef.current = null;
    setText(generateText());
  }, [timeLimit, generateText]);

  useEffect(() => {
    reset();
  }, [mode, timeLimit]);

  // Start timer on first keystroke
  const startTimer = useCallback(() => {
    if (started) return;
    setStarted(true);
    startTimeRef.current = Date.now();

    if (mode === 'time') {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            clearInterval(wpmTimerRef.current);
            setFinished(true);
            return 0;
          }
          return prev - 1;
        });
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }

    // WPM tracking every second
    wpmTimerRef.current = setInterval(() => {
      setTimeElapsed(prev => {
        const elapsed = (Date.now() - startTimeRef.current) / 60000;
        if (elapsed > 0) {
          setTyped(currentTyped => {
            const words = currentTyped.trim().split(/\s+/).length;
            const currentWpm = Math.round(words / elapsed);
            setWpmHistory(h => [...h, { time: Math.round(prev + 1), wpm: currentWpm }]);
            return currentTyped;
          });
        }
        return prev;
      });
    }, 1000);
  }, [started, mode]);

  const handleInput = useCallback((value) => {
    if (finished) return;
    if (!started && value.length > 0) startTimer();

    const prev = typed;
    const newChar = value[value.length - 1];
    const position = value.length - 1;

    if (value.length > prev.length && newChar) {
      const expected = text[position];
      if (newChar === expected) {
        setCorrectCount(c => c + 1);
        setKeyCorrect(kc => ({ ...kc, [expected.toLowerCase()]: (kc[expected.toLowerCase()] || 0) + 1 }));
      } else {
        setErrorCount(e => e + 1);
        setKeyErrors(ke => ({ ...ke, [newChar.toLowerCase()]: (ke[newChar.toLowerCase()] || 0) + 1 }));
      }
    }

    setTyped(value);

    // Count current word
    const words = value.split(' ');
    setCurrentWordIndex(words.length - 1);

    // Check completion for non-time modes
    if (mode !== 'time' && value.length >= text.length) {
      clearInterval(timerRef.current);
      clearInterval(wpmTimerRef.current);
      setFinished(true);
    }
  }, [typed, text, finished, started, mode, startTimer]);

  // Calculate live stats
  const elapsed = startTimeRef.current ? (Date.now() - startTimeRef.current) / 60000 : 0;
  const wordsTyped = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  const wpm = elapsed > 0 ? Math.round(wordsTyped / elapsed) : 0;
  const totalChars = correctCount + errorCount;
  const accuracy = totalChars > 0 ? Math.round((correctCount / totalChars) * 100) : 100;

  // Notify parent when finished
  useEffect(() => {
    if (finished && onComplete) {
      const finalElapsed = startTimeRef.current ? Math.round((Date.now() - startTimeRef.current) / 1000) : timeElapsed;
      onComplete({
        wpm,
        accuracy,
        errorCount,
        correctCount,
        wpmHistory,
        keyErrors,
        keyCorrect,
        timeSpent: finalElapsed,
        charsTyped: typed.length,
        wordsTyped
      });
    }
  }, [finished]);

  return {
    text,
    typed,
    started,
    finished,
    timeLeft,
    timeElapsed,
    wpm,
    accuracy,
    wpmHistory,
    keyErrors,
    keyCorrect,
    currentWordIndex,
    errorCount,
    correctCount,
    handleInput,
    reset
  };
}
