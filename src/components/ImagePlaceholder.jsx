import { useState } from 'react';

export default function ImagePlaceholder({ src, alt, className = '', gradient = 'brown' }) {
  const [errored, setErrored] = useState(!src);

  const gradientClass =
    gradient === 'brown'
      ? 'bg-gradient-to-br from-brown/30 to-dark-brown/20'
      : 'bg-gradient-to-br from-beige to-cream';

  if (errored || !src) {
    return (
      <div
        className={`${gradientClass} flex items-center justify-center ${className}`}
        aria-hidden
      >
        <svg
          className="w-12 h-12 text-dark-brown/30"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h8v8H8V8zm1 1v6h6V9H9z" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setErrored(true)}
    />
  );
}
