'use client';

import { useCamera } from '@/hooks/useCamera';
import { defaultProfileSvg } from '@/lib/constants';
import { useEffect } from 'react';

interface ProfilePictureCaptureProps {
  onPhotoCapture: (photo: string | null) => void;
}

export function ProfilePictureCapture({ onPhotoCapture }: ProfilePictureCaptureProps) {
  const {
    videoRef,
    canvasRef,
    isActive,
    capturedPhoto,
    status,
    startCamera,
    setDefaultPhoto
  } = useCamera();

  useEffect(() => {
    onPhotoCapture(capturedPhoto);
  }, [capturedPhoto, onPhotoCapture]);

  return (
    <div className="mb-6 flex flex-col items-center gap-4">
      <div className="camera-preview relative">
        {isActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="h-full w-full object-cover"
          />
        ) : capturedPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={capturedPhoto}
            alt="Captured"
            className="h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={defaultProfileSvg}
            alt="Default"
            className="h-full w-full object-contain p-8"
          />
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          className="btn btn-secondary flex items-center gap-2"
          onClick={startCamera}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm0 10c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z" />
            <circle cx="12" cy="12" r="2" />
            <path d="M20 4h-3.2L15 2H9L7.2 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h4.1l1.8-2h4.2l1.8 2H20v12z" />
          </svg>
          Take Photo
        </button>

        <button
          type="button"
          className="btn btn-secondary flex items-center gap-2"
          onClick={setDefaultPhoto}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
          Default Picture
        </button>
      </div>

      {status && (
        <p className="text-sm text-text-muted">{status}</p>
      )}
    </div>
  );
}
