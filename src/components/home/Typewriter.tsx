'use client';

import { useEffect, useState } from 'react';

const roles = [
  'Software Architect',
  'Fullstack Developer',
  'Mobile Developer',
  'JavaScript Developer',
];

export function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const nextText = currentRole.slice(0, text.length + 1);
          setText(nextText);

          if (nextText === currentRole) {
            setTimeout(() => setDeleting(true), 1400);
          }
        } else {
          const nextText = currentRole.slice(0, text.length - 1);
          setText(nextText);

          if (!nextText) {
            setDeleting(false);
            setRoleIndex((index) => (index + 1) % roles.length);
          }
        }
      },
      deleting ? 45 : 85,
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <div className="typewriter-text-gradient mt-2 min-h-[1.2em] font-[family-name:var(--font-space-mono)] text-3xl font-bold tracking-[-0.04em] md:text-4xl lg:text-5xl">
      {text}
      <span className="ml-1 animate-pulse">_</span>
    </div>
  );
}

export default Typewriter;