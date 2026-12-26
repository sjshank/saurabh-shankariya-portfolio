'use client';

import { useEffect, useRef, useState } from 'react';

const TICK_MS = 20;
const TOKENS_PER_TICK = 2;

export const useTokenStream = () => {
  const [text, setText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = (source: string) => {
    clearInterval(timer.current);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(source);
      setIsStreaming(false);
      return;
    }

    const tokens = source.split(/(\s+)/);
    let count = 0;
    setText('');
    setIsStreaming(true);

    timer.current = setInterval(() => {
      count += TOKENS_PER_TICK;
      setText(tokens.slice(0, count).join(''));
      if (count >= tokens.length) {
        setIsStreaming(false);
        clearInterval(timer.current);
      }
    }, TICK_MS);
  };

  return { text, isStreaming, start };
};
