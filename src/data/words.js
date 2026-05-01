export const commonWords = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know",
  "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come",
  "its", "over", "think", "also", "back", "after", "use", "two", "how",
  "our", "work", "first", "well", "way", "even", "new", "want", "because",
  "any", "these", "give", "day", "most", "us", "great", "between", "need",
  "large", "often", "hand", "high", "place", "hold", "turn", "again",
  "off", "never", "last", "long", "little", "own", "right", "old", "too",
  "same", "tell", "does", "set", "three", "want", "air", "play", "small",
  "number", "end", "open", "seem", "together", "next", "white", "children",
  "begin", "got", "walk", "example", "ease", "paper", "always", "music",
  "those", "both", "mark", "often", "letter", "until", "mile", "river",
  "car", "feet", "care", "second", "book", "carry", "took", "science",
  "eat", "room", "friend", "began", "idea", "fish", "mountain", "stop",
  "once", "base", "hear", "horse", "cut", "sure", "watch", "color", "face",
  "wood", "main", "open", "seem", "together", "next", "white", "children"
];

export const quotes = [
  {
    text: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
    author: "Steve Jobs"
  },
  {
    text: "In the middle of every difficulty lies opportunity. Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop. Everything has beauty but not everyone sees it.",
    author: "Confucius"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams. Do not go where the path may lead.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "You miss one hundred percent of the shots you never take. Believe you can and you're halfway there.",
    author: "Wayne Gretzky"
  },
  {
    text: "Whether you think you can or you think you cannot, you are right. Logic will get you from A to B but imagination will take you everywhere.",
    author: "Henry Ford"
  },
  {
    text: "Two roads diverged in a wood and I took the one less traveled by and that has made all the difference in my life.",
    author: "Robert Frost"
  },
  {
    text: "Life is what happens to you while you're busy making other plans. In the end it's not the years in your life that count.",
    author: "John Lennon"
  }
];

export const codeSnippets = [
  {
    lang: "JavaScript",
    text: "const fibonacci = (n) => n <= 1 ? n : fibonacci(n - 1) + fibonacci(n - 2); console.log(fibonacci(10));"
  },
  {
    lang: "Python",
    text: "def quicksort(arr): return [] if not arr else quicksort([x for x in arr[1:] if x <= arr[0]]) + [arr[0]] + quicksort([x for x in arr[1:] if x > arr[0]])"
  },
  {
    lang: "JavaScript",
    text: "async function fetchData(url) { try { const response = await fetch(url); const data = await response.json(); return data; } catch (error) { console.error(error); } }"
  },
  {
    lang: "Python",
    text: "class Node: def __init__(self, val): self.val = val; self.next = None; class LinkedList: def __init__(self): self.head = None"
  },
  {
    lang: "JavaScript",
    text: "const debounce = (func, wait) => { let timeout; return function executedFunction(...args) { const later = () => { clearTimeout(timeout); func(...args); }; clearTimeout(timeout); timeout = setTimeout(later, wait); }; };"
  }
];

export function generateWords(count = 50) {
  const words = [];
  for (let i = 0; i < count; i++) {
    words.push(commonWords[Math.floor(Math.random() * commonWords.length)]);
  }
  return words.join(' ');
}

export function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export function getRandomCode() {
  return codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
}
