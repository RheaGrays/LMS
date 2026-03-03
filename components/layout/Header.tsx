'use client';

import Image from 'next/image';

interface HeaderProps {
  onAdminClick: () => void;
  onSignOut: () => void;
}

export function Header({ onAdminClick, onSignOut }: HeaderProps) {
  return (
    <header className="top-nav">
      <div className="logo-section">
        <Image
          src="/assets/cjclogo.png"
          alt="CJC Logo"
          width={45}
          height={45}
          priority
        />
        <div className="brand-text">
          <h1>COR JESU COLLEGE</h1>
          <p>Learning and Information Resource Center</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Admin Button */}
        <button
          className="btn btn-icon btn-primary"
          onClick={onAdminClick}
          title="Admin Sign In"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
        </button>

        {/* Sign Out Button */}
        <button
          className="btn btn-icon btn-secondary border-white/40 text-white/80 hover:border-white/60 hover:bg-white/10"
          onClick={onSignOut}
          title="Sign Out"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </header>
  );
}
