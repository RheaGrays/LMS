'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Scanner, ScannerStatus } from '@/lib/scanner/detector';

interface UseScannerReturn {
  isConnected: boolean;
  lastScan: string | null;
  connectionMessage: string;
  manualOverride: boolean;
  setManualConnected: (status: boolean) => void;
  reset: () => void;
}

export function useScanner(onScanDetected?: (barcode: string) => void): UseScannerReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [lastScan, setLastScan] = useState<string | null>(null);
  const [connectionMessage, setConnectionMessage] = useState('No barcode scanner detected');
  const [manualOverride, setManualOverride] = useState(false);

  const onScanDetectedRef = useRef(onScanDetected);
  onScanDetectedRef.current = onScanDetected;

  useEffect(() => {
    const handleScan = (barcode: string) => {
      setLastScan(barcode);
      if (onScanDetectedRef.current) {
        onScanDetectedRef.current(barcode);
      }
    };

    const handleStatusChange = (connected: boolean) => {
      setIsConnected(connected);
      setConnectionMessage(
        connected ? 'Scanner connected and ready' : 'No barcode scanner detected'
      );
    };

    Scanner.init(handleScan, handleStatusChange);

    return () => {
      Scanner.destroy();
    };
  }, []);

  const setManualConnected = useCallback((status: boolean) => {
    Scanner.setScannerConnected(status);
    setManualOverride(status);
  }, []);

  const reset = useCallback(() => {
    Scanner.reset();
    setLastScan(null);
  }, []);

  return {
    isConnected,
    lastScan,
    connectionMessage,
    manualOverride,
    setManualConnected,
    reset
  };
}
