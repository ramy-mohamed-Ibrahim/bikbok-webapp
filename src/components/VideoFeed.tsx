/**
 * Main video feed component handling swipeable video playback
 */
import React, { useState, useEffect, useCallback } from 'react';
import { Video } from '../types';
import VideoPlayer from './VideoPlayer';

interface VideoFeedProps {
  videos: Video[];
  currentUser?: any;
}

const VideoFeed: React.FC<VideoFeedProps> = ({ videos, currentUser }) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;

    if (isUpSwipe && currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex(prev => prev + 1);
    }
    if (isDownSwipe && currentVideoIndex > 0) {
      setCurrentVideoIndex(prev => prev - 1);
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' && currentVideoIndex > 0) {
        setCurrentVideoIndex(prev => prev - 1);
      }
      if (e.key === 'ArrowDown' && currentVideoIndex < videos.length - 1) {
        setCurrentVideoIndex(prev => prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentVideoIndex, videos.length]);

  // Handle mouse wheel scrolling
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    
    if (e.deltaY > 0 && currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex(prev => prev + 1);
    } else if (e.deltaY < 0 && currentVideoIndex > 0) {
      setCurrentVideoIndex(prev => prev - 1);
    }
  }, [currentVideoIndex, videos.length]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  const handleLike = () => {
    console.log('Liked video:', videos[currentVideoIndex].id);
    // Handle like functionality
  };

  const handleComment = () => {
    console.log('Comment on video:', videos[currentVideoIndex].id);
    // Handle comment functionality
  };

  const handleShare = () => {
    console.log('Share video:', videos[currentVideoIndex].id);
    // Handle share functionality
  };

  if (videos.length === 0) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-2xl mb-4">📱</div>
          <p>No videos available</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Current and adjacent videos for smooth transitions */}
      {videos.map((video, index) => {
        const isActive = index === currentVideoIndex;
        const isVisible = Math.abs(index - currentVideoIndex) <= 1;
        
        if (!isVisible) return null;

        return (
          <div
            key={video.id}
            className={`absolute inset-0 transition-transform duration-300 ease-out ${
              index < currentVideoIndex 
                ? '-translate-y-full' 
                : index > currentVideoIndex 
                ? 'translate-y-full' 
                : 'translate-y-0'
            }`}
          >
            <VideoPlayer
              video={video}
              isActive={isActive}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
              currentUser={currentUser}
            />
          </div>
        );
      })}

      {/* Video Progress Indicator */}
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-2">
          {videos.map((_, index) => (
            <div
              key={index}
              className={`w-1 h-8 rounded-full transition-colors ${
                index === currentVideoIndex ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoFeed;
