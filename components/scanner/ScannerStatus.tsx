'use client';

interface ScannerStatusProps {
  isConnected: boolean;
}

export function ScannerStatus({ isConnected }: ScannerStatusProps) {
  return (
    <div className="scanner-status">
      <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`} />
      <span className="status-text">
        {isConnected ? 'Scanner Connected' : 'Scanner Disconnected'}
      </span>
    </div>
  );
}
