'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Modal } from './Modal';


interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Hardcoded credentials — replace with API call when ready
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123',
};

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  handleClose();
 router.push('/super-admin-dashboards');
};

  const handleClose = () => {
    setUsername('');
    setPassword('');
    setError('');
    setIsLoading(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} className="admin-modal">
      <button
        className="modal-close-btn absolute right-4 top-4 text-text-muted hover:text-text-main"
        onClick={handleClose}
        aria-label="Close modal"
      >
        <CloseIcon />
      </button>

      <h2>Admin Sign In</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="form-label">Username</label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(''); }}
            required
            disabled={isLoading}
            autoComplete="username"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-input"
            placeholder="Enter password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            required
            disabled={isLoading}
            autoComplete="current-password"
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 border border-red-200">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-red-500 flex-shrink-0">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            <p className="text-xs text-red-600 font-medium">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !username.trim() || !password}
          className="btn btn-primary mt-2 h-11 w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Signing in...
            </span>
          ) : (
            'Sign In'
          )}
        </button>
      </form>
    </Modal>
  );
}