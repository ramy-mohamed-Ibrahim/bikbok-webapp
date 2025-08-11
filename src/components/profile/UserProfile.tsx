/**
 * User profile component showing user details and follow stats
 */
import React, { useState, useEffect } from 'react';
import { Users, Video, Heart, Eye, Settings, Share, MoreHorizontal } from 'lucide-react';
import { User, Video as VideoType, FollowRelationship } from '../../types';
import FollowSystem from '../social/FollowSystem';
import EditProfileModal from './EditProfileModal';

interface UserProfileProps {
  /** Profile user to display */
  user: User;
  /** Current logged-in user */
  currentUser?: User;
  /** Optional list of videos for the user */
  videos?: VideoType[];
  /** Close handler for modal wrapper */
  onClose?: () => void;
  /** Callback when the profile user is updated */
  onUserUpdate?: (user: User) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({
  user,
  currentUser,
  videos = [],
  onClose,
  onUserUpdate,
}) => {
  const [activeTab, setActiveTab] = useState<'videos' | 'liked' | 'followers' | 'following'>('videos');
  const [followersList, setFollowersList] = useState<User[]>([]);
  const [followingList, setFollowingList] = useState<User[]>([]);
  const [userStats, setUserStats] = useState({
    totalLikes: 0,
    totalViews: 0,
    videosCount: videos.length,
  });
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    // Calculate user stats
    const totalLikes = videos.reduce((sum, video) => sum + video.likes, 0);
    const totalViews = videos.reduce((sum, video) => sum + video.likes * 10, 0); // Estimate views

    setUserStats({
      totalLikes,
      totalViews,
      videosCount: videos.length,
    });

    // Load followers/following data
    loadFollowData();
  }, [videos, user.id]);

  /**
   * Load mock follow data
   */
  const loadFollowData = () => {
    const followData: FollowRelationship[] = JSON.parse(localStorage.getItem('bikbok_follows') || '[]');

    // Mock followers/following for demo
    const mockFollowers: User[] = [
      {
        id: 'follower1',
        username: 'fan_user_1',
        displayName: 'Fan User 1',
        avatar:
          'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/6388bb0a-9486-442a-8dd5-0d485974add0.jpg',
        verified: false,
        followers: 500,
        following: 200,
      },
      {
        id: 'follower2',
        username: 'fan_user_2',
        displayName: 'Fan User 2',
        avatar:
          'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/b6c3db90-dc6c-4636-940c-f51429151f21.jpg',
        verified: true,
        followers: 1200,
        following: 400,
      },
    ];

    setFollowersList(mockFollowers);
    setFollowingList(mockFollowers.slice(0, 1));
  };

  /**
   * Format a number into K/M short forms
   */
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toPrecision(2)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const isOwnProfile = currentUser?.id === user.id;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white">
      {/* Profile Header */}
      <div className="relative">
        {/* Cover Photo */}
        <div className="h-48 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"></div>

        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-16 mb-4">
            <div className="flex items-end space-x-4">
              <img
                src={user.avatar}
                alt={user.displayName}
                className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
              />
              <div className="pb-2">
                <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                  {user.displayName}
                  {user.verified && (
                    <svg className="w-6 h-6 text-blue-500 ml-2" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </h1>
                <p className="text-gray-600">@{user.username}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              {isOwnProfile ? (
                <>
                  <button
                    onClick={() => setShowEdit(true)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: `${user.displayName} on BikBok`,
                          text: `Check out @${user.username} on BikBok!`,
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Profile link copied to clipboard!');
                      }
                    }}
                    className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Share className="w-4 h-4" />
                  </button>
                </>
              ) : currentUser ? (
                <>
                  <FollowSystem currentUser={currentUser} targetUser={user} />
                  <button className="p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </>
              ) : null}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-8 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(user.following)}</div>
              <div className="text-sm text-gray-600">Following</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(user.followers)}</div>
              <div className="text-sm text-gray-600">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(userStats.totalLikes)}</div>
              <div className="text-sm text-gray-600">Likes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{formatNumber(userStats.totalViews)}</div>
              <div className="text-sm text-gray-600">Views</div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-6">
            <p className="text-gray-700">
              {user.bio && user.bio.trim().length > 0
                ? user.bio
                : `Creating amazing content on BikBok! ✨ ${user.verified ? '• Verified Creator' : ''}`}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8 px-6">
          {[
            { id: 'videos', label: 'Videos', count: userStats.videosCount, icon: Video },
            { id: 'liked', label: 'Liked', count: Math.floor(userStats.totalLikes / 10), icon: Heart },
            { id: 'followers', label: 'Followers', count: user.followers, icon: Users },
            { id: 'following', label: 'Following', count: user.following, icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
                <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                  {formatNumber(tab.count)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'videos' && (
          <div className="grid grid-cols-3 gap-4">
            {videos.length > 0 ? (
              videos.map((video) => (
                <div
                  key={video.id}
                  className="aspect-[9/16] bg-gray-100 rounded-lg overflow-hidden relative group cursor-pointer"
                >
                  <img src={video.thumbnail} alt={video.description} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                  <div className="absolute bottom-2 left-2 text-white text-sm flex items-center">
                    <Eye className="w-4 h-4 mr-1" />
                    {formatNumber(video.likes * 10)}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No videos yet</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'followers' && (
          <div className="space-y-4">
            {followersList.map((follower) => (
              <div key={follower.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <img
                    src={follower.avatar}
                    alt={follower.displayName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-900">{follower.displayName}</h3>
                    <p className="text-sm text-gray-600">@{follower.username}</p>
                    <p className="text-xs text-gray-500">{formatNumber(follower.followers)} followers</p>
                  </div>
                </div>
                {currentUser && currentUser.id !== follower.id && (
                  <FollowSystem currentUser={currentUser} targetUser={follower} />
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'following' && (
          <div className="space-y-4">
            {followingList.map((following) => (
              <div key={following.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <img
                    src={following.avatar}
                    alt={following.displayName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-gray-900">{following.displayName}</h3>
                    <p className="text-sm text-gray-600">@{following.username}</p>
                    <p className="text-xs text-gray-500">{formatNumber(following.followers)} followers</p>
                  </div>
                </div>
                {currentUser && currentUser.id !== following.id && (
                  <FollowSystem currentUser={currentUser} targetUser={following} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {isOwnProfile && showEdit && currentUser && (
        <EditProfileModal
          isOpen={showEdit}
          onClose={() => setShowEdit(false)}
          user={currentUser}
          onUpdate={onUserUpdate}
        />
      )}
    </div>
  );
};

export default UserProfile;
