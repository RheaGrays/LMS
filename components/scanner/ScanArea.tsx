'use client';

import { ScannerStatus } from './ScannerStatus';

interface ScanAreaProps {
  isConnected: boolean;
  onScanAreaClick?: () => void;
}

export function ScanArea({ isConnected, onScanAreaClick }: ScanAreaProps) {
  return (
    <div
      className={`scan-area cursor-pointer ${isConnected ? 'connected' : 'disconnected'}`}
      onClick={onScanAreaClick}
    >
      <div className="scan-icon">📷</div>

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
