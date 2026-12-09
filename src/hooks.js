import { useState, useEffect } from 'react';

// Typing effect: types and deletes each word in a loop.
export function useTyping(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), 900);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIndex((index + 1) % words.length);
        }
      }
    }, deleting ? 50 : 110);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

// Counts from 0 to target once `run` becomes true.
export function useCounter(target, run) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    let current = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setValue(Math.floor(current));
    }, 25);
    return () => clearInterval(timer);
  }, [run, target]);

  return value;
}
