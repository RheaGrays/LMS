'use client';

import { useState } from 'react';
import Icon from '@/src/components/ui/AppIcon';

interface ManualEntryFormProps {
  onSubmit: (studentId: string) => void;
  isProcessing: boolean;
}

export default function ManualEntryForm({ onSubmit, isProcessing }: ManualEntryFormProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSubmit(value.trim());
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
      <label htmlFor="manual-id" className="text-sm font-medium text-[var(--color-text-secondary)] text-center">
        Enter Student ID Manually
      </label>
      <div className="flex gap-2">
        <input
          id="manual-id"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. CJC-2024-00123"
          className="flex-1 px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-input)] text-[var(--color-text-primary)] text-lg font-mono focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] placeholder:text-[var(--color-muted-foreground)]"
          autoComplete="off"
          disabled={isProcessing}
          aria-label="Student ID input"
        />
        <button
          type="submit"
          disabled={isProcessing || !value.trim()}
          className="flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-primary)] text-white font-semibold text-base hover:bg-[var(--color-secondary)] transition-standard disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px] justify-center"
          aria-label="Submit student ID"
        >
          {isProcessing ? (
            <Icon name="ArrowPathIcon" size={20} variant="outline" className="animate-spin" />
          ) : (
            <>
              <Icon name="ArrowRightCircleIcon" size={20} variant="solid" />
              <span>Submit</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}