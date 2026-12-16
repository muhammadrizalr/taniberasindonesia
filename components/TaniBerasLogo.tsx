import React from 'react';

interface TaniBerasLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function TaniBerasLogo({
  variant = 'dark',
  className = '',
}: TaniBerasLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#173D2B]';
  const circleBg = variant === 'light' ? '#FFFFFF' : '#173D2B';
  const grainFill = variant === 'light' ? '#173D2B' : '#FFFFFF';
  const leafFill = variant === 'light' ? '#4D8B43' : '#8BC34A';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="18" fill={circleBg} />
        {/* Terraced paddy contour arc */}
        <path
          d="M8.5 24.5C12.2 21.8 23.8 21.8 27.5 24.5"
          stroke={leafFill}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Rice leaf */}
        <path
          d="M17.5 22.5C12.5 20.5 10.5 15.5 11.5 10.5C15.5 11.5 18 15 17.8 21"
          fill={leafFill}
        />
        {/* Rice grain */}
        <path
          d="M19.5 8.5C22.2 10.2 23.8 13.4 23.2 17C22.7 19.6 20.8 21.5 18.8 22C17.4 19.6 17.2 16 18 12.8C18.4 11 18.9 9.6 19.5 8.5Z"
          fill={grainFill}
        />
      </svg>
      <span className={`text-lg font-bold tracking-tight ${textColor}`}>
        TaniBeras
      </span>
    </span>
  );
}
