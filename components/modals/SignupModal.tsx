'use client';

import { Modal } from './Modal';
import { SignupForm } from '../forms/SignupForm';
import { StudentFormData } from '@/types/student';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: StudentFormData) => Promise<void>;
}

export function SignupModal({ isOpen, onClose, onSubmit }: SignupModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="signup-modal p-0">
      <div className="signup-modal-header">
        <h2>Student Sign Up</h2>
        <button
          className="text-2xl text-white hover:text-white/80"
          onClick={onClose}
        >
          &times;
        </button>
      </div>

      <div className="signup-modal-body">
        <SignupForm onSubmit={onSubmit} onClose={onClose} />
      </div>
    </Modal>
  );
}
