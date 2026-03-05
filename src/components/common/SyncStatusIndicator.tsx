'use client';

import { useState, useEffect, useCallback } from 'react';
import Icon from '@/src/components/ui/AppIcon';

type SyncState = 'synced' | 'syncing' | 'offline' | 'error';

interface SyncStatusIndicatorProps {
  compact?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<SyncState, { label: string; icon: string; colorClass: string; bgClass: string }> = {
  synced: {
    label: 'Synced',
    icon: 'CheckCircleIcon',
    colorClass: 'text-success',
    bgClass: 'bg-success/10',
  },
  syncing: {
    label: 'Syncing...',
    icon: 'ArrowPathIcon',
    colorClass: 'text-accent',
    bgClass: 'bg-accent/10',
  },
  offline: {
    label: 'Offline',
    icon: 'SignalSlashIcon',
    colorClass: 'text-warning',
    bgClass: 'bg-warning/10',
  },
  error: {
    label: 'Sync Error',
    icon: 'ExclamationCircleIcon',
    colorClass: 'text-error',
    bgClass: 'bg-error/10',
  },
};

const SyncStatusIndicator = ({ compact = false, className = '' }: SyncStatusIndicatorProps) => {
  const [syncState, setSyncState] = useState<SyncState>('synced');
  const [lastSynced, setLastSynced] = useState<Date>(new Date());
  const [isAnimating, setIsAnimating] = useState(false);

  const simulateSync = useCallback(() => {
    setSyncState('syncing');
    setIsAnimating(true);
    setTimeout(() => {
      setSyncState('synced');
      setLastSynced(new Date());
      setIsAnimating(false);
    }, 2000);
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      simulateSync();
    };
    const handleOffline = () => {
      setSyncState('offline');
      setIsAnimating(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if (!navigator.onLine) {
      setSyncState('offline');
    }

    // Periodic sync simulation every 5 minutes
    const interval = setInterval(() => {
      if (navigator.onLine) {
        simulateSync();
      }
    }, 5 * 60 * 1000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(interval);
    };
  }, [simulateSync]);

  const config = STATUS_CONFIG[syncState];

  const formatLastSynced = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins === 1) return '1 min ago';
    if (diffMins < 60) return `${diffMins} mins ago`;
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (compact) {
    return (
      <div
        className={`flex items-center justify-center w-10 h-10 rounded-md ${config.bgClass} ${className}`}
        title={`${config.label}${syncState === 'synced' ? ` · ${formatLastSynced(lastSynced)}` : ''}`}
        aria-label={`Sync status: ${config.label}`}
      >
        <Icon
          name={config.icon as any}
          size={18}
          variant="outline"
          className={`${config.colorClass} ${isAnimating ? 'animate-spin' : ''}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-md ${config.bgClass} ${className}`}
      aria-label={`Sync status: ${config.label}`}
      aria-live="polite"
    >
      <Icon
        name={config.icon as any}
        size={16}
        variant="outline"
        className={`${config.colorClass} flex-shrink-0 ${isAnimating ? 'animate-spin' : ''}`}
      />
      <div className="flex flex-col min-w-0">
        <span className={`font-caption font-medium text-xs ${config.colorClass}`}>
          {config.label}
        </span>
        {syncState === 'synced' && (
          <span className="font-caption text-[10px] text-text-secondary truncate">
            {formatLastSynced(lastSynced)}
          </span>
        )}
        {syncState === 'offline' && (
          <span className="font-caption text-[10px] text-text-secondary truncate">
            Changes queued locally
          </span>
        )}
      </div>
      {syncState === 'offline' && (
        <button
          onClick={simulateSync}
          className="ml-auto flex-shrink-0 text-text-secondary hover:text-primary transition-standard"
          aria-label="Retry sync"
          title="Retry sync"
        >
          <Icon name="ArrowPathIcon" size={14} variant="outline" />
        </button>
      )}
    </div>
  );
};

export default SyncStatusIndicator;