interface JmeaMarkProps {
  size?: number;
  className?: string;
}

export function JmeaMark({ size = 20, className = '' }: JmeaMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left purple square */}
      <rect x="2" y="2" width="9" height="9" rx="1.2" fill="#5b3cc4" />
      {/* Top-right orange square */}
      <rect x="13" y="2" width="9" height="9" rx="1.2" fill="#ef6c22" />
      {/* Bottom-left teal square */}
      <rect x="2" y="13" width="9" height="9" rx="1.2" fill="#149e96" />
      {/* Bottom-right blue triangle */}
      <path d="M13 13H22V22L13 13Z" fill="#2563eb" />
    </svg>
  );
}
