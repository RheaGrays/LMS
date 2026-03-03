export interface ScannerStatus {
  connected: boolean;
  message: string;
  manualOverride: boolean;
}

export type ScannerEventCallback = (barcode: string) => void;
export type StatusChangeCallback = (connected: boolean) => void;

class BarcodeScanner {
  private scannerInputBuffer = '';
  private scannerTimeout: NodeJS.Timeout | null = null;
  private isScannerConnected = false;
  private listenersAttached = false;
  private manualOverride = false;
  private lastScanTime = 0;

  private readonly SCANNER_TIMEOUT = 50;
  private readonly MIN_SCAN_LENGTH = 4;
  private readonly SCAN_COOLDOWN = 2000;
  private readonly REQUIRED_CONFIRMATIONS = 3;

  private keypressTimestamps: number[] = [];
  private potentialScannerBuffer = '';
  private confirmationCount = 0;

  private onScanDetected: ScannerEventCallback | null = null;
  private onStatusChange: StatusChangeCallback | null = null;

  init(onScan?: ScannerEventCallback, onStatus?: StatusChangeCallback) {
    if (typeof window === 'undefined') return;
    if (this.listenersAttached) return;

    this.onScanDetected = onScan || null;
    this.onStatusChange = onStatus || null;

    this.keypressTimestamps = [];
    this.potentialScannerBuffer = '';
    this.confirmationCount = 0;
    this.isScannerConnected = false;
    this.manualOverride = false;

    document.addEventListener('keypress', this.handleKeyPress);
    document.addEventListener('keydown', this.handleKeyDown);

    this.listenersAttached = true;
    console.log('Scanner listener initialized - waiting for scanner input');
  }

  private handleKeyPress = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT'
    ) {
      return;
    }

    const currentTime = performance.now();

    this.keypressTimestamps.push(currentTime);
    if (this.keypressTimestamps.length > 10) {
      this.keypressTimestamps.shift();
    }

    this.potentialScannerBuffer += event.key;
    this.analyzeTypingPattern();

    if (this.isScannerConnected) {
      this.processScannerInput(event.key);
    }
  };

  private analyzeTypingPattern() {
    if (this.keypressTimestamps.length < 3) return;

    let totalInterval = 0;
    for (let i = 1; i < this.keypressTimestamps.length; i++) {
      totalInterval += this.keypressTimestamps[i] - this.keypressTimestamps[i - 1];
    }
    const avgInterval = totalInterval / (this.keypressTimestamps.length - 1);

    const isScannerLike =
      avgInterval < 30 &&
      this.keypressTimestamps.length >= 3 &&
      this.potentialScannerBuffer.length >= 3;

    if (isScannerLike) {
      this.confirmationCount++;

      if (this.confirmationCount >= this.REQUIRED_CONFIRMATIONS && !this.isScannerConnected) {
        console.log('Barcode scanner detected!');
        this.isScannerConnected = true;
        this.manualOverride = false;

        this.scannerInputBuffer = this.potentialScannerBuffer;
        this.potentialScannerBuffer = '';

        this.dispatchStatusEvent(true);
      }
    } else {
      if (avgInterval > 100) {
        this.confirmationCount = 0;
        this.potentialScannerBuffer = '';
        this.keypressTimestamps = [];
      }
    }
  }

  private processScannerInput(key: string) {
    if (this.scannerTimeout) {
      clearTimeout(this.scannerTimeout);
    }

    this.scannerInputBuffer += key;

    this.scannerTimeout = setTimeout(() => {
      if (this.scannerInputBuffer.length >= this.MIN_SCAN_LENGTH) {
        const now = Date.now();
        if (now - this.lastScanTime > this.SCAN_COOLDOWN) {
          this.lastScanTime = now;
          console.log('Scan detected:', this.scannerInputBuffer);

          if (this.onScanDetected) {
            this.onScanDetected(this.scannerInputBuffer);
          }

          this.playScanSound();
        }
      }

      this.scannerInputBuffer = '';
    }, this.SCANNER_TIMEOUT);
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && this.isScannerConnected && this.scannerInputBuffer.length > 0) {
      event.preventDefault();

      if (this.scannerTimeout) {
        clearTimeout(this.scannerTimeout);
      }

      const now = Date.now();
      if (now - this.lastScanTime > this.SCAN_COOLDOWN) {
        this.lastScanTime = now;
        console.log('Scan detected (Enter key):', this.scannerInputBuffer);

        if (this.onScanDetected) {
          this.onScanDetected(this.scannerInputBuffer);
        }

        this.playScanSound();
      }

      this.scannerInputBuffer = '';
    }

    if (['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) {
      return;
    }
  };

  private dispatchStatusEvent(connected: boolean) {
    if (this.onStatusChange) {
      this.onStatusChange(connected);
    }

    if (typeof window !== 'undefined') {
      const event = new CustomEvent('scannerStatusChange', {
        detail: { connected }
      });
      document.dispatchEvent(event);
    }
  }

  private playScanSound() {
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioContext = new AudioContextClass();

      if (audioContext.state === 'suspended') {
        audioContext.resume();
        return;
      }

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = 880;
      gainNode.gain.value = 0.1;

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.05);
    } catch {
      // Silently fail if audio not supported
    }
  }

  getConnectionStatus(): ScannerStatus {
    return {
      connected: this.isScannerConnected,
      message: this.isScannerConnected
        ? 'Scanner connected and ready'
        : 'No barcode scanner detected',
      manualOverride: this.manualOverride
    };
  }

  setScannerConnected(status: boolean) {
    this.isScannerConnected = status;
    this.manualOverride = status;

    if (status) {
      this.confirmationCount = this.REQUIRED_CONFIRMATIONS;
      console.log('Scanner manually enabled');
    } else {
      this.confirmationCount = 0;
      this.potentialScannerBuffer = '';
      this.keypressTimestamps = [];
      console.log('Scanner manually disabled');
    }

    this.dispatchStatusEvent(status);
  }

  reset() {
    this.scannerInputBuffer = '';
    this.potentialScannerBuffer = '';
    this.keypressTimestamps = [];
    this.confirmationCount = 0;
    this.lastScanTime = 0;

    if (this.scannerTimeout) {
      clearTimeout(this.scannerTimeout);
    }

    if (!this.manualOverride) {
      this.isScannerConnected = false;
    }
  }

  destroy() {
    if (typeof window === 'undefined') return;

    document.removeEventListener('keypress', this.handleKeyPress);
    document.removeEventListener('keydown', this.handleKeyDown);
    this.listenersAttached = false;
    this.reset();
  }
}

export const Scanner = new BarcodeScanner();
