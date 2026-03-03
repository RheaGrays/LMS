'use client';

import { ScannerStatus } from './ScannerStatus';

interface ScanAreaProps {
  isConnected: boolean;
  onScanAreaClick?: () => void;
}

function ScannerIcon() {
  return (
    <svg
      className="scan-icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Barcode scanner frame */}
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      {/* Barcode lines */}
      <line x1="7" y1="8" x2="7" y2="16" />
      <line x1="10" y1="8" x2="10" y2="16" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="15" y1="8" x2="15" y2="16" />
      <line x1="17" y1="8" x2="17" y2="16" />
    </svg>
  );
}

export function ScanArea({ isConnected, onScanAreaClick }: ScanAreaProps) {
  return (
    <div
      className={`scan-area cursor-pointer ${isConnected ? 'connected' : 'disconnected'}`}
      onClick={onScanAreaClick}
    >
      <ScannerIcon />

      <div className="scan-title-container">
        <span className="scan-title">
          {isConnected ? 'Ready to Scan' : 'Not Ready to Scan'}
        </span>
        <span className="scan-subtitle">
          {isConnected ? 'Scanner connected' : 'No scanner detected'}
        </span>
      </div>

      <ScannerStatus isConnected={isConnected} />

      <div className="scanner-instructions">
        {isConnected ? (
          <>
            <div className="instruction-message success">
              <strong>✓ Scanner Ready</strong>
            </div>
            <p className="instruction-detail">
              Please point your ID at the barcode scanner.<br />
              Make sure the barcode is facing the scanner and well-lit.
            </p>
            <div className="scan-tip">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
              <span>Position the barcode clearly in front of the scanner</span>
            </div>
          </>
        ) : (
          <>
            <div className="instruction-message error">
              <strong>⚠ No Barcode Scanner Detected</strong>
            </div>
            <p className="instruction-detail">
              <strong>Please connect a barcode scanner to start scanning:</strong>
            </p>
            <ul className="instruction-list">
              <li>Check if the scanner is properly connected via USB</li>
              <li>Ensure the scanner is powered on (check LED indicators)</li>
              <li>Try unplugging and reconnecting the scanner</li>
              <li>Verify the scanner is compatible with this kiosk</li>
              <li>Contact IT support if the issue persists</li>
            </ul>
            <div className="scan-tip warning">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
              </svg>
              <span>A barcode scanner must be connected via USB</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
