import React from 'react';

/** Convierte `código` en línea y **negrita** en elementos React. */
export function inline(text: string): React.ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((s, i) => {
    if (s.startsWith('`')) return <code key={i}>{s.slice(1, -1)}</code>;
    if (s.startsWith('**')) return <strong key={i}>{s.slice(2, -2)}</strong>;
    return <React.Fragment key={i}>{s}</React.Fragment>;
  });
}
