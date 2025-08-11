/**
 * Video information component displaying user details and video description
 */
import React from 'react';
import { Music, Verified } from 'lucide-react';
import { Video } from '../types';
import FollowSystem from './social/FollowSystem';

interface VideoInfoProps {
  video: Video;
  currentUser?: any;
}

const VideoInfo: React.FC<VideoInfoProps> = ({ video, currentUser }) => {
  const formatFollowers = (count: number): string => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <div className="fixed bottom-20 left-4 right-20 z-30 text-white">
      {/* User Info */}
      <div className="flex items-center space-x-3 mb-3">
        <span className="text-lg font-semibold">@{video.user.username}</span>
        {video.user.verified && (
          <Verified className="w-5 h-5 text-blue-500 fill-current" />
        )}
        {currentUser && currentUser.id !== video.user.id && (
          <div className="scale-75">
            <FollowSystem
              currentUser={currentUser}
              targetUser={video.user}
            />
          </div>
        )}
      </div>

      {/* Video Description */}
      <p className="text-sm mb-3 leading-relaxed">
        {video.description}
      </p>

      {/* Music Info */}
      <div className="flex items-center space-x-2 mb-2">
        <Music className="w-4 h-4" />
        <span className="text-sm text-gray-300 truncate">
          {video.music}
        </span>
      </div>

      {/* Additional User Stats */}
      <div className="flex items-center space-x-4 text-xs text-gray-400">
        <span>{formatFollowers(video.user.followers)} followers</span>
        <span>•</span>
        <span>{video.user.following} following</span>
      </div>
    </div>
  );
};

export default VideoInfo;
