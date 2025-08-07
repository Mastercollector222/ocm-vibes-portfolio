'use client';

import React from 'react';

interface YouTubeEmbedProps {
  videoId: string;
  title?: string;
  className?: string;
  autoplay?: boolean;
  startAt?: number; // Start time in seconds
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
}

export default function YouTubeEmbed({
  videoId,
  title = 'YouTube video player',
  className = '',
  autoplay = false,
  startAt = 0,
  controls = true,
  loop = false,
  muted = false
}: YouTubeEmbedProps) {
  // Extract video ID from URL if a full URL was provided
  const extractedVideoId = videoId.includes('youtube.com') || videoId.includes('youtu.be')
    ? extractVideoIdFromUrl(videoId)
    : videoId;

  // Build the embed URL with parameters
  const embedUrl = new URL(`https://www.youtube.com/embed/${extractedVideoId}`);
  
  // Add parameters
  const params = new URLSearchParams();
  if (autoplay) params.append('autoplay', '1');
  if (startAt > 0) params.append('start', startAt.toString());
  if (!controls) params.append('controls', '0');
  if (loop) params.append('loop', '1');
  if (muted) params.append('mute', '1');
  
  // Add more parameters as needed
  params.append('rel', '0'); // Don't show related videos
  
  embedUrl.search = params.toString();

  return (
    <div className={`relative pt-[56.25%] w-full ${className}`}>
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={embedUrl.toString()}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

// Helper function to extract video ID from YouTube URL
function extractVideoIdFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    
    // Handle youtube.com URLs
    if (urlObj.hostname.includes('youtube.com')) {
      return urlObj.searchParams.get('v') || '';
    }
    
    // Handle youtu.be URLs
    if (urlObj.hostname === 'youtu.be') {
      return urlObj.pathname.substring(1);
    }
    
    return '';
  } catch (error) {
    console.error('Invalid YouTube URL:', error);
    return '';
  }
}
