'use client';

import Image from 'next/image';
import { StudentStatus } from '@/types/student';
import { defaultAvatarSvg } from '@/lib/constants';

interface ProfileSidebarProps {
  name: string;
  yearProgram: string;
  status: StudentStatus;
  avatarSrc?: string;
}

const statusLabels: Record<StudentStatus, string> = {
  awaiting: 'Awaiting Scan...',
  processing: 'Processing...',
  checked_in: 'Checked In',
  registered: 'Registered'
};

export function ProfileSidebar({
  name = '---',
  yearProgram = '---',
  status = 'awaiting',
  avatarSrc
}: ProfileSidebarProps) {
  const statusClass = status === 'checked_in' ? 'checked-in' : status === 'registered' ? 'registered' : '';

  return (
    <section className="profile-sidebar">
      <div className="avatar-container">
        {avatarSrc && avatarSrc !== defaultAvatarSvg ? (
          <Image
            src={avatarSrc}
            alt="Student Avatar"
            width={120}
            height={120}
            className="h-full w-full object-cover"
            unoptimized={avatarSrc.startsWith('data:')}
          />
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="rgba(255,255,255,0.4)"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M12 14c-4 0-6 2-6 4h12c0-2-2-4-6-4z" />
          </svg>
        )}
      </div>

      <div className="profile-info">
        <div className="info-block">
          <label>NAME</label>
          <p className="info-value">{name}</p>
        </div>

        <div className="info-block">
          <label>YEAR & PROGRAM</label>
          <p className="info-value">{yearProgram}</p>
        </div>
      </div>

      <div className={`status-badge ${statusClass}`}>
        {statusLabels[status]}
      </div>
    </section>
  );
}
