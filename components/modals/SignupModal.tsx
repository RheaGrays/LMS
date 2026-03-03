'use client';

import { Modal } from './Modal';
import { SignupForm } from '../forms/SignupForm';
import { StudentFormData } from '@/types/student';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => Promise<void>;
}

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

export function SignupModal({ isOpen, onClose, onSubmit }: SignupModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="signup-modal p-0">
      <div className="signup-modal-header">
        <h2>Student Sign Up</h2>
        <button
          className="modal-close-btn text-white"
          onClick={onClose}
          aria-label="Close modal"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="signup-modal-body">
        <SignupForm onSubmit={onSubmit} onClose={onClose} />
      </div>
    </Modal>
  );
}
