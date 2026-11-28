import React from 'react';

function Card({ className = '', children, interactive = false }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface shadow-card ${interactive ? 'interactive-card' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
