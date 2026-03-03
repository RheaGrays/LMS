'use client';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white' | 'muted';
  className?: string;
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 36,
};

const colorMap = {
  primary: 'var(--cjc-red)',
  white: '#ffffff',
  muted: 'var(--text-muted)',
};

export function Spinner({ size = 'md', color = 'primary', className = '' }: SpinnerProps) {
  const dimension = sizeMap[size];
  const strokeColor = colorMap[color];

  return (
    <svg
      className={`spinner ${className}`}
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      style={{
        animation: 'spin 0.8s linear infinite',
      }}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke={strokeColor}
        strokeWidth="3"
        strokeOpacity="0.25"
        fill="none"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface SpinnerOverlayProps {
  message?: string;
}

export function SpinnerOverlay({ message = 'Loading...' }: SpinnerOverlayProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 flex flex-col items-center gap-3 shadow-lg">
        <Spinner size="lg" />
        <span className="text-sm text-text-muted font-medium">{message}</span>
      </div>
    </div>
  );
}
