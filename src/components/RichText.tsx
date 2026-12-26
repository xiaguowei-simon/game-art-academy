import React from 'react';

export const RichText: React.FC<{ text: string; className?: string }> = ({ text, className = 'prose-body' }) => {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className={className}>
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
  );
};
