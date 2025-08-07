'use client';

import { useEffect, useRef } from 'react';

interface VideoPlayerProps {
  src: string;
  className?: string;
}

export default function VideoPlayer({ src, className = '' }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleError = (e: Event) => console.error('Video error:', e);
    const handleLoadStart = () => console.log('Video loading started');
    const handleCanPlay = () => console.log('Video can play');

    videoElement.addEventListener('error', handleError);
    videoElement.addEventListener('loadstart', handleLoadStart);
    videoElement.addEventListener('canplay', handleCanPlay);

    return () => {
      videoElement.removeEventListener('error', handleError);
      videoElement.removeEventListener('loadstart', handleLoadStart);
      videoElement.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      controls
      preload="auto"
    >
      <source src={src} type="video/mp4" />
      Video not supported
    </video>
  );
}
