interface OrnamentalDividerProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export function OrnamentalDivider({
  theme = 'light',
  className = '',
}: OrnamentalDividerProps) {
  const lineColor = theme === 'dark' ? 'bg-gold/40' : 'bg-gold-dark/35';
  const strokeColor = theme === 'dark' ? '#D5AD66' : '#A67E3B';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M14 2C15.8 5.4 17.6 7.8 21 9C17.6 10.2 15.8 12.6 14 16C12.2 12.6 10.4 10.2 7 9C10.4 7.8 12.2 5.4 14 2Z"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
        <circle cx="14" cy="9" r="2" fill={strokeColor} />
        <circle cx="3" cy="9" r="1.2" fill={strokeColor} opacity="0.7" />
        <circle cx="25" cy="9" r="1.2" fill={strokeColor} opacity="0.7" />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineColor}`} />
    </div>
  );
}
