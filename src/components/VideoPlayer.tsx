/**
 * Main video player component for displaying individual videos
 */
import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Video } from '../types';
import VideoControls from './VideoControls';
import VideoInfo from './VideoInfo';

interface VideoPlayerProps {
  video: Video;
  isActive: boolean;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  currentUser?: any;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  video, 
  isActive, 
  onLike, 
  onComment, 
  onShare,
  currentUser 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log('Auto-play was prevented:', error);
            setIsPlaying(false);
          });
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const togglePlayPause = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (isPlaying) {
        video.pause();
        setIsPlaying(false);
      } else {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          await playPromise;
          setIsPlaying(true);
        }
      }
    } catch (error) {
      console.log('Play/pause error:', error);
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoClick = async () => {
    await togglePlayPause();
    setShowControls(true);
    setTimeout(() => setShowControls(false), 2000);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Video Element */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        onClick={handleVideoClick}
        poster={video.thumbnail}
      >
        {/* Using image as video placeholder since we don't have actual videos */}
        <source src={video.url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Video Placeholder (since we're using images) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center cursor-pointer"
        style={{ backgroundImage: `url(${video.url})` }}
        onClick={handleVideoClick}
      >
        {/* Play/Pause Overlay */}
        {showControls && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/50 rounded-full p-4">
              {isPlaying ? (
                <Pause className="w-12 h-12 text-white" />
              ) : (
                <Play className="w-12 h-12 text-white ml-1" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Volume Control */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors z-40"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5" />
        )}
      </button>

      {/* Video Progress Bar */}
      <div className="absolute bottom-4 left-4 right-24 h-1 bg-white/20 rounded-full z-30">
        <div className="h-full bg-white rounded-full w-1/3"></div>
      </div>

      {/* Video Info */}
      <VideoInfo video={video} currentUser={currentUser} />

      {/* Video Controls */}
      <VideoControls
        video={video}
        onLike={onLike}
        onComment={onComment}
        onShare={onShare}
        currentUser={currentUser}
      />
    </div>
  );
};

export default VideoPlayer;
