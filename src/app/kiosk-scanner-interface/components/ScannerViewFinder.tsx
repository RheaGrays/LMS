'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Icon from '@/src/components/ui/AppIcon';

interface ScannerViewfinderProps {
  onScan: (value: string) => void;
  isProcessing: boolean;
  isActive: boolean;
}

type ScannerState = 'idle' | 'requesting' | 'scanning' | 'error';

export default function ScannerViewfinder({ onScan, isProcessing, isActive }: ScannerViewfinderProps) {
  const [scannerState, setScannerState] = useState<ScannerState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastScanned, setLastScanned] = useState('');

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const cooldownRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stopScanner = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setScannerState('idle');
    setLastScanned('');
  }, []);

  useEffect(() => {
    if (!isActive) stopScanner();
  }, [isActive, stopScanner]);

  useEffect(() => () => stopScanner(), [stopScanner]);

  const startScanning = useCallback(async () => {
    setScannerState('requesting');
    setErrorMsg('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setScannerState('scanning');

      if ('BarcodeDetector' in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const detector = new (window as any).BarcodeDetector({
          formats: ['qr_code', 'code_128', 'code_39', 'code_93', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'itf'],
        });

        const detect = async () => {
          if (!videoRef.current || videoRef.current.readyState < 2) {
            animFrameRef.current = requestAnimationFrame(detect);
            return;
          }
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0 && !cooldownRef.current && !isProcessing) {
              const value = barcodes[0].rawValue;
              cooldownRef.current = true;
              setLastScanned(value);
              onScan(value);
              setTimeout(() => { cooldownRef.current = false; }, 3000);
            }
          } catch { /* ignore per-frame errors */ }
          animFrameRef.current = requestAnimationFrame(detect);
        };

        animFrameRef.current = requestAnimationFrame(detect);
      } else {
        const jsQR = (await import('jsqr')).default;
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;

        const detect = () => {
          if (!videoRef.current || videoRef.current.readyState < 2) {
            animFrameRef.current = requestAnimationFrame(detect);
            return;
          }
          const { videoWidth: w, videoHeight: h } = videoRef.current;
          canvas.width = w;
          canvas.height = h;
          ctx.drawImage(videoRef.current, 0, 0, w, h);
          const imageData = ctx.getImageData(0, 0, w, h);
          const code = jsQR(imageData.data, w, h, { inversionAttempts: 'dontInvert' });
          if (code && !cooldownRef.current && !isProcessing) {
            cooldownRef.current = true;
            setLastScanned(code.data);
            onScan(code.data);
            setTimeout(() => { cooldownRef.current = false; }, 3000);
          }
          animFrameRef.current = requestAnimationFrame(detect);
        };

        animFrameRef.current = requestAnimationFrame(detect);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('notallowed')) {
        setErrorMsg('Camera permission denied. Click the camera icon in your browser address bar and allow access, then try again.');
      } else if (msg.toLowerCase().includes('notfound') || msg.toLowerCase().includes('no camera')) {
        setErrorMsg('No camera found on this device.');
      } else {
        setErrorMsg('Could not start camera: ' + msg);
      }
      setScannerState('error');
    }
  }, [onScan, isProcessing]);

  const handleDemoScan = () => {
    const demoIds = ['CJC-2024-00123', 'CJC-2024-00456', 'CJC-2024-00789', 'CJC-2023-99999'];
    onScan(demoIds[Math.floor(Math.random() * demoIds.length)]);
  };

  const isScanning = scannerState === 'scanning';

  return (
    <div className={`w-full rounded-2xl border-2 border-dashed backdrop-blur-sm overflow-hidden transition-all ${
      isScanning ? 'border-green-400/60 bg-black/30' : 'border-white/30 bg-black/20'
    }`}>

      <div className="p-5 flex flex-col items-center gap-4 relative">

        {/* Camera toggle button (top-right) */}
        <button
          onClick={isScanning ? stopScanner : startScanning}
          disabled={scannerState === 'requesting' || !isActive}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all z-10 disabled:opacity-50 ${
            isScanning
              ? 'bg-gray-700/80 hover:bg-red-600 border border-white/20'
              : 'bg-gray-700/80 hover:bg-green-600 border border-white/20'
          }`}
          aria-label={isScanning ? 'Stop camera' : 'Start camera'}
        >
          {scannerState === 'requesting' ? (
            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : isScanning ? (
            <Icon name="XMarkIcon" size={18} variant="solid" className="text-white" />
          ) : (
            <Icon name="CameraIcon" size={16} variant="outline" className="text-white" />
          )}
        </button>

        {/* Status icon + title */}
        <div className="flex flex-col items-center gap-3 text-center pt-2">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all ${
            isScanning
              ? 'bg-green-500/20 border-green-400/50'
              : scannerState === 'error'
              ? 'bg-red-500/20 border-red-400/50'
              : 'bg-white/10 border-white/20'
          }`}>
            <Icon
              name="QrCodeIcon"
              size={32}
              variant="outline"
              className={isScanning ? 'text-green-400' : scannerState === 'error' ? 'text-red-400' : 'text-white/50'}
            />
          </div>

          <div>
            <p className="text-lg font-bold text-white">
              {scannerState === 'scanning'   ? 'Ready to Scan' :
               scannerState === 'requesting' ? 'Starting Camera...' :
               scannerState === 'error'      ? 'Camera Error' : 'Not Ready to Scan'}
            </p>
            <p className="text-sm text-white/50 mt-0.5">
              {scannerState === 'scanning'   ? 'Barcode scanner is active' :
               scannerState === 'requesting' ? 'Please allow camera permission...' :
               scannerState === 'error'      ? 'Could not access camera' : 'No camera active'}
            </p>
          </div>
        </div>

        {/* Status pill */}
        <div className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${
          isScanning
            ? 'bg-green-500/10 border-green-400/30'
            : 'bg-white/5 border-white/15'
        }`}>
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
            isScanning ? 'bg-green-500 animate-pulse' : 'bg-red-500'
          }`} />
          <span className={`text-sm font-semibold ${isScanning ? 'text-green-300' : 'text-white/60'}`}>
            {isScanning ? 'Scanner Connected' : 'Scanner Disconnected'}
          </span>
        </div>

        {/* REQUESTING spinner */}
        {scannerState === 'requesting' && (
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="w-10 h-10 rounded-full border-4 border-yellow-400 border-t-transparent animate-spin" />
            <p className="text-white/50 text-xs">Allow camera access in your browser</p>
          </div>
        )}

        {/* ERROR message */}
        {scannerState === 'error' && (
          <div className="w-full bg-red-950/60 border border-red-500/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Icon name="ExclamationTriangleIcon" size={18} variant="solid" className="text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300 leading-relaxed">{errorMsg}</p>
            </div>
          </div>
        )}

        {/* IDLE: styled instructions card */}
        {scannerState === 'idle' && (
          <div className="w-full rounded-xl overflow-hidden border border-red-900/40">
            {/* Colored header bar */}
            <div className="flex items-center gap-2.5 px-4 py-2.5 bg-red-950/70 border-b border-red-900/40">
              <Icon name="ExclamationTriangleIcon" size={15} variant="solid" className="text-red-400 flex-shrink-0" />
              <h4 className="font-bold text-red-300 text-sm">Camera Not Started</h4>
            </div>
            <div className="bg-black/30 px-4 py-3">
              <ul className="space-y-2">
                {[
                  'Click the camera icon (top-right) to start scanning',
                  'Allow camera permission when prompted by the browser',
                  'Point your QR code or barcode at the camera',
                  'Hold steady — it will scan automatically',
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-white/60">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500/60 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* SCANNING: live video feed */}
        {isScanning && (
          <div className="relative w-full rounded-xl overflow-hidden border border-green-500/40 shadow-lg shadow-green-500/10">
            {/* Corner brackets */}
            <div className="absolute inset-0 z-10 pointer-events-none p-4">
              <div className="relative w-full h-full">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-green-400" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-green-400" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-green-400" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-green-400" />
              </div>
            </div>

            <video
              ref={videoRef}
              className="w-full"
              style={{ maxHeight: '220px', objectFit: 'cover' }}
              muted
              playsInline
              autoPlay
            />

            {isProcessing && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
                <Icon name="ArrowPathIcon" size={36} variant="outline" className="text-white animate-spin" />
              </div>
            )}
          </div>
        )}

        {/* Last scanned result */}
        {lastScanned && (
          <div className="w-full bg-green-500/10 border border-green-400/20 rounded-lg px-3 py-2 flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={14} variant="solid" className="text-green-400 flex-shrink-0" />
            <p className="text-xs text-green-300/80 font-mono truncate">Last scanned: {lastScanned}</p>
          </div>
        )}

        {/* Hidden canvas for jsQR fallback */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Demo scan — demoted to a subtle secondary button */}
        <button
          onClick={handleDemoScan}
          disabled={isProcessing}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white/50 text-xs font-medium border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white/70 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Icon name="QrCodeIcon" size={13} variant="outline" />
          Demo Scan
        </button>
      </div>
    </div>
  );
}