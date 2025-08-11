/**
 * Video controls component with like, comment, share, and profile actions
 */
import React, { useState } from 'react';
import { Heart, MessageCircle, Share, MoreHorizontal, Music } from 'lucide-react';
import { Video } from '../types';
import FollowSystem from './social/FollowSystem';

interface VideoControlsProps {
  video: Video;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  currentUser?: any;
}

const VideoControls: React.FC<VideoControlsProps> = ({ video, onLike, onComment, onShare, currentUser }) => {
  const [isLiked, setIsLiked] = useState(video.isLiked);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike();
  };

  const formatCount = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="fixed right-4 bottom-20 flex flex-col items-center space-y-6 z-40">
      {/* User Avatar */}
      <div className="relative">
        <img
          src={video.user.avatar}
          alt={video.user.displayName}
          className="w-12 h-12 rounded-full border-2 border-white object-cover"
        />
        {currentUser && currentUser.id !== video.user.id && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <FollowSystem
              currentUser={currentUser}
              targetUser={video.user}
            />
          </div>
        )}
      </div>

      {/* Like Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleLike}
          className={`p-3 rounded-full transition-all ${
            isLiked ? 'bg-red-500 text-white' : 'bg-black/50 text-white hover:bg-gray-800'
          }`}
        >
          <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
        </button>
        <span className="text-white text-xs font-medium mt-1">
          {formatCount(video.likes + (isLiked && !video.isLiked ? 1 : 0))}
        </span>
      </div>

      {/* Comment Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={onComment}
          className="p-3 bg-black/50 rounded-full text-white hover:bg-gray-800 transition-colors"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
        <span className="text-white text-xs font-medium mt-1">
          {formatCount(video.comments)}
        </span>
      </div>

      {/* Share Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={onShare}
          className="p-3 bg-black/50 rounded-full text-white hover:bg-gray-800 transition-colors"
        >
          <Share className="w-6 h-6" />
        </button>
        <span className="text-white text-xs font-medium mt-1">
          {formatCount(video.shares)}
        </span>
      </div>

      {/* More Options */}
      <button className="p-3 bg-black/50 rounded-full text-white hover:bg-gray-800 transition-colors">
        <MoreHorizontal className="w-6 h-6" />
      </button>

      {/* Music Note */}
      <div className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center animate-spin-slow">
        <Music className="w-5 h-5 text-white" />
      </div>
    </div>
  );
};

export default VideoControls;
