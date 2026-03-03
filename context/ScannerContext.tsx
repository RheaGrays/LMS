'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useScanner } from '@/hooks/useScanner';

interface ScannerContextType {
  isConnected: boolean;
  lastScan: string | null;
  connectionMessage: string;
  manualOverride: boolean;
  setManualConnected: (status: boolean) => void;
  reset: () => void;
}

const ScannerContext = createContext<ScannerContextType | null>(null);

interface ScannerProviderProps {
  children: ReactNode;
  onScanDetected?: (barcode: string) => void;
}

export function ScannerProvider({ children, onScanDetected }: ScannerProviderProps) {
  const scanner = useScanner(onScanDetected);

  return (
    <ScannerContext.Provider value={scanner}>
      {children}
    </ScannerContext.Provider>
  );
}

export function useScannerContext(): ScannerContextType {
  const context = useContext(ScannerContext);
  if (!context) {
    throw new Error('useScannerContext must be used within a ScannerProvider');
  }
  return context;
}
