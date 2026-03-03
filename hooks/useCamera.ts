'use client';

import { useState, useRef, useCallback } from 'react';

interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isActive: boolean;
  capturedPhoto: string | null;
  status: string;
  startCamera: () => Promise<void>;
  capturePhoto: () => void;
  stopCamera: () => void;
  setDefaultPhoto: () => void;
}

export function useCamera(): UseCameraReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isActive, setIsActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setIsActive(true);
      setStatus('Camera active - photo will be taken in 3 seconds');

      // Auto-capture after 3 seconds
      setTimeout(() => {
        if (streamRef.current) {
          capturePhotoInternal();
        }
      }, 3000);
    } catch (err) {
      const error = err as Error;
      console.error('Camera error:', error);
      setStatus('Failed to access camera: ' + error.message);
    }
  }, []);

  const capturePhotoInternal = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const photo = canvas.toDataURL('image/jpeg');
    setCapturedPhoto(photo);
    stopCamera();
    setStatus('Photo captured successfully!');
  }, [stopCamera]);

  const capturePhoto = useCallback(() => {
    capturePhotoInternal();
  }, [capturePhotoInternal]);

  const setDefaultPhoto = useCallback(() => {
    stopCamera();
    setCapturedPhoto(null);
    setStatus('Using default profile picture');
  }, [stopCamera]);

  return {
    videoRef,
    canvasRef,
    isActive,
    capturedPhoto,
    status,
    startCamera,
    capturePhoto,
    stopCamera,
    setDefaultPhoto
  };
}
