import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#$%*+';

export function ScrambleText({ text = '', className = '', triggerOnHover = true }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const runScramble = () => {
    if (!text) return;
    let iteration = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      iteration += 0.55;
      if (iteration >= text.length) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 26);
  };

  useEffect(() => {
    setDisplay(text);
    const delay = setTimeout(runScramble, 350);
    return () => {
      clearTimeout(delay);
      clearInterval(timerRef.current);
    };
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
    >
      {display}
    </span>
  );
}
