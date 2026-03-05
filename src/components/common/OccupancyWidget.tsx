'use client';

import { useState, useEffect, useCallback } from 'react';
import Icon from '@/src/components/ui/AppIcon';

interface OccupancyWidgetProps {
  maxCapacity?: number;
  variant?: 'kiosk' | 'dashboard';
  className?: string;
}

type OccupancyLevel = 'low' | 'moderate' | 'high' | 'full';

const getOccupancyLevel = (current: number, max: number): OccupancyLevel => {
  const ratio = current / max;
  if (ratio < 0.5) return 'low';
  if (ratio < 0.75) return 'moderate';
  if (ratio < 0.95) return 'high';
  return 'full';
};

const LEVEL_CONFIG = {
  low:      { label: 'Available',    color: '#10b981', bg: '#ecfdf5', bar: 'bg-emerald-400' },
  moderate: { label: 'Moderate',     color: '#3b82f6', bg: '#eff6ff', bar: 'bg-blue-400'    },
  high:     { label: 'Busy',         color: '#f59e0b', bg: '#fffbeb', bar: 'bg-amber-400'   },
  full:     { label: 'At Capacity',  color: '#ef4444', bg: '#fef2f2', bar: 'bg-red-400'     },
};

const OccupancyWidget = ({ maxCapacity = 200, variant = 'dashboard', className = '' }: OccupancyWidgetProps) => {
  const [currentOccupancy, setCurrentOccupancy] = useState(87);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const refreshOccupancy = useCallback(() => {
    setCurrentOccupancy((prev) => {
      const delta = Math.floor(Math.random() * 5) - 2;
      const next = Math.max(0, Math.min(maxCapacity, prev + delta));
      setTrend(delta > 0 ? 'up' : delta < 0 ? 'down' : 'stable');
      return next;
    });
    setLastUpdated(new Date());
  }, [maxCapacity]);

  useEffect(() => {
    const interval = setInterval(refreshOccupancy, 30000);
    return () => clearInterval(interval);
  }, [refreshOccupancy]);

  const level = getOccupancyLevel(currentOccupancy, maxCapacity);
  const cfg = LEVEL_CONFIG[level];
  const percentage = Math.round((currentOccupancy / maxCapacity) * 100);

  if (variant === 'kiosk') {
    return (
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 border border-white/20 ${className}`}>
        <Icon name="UsersIcon" size={22} variant="outline" className="text-white" />
        <div>
          <span className="font-mono font-bold text-2xl text-white leading-none">
            {currentOccupancy}<span className="text-white/60 text-base font-normal">/{maxCapacity}</span>
          </span>
          <p className="text-xs text-white/70 mt-0.5" style={{ color: cfg.color }}>{cfg.label}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl p-5 shadow-sm border border-gray-100 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
            <Icon name="UsersIcon" size={16} variant="outline" className="text-red-600" />
          </div>
          <span className="text-sm font-bold text-gray-700 tracking-wide">Live Occupancy</span>
        </div>
        <button
          onClick={refreshOccupancy}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
          aria-label="Refresh"
        >
          <Icon name="ArrowPathIcon" size={14} variant="outline" />
        </button>
      </div>

      {/* Numbers */}
      <div className="flex items-end gap-2 mb-3">
        <span className="font-mono text-4xl font-extrabold leading-none" style={{ color: cfg.color }}>
          {currentOccupancy}
        </span>
        <span className="text-gray-400 text-lg mb-0.5 font-light">/ {maxCapacity}</span>
        <span
          className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full"
          style={{ color: cfg.color, backgroundColor: cfg.bg }}
        >
          {cfg.label}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Icon
            name={trend === 'up' ? 'ArrowTrendingUpIcon' : trend === 'down' ? 'ArrowTrendingDownIcon' : 'MinusIcon'}
            size={13}
            variant="outline"
            className={trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-emerald-400' : 'text-gray-300'}
          />
          <span className="text-xs text-gray-400">
            {trend === 'up' ? 'Increasing' : trend === 'down' ? 'Decreasing' : 'Stable'}
          </span>
        </div>
        <span className="text-[11px] text-gray-300 font-mono">
          Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} PM
        </span>
      </div>
    </div>
  );
};

export default OccupancyWidget;