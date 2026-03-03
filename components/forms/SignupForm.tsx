'use client';

import { useState, useCallback } from 'react';
import { collegePrograms, collegeOptions, yearLevels } from '@/lib/constants';
import { ProfilePictureCapture } from './ProfilePictureCapture';
import { StudentFormData } from '@/types/student';

interface SignupFormProps {
  onSubmit: (data: StudentFormData) => Promise<void>;
  onClose: () => void;
}

export function SignupForm({ onSubmit, onClose }: SignupFormProps) {
  const [studentId, setStudentId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [suffix, setSuffix] = useState('');
  const [college, setCollege] = useState('');
  const [program, setProgram] = useState('');
  const [yearLevel, setYearLevel] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const programs = college ? collegePrograms[college] || [] : [];

  const handleCollegeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCollege(e.target.value);
    setProgram(''); // Reset program when college changes
  };

  const handlePhotoCapture = useCallback((photo: string | null) => {
    setCapturedPhoto(photo);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!termsAccepted) {
      alert('Please agree to the Terms and Conditions');
      return;
    }

    if (!program) {
      alert('Please select your program');
      return;
    }

    setIsSubmitting(true);

    const selectedProgram = programs.find(p => p.value === program);

    const formData: StudentFormData = {
      studentId,
      firstName,
      middleName: middleName || undefined,
      lastName,
      suffix: suffix || undefined,
      college,
      program: selectedProgram?.label || program,
      programCode: program,
      yearLevel,
      profilePhoto: capturedPhoto || 'default'
    };

    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ProfilePictureCapture onPhotoCapture={handlePhotoCapture} />

      {/* Student ID */}
      <div className="mb-4">
        <label className="form-label">
          Student ID <span className="required">*</span>
        </label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., 2024-0001"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          required
        />
      </div>

      {/* Name Fields - Row 1 */}
      <div className="form-grid mb-4">
        <div>
          <label className="form-label">
            First Name <span className="required">*</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="form-label">Middle Name</label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter middle name"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
          />
        </div>
      </div>

      {/* Name Fields - Row 2 */}
      <div className="form-grid mb-4">
        <div>
          <label className="form-label">
            Last Name <span className="required">*</span>
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="form-label">Suffix</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., Jr., III"
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
          />
        </div>
      </div>

      {/* College */}
      <div className="mb-4">
        <label className="form-label">
          College <span className="required">*</span>
        </label>
        <select
          className="form-input"
          value={college}
          onChange={handleCollegeChange}
          required
        >
          <option value="" disabled>Select your college</option>
          {collegeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Program and Year Level */}
      <div className="form-grid mb-4">
        <div>
          <label className="form-label">
            Program <span className="required">*</span>
          </label>
          <select
            className="form-input"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            disabled={!college}
            required
          >
            <option value="" disabled>
              {college ? 'Select your program' : 'First select your college'}
            </option>
            {programs.map((prog) => (
              <option key={prog.value} value={prog.value}>
                {prog.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">
            Year Level <span className="required">*</span>
          </label>
          <select
            className="form-input"
            value={yearLevel}
            onChange={(e) => setYearLevel(e.target.value)}
            required
          >
            <option value="" disabled>Select year</option>
            {yearLevels.map((yr) => (
              <option key={yr.value} value={yr.value}>
                {yr.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="checkbox-wrapper mb-6">
        <input
          type="checkbox"
          id="terms"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
          required
        />
        <label htmlFor="terms">
          I agree to the <a href="#">Terms and Conditions</a> and{' '}
          <a href="#">Privacy Policy</a>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary h-12 w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Registering...' : 'Register Student'}
      </button>
    </form>
  );
}
