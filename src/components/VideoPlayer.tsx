'use client';

import YouTubeEmbed from './YouTubeEmbed';

interface VideoPlayerProps {
  src: string;
  className?: string;
  title?: string;
  autoplay?: boolean;
  startAt?: number;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
}

export default function VideoPlayer({ 
  src, 
  className = '',
  title,
  autoplay,
  startAt,
  controls,
  loop,
  muted
}: VideoPlayerProps) {
  // Check if the source is a YouTube URL or ID
  const isYouTube = src.includes('youtube.com') || src.includes('youtu.be') || !src.includes('/');
  
  if (isYouTube) {
    return (
      <YouTubeEmbed
        videoId={src}
        className={className}
        title={title}
        autoplay={autoplay}
        startAt={startAt}
        controls={controls}
        loop={loop}
        muted={muted}
      />
    );
  }
  
  // Fallback for local videos (though these should be replaced with YouTube links)
  return (
    <div className={`relative ${className}`}>
      <p className="text-red-500 p-4 border border-red-500 rounded">
        Local video files are no longer supported. Please provide a YouTube link for: {src}
      </p>
    </div>
  );
}
