export function calculateGrade(wpm, accuracy) {
  const score = wpm * (accuracy / 100);

  if (score >= 120) return { grade: 'S',  label: 'Legendary',    color: '#ffd166', description: "You type faster than 99% of people!" };
  if (score >= 90)  return { grade: 'A+', label: 'Expert',       color: '#06d6a0', description: "Exceptional speed and accuracy!" };
  if (score >= 70)  return { grade: 'A',  label: 'Advanced',     color: '#4cc9f0', description: "Great performance. Keep it up!" };
  if (score >= 55)  return { grade: 'B+', label: 'Proficient',   color: '#7b2fff', description: "Above average. You're improving!" };
  if (score >= 40)  return { grade: 'B',  label: 'Intermediate', color: '#f72585', description: "Solid foundation. Keep practicing!" };
  if (score >= 28)  return { grade: 'C+', label: 'Developing',   color: '#ff6b35', description: "You're on the right track!" };
  if (score >= 18)  return { grade: 'C',  label: 'Beginner',     color: '#ff9f1c', description: "Good start! Consistency is key." };
  return              { grade: 'D',  label: 'Novice',       color: '#888',    description: "Keep practicing — everyone starts here!" };
}

export function generateAdvice(stats) {
  const { wpm, accuracy, errorKeys, mode } = stats;
  const advice = [];

  if (wpm < 20) {
    advice.push({
      tag: 'Tip',
      title: 'Focus on Accuracy First',
      body: 'Slow down intentionally. Type each character deliberately — speed will naturally follow once your fingers learn the key positions.',
      priority: 'high',
    });
  } else if (wpm < 40) {
    advice.push({
      tag: 'Tip',
      title: 'Build Muscle Memory',
      body: 'Practice the home row keys (ASDF JKL;) daily for 10 minutes. Your fingers should always return to this position between keystrokes.',
      priority: 'high',
    });
  } else if (wpm < 60) {
    advice.push({
      tag: 'Tip',
      title: 'Break the Speed Barrier',
      body: "You're in the learning plateau. Try typing ~10% faster than your comfort zone — it's uncomfortable at first but that's how growth happens.",
      priority: 'medium',
    });
  } else if (wpm < 80) {
    advice.push({
      tag: 'Tip',
      title: 'Refine Your Technique',
      body: 'At your level, technique matters more than practice time. Minimize finger travel by using the correct finger for every key.',
      priority: 'medium',
    });
  } else {
    advice.push({
      tag: 'Pro',
      title: 'Elite Territory',
      body: "You're already faster than 90% of people. To go further, focus on reducing hesitation on uncommon letter combinations like 'ph', 'wh', 'qu'.",
      priority: 'low',
    });
  }

  if (accuracy < 85) {
    advice.push({
      tag: 'Warning',
      title: 'Accuracy Needs Attention',
      body: 'Your accuracy is below 85%. Slow down by 20% until you consistently hit 95%+. Errors cost more time than slower accurate typing.',
      priority: 'high',
    });
  } else if (accuracy < 95) {
    advice.push({
      tag: 'Tip',
      title: 'Improve Accuracy',
      body: 'Aim for 98%+ accuracy. When you make an error, pause briefly and retype the correct key — this reinforces the right motor pattern.',
      priority: 'medium',
    });
  } else if (accuracy === 100) {
    advice.push({
      tag: 'Perfect',
      title: 'Perfect Accuracy!',
      body: 'Flawless execution. Now challenge yourself to maintain this accuracy at higher speeds.',
      priority: 'low',
    });
  }

  if (errorKeys && errorKeys.length > 0) {
    const keyList = errorKeys.slice(0, 5).map(k => `"${k}"`).join(', ');
    advice.push({
      tag: 'Weak Keys',
      title: 'Keys to Practice',
      body: `You made the most errors on: ${keyList}. Create a drill by typing words that heavily use these characters for 5 minutes daily.`,
      priority: 'high',
    });
  }

  if (mode === 'code') {
    advice.push({
      tag: 'Code',
      title: 'Code Typing Tip',
      body: 'Special characters like brackets, semicolons, and underscores are the biggest slowdown for developers. Practice reaching them without looking.',
      priority: 'medium',
    });
  }

  advice.push({
    tag: 'Habit',
    title: 'Ergonomics Matter',
    body: 'Keep your wrists flat, not bent upward. Elbows at roughly 90 degrees. Good posture prevents injury and improves long-term speed.',
    priority: 'low',
  });

  return advice.sort((a, b) => {
    const p = { high: 0, medium: 1, low: 2 };
    return p[a.priority] - p[b.priority];
  });
}

export function getKeyboardHeatmap(keyErrors, keyCorrect) {
  const allKeys = 'qwertyuiopasdfghjklzxcvbnm'.split('');
  return allKeys.map(key => {
    const errors = keyErrors[key] || 0;
    const correct = keyCorrect[key] || 0;
    const total = errors + correct;
    if (total === 0) return { key, level: null, accuracy: null };
    const acc = correct / total;
    let level;
    if (acc >= 0.95)      level = 3;
    else if (acc >= 0.8)  level = 2;
    else if (acc >= 0.6)  level = 1;
    else                  level = 0;
    return { key, level, accuracy: Math.round(acc * 100), total };
  });
}

export function formatTime(seconds) {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}
