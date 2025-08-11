/**
 * Follow system component for managing user relationships
 */
import React, { useState, useEffect } from 'react';
import { UserPlus, UserMinus, Users, Heart, MessageCircle } from 'lucide-react';
import { User, FollowRelationship } from '../../types';

interface FollowSystemProps {
  currentUser: User;
  targetUser: User;
  onFollowChange?: (isFollowing: boolean) => void;
}

const FollowSystem: React.FC<FollowSystemProps> = ({ 
  currentUser, 
  targetUser, 
  onFollowChange 
}) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mutualFollowers, setMutualFollowers] = useState<User[]>([]);

  useEffect(() => {
    // Check if current user is following target user
    const followData = getFollowRelationships();
    const isCurrentlyFollowing = followData.some(
      rel => rel.followerId === currentUser.id && rel.followingId === targetUser.id
    );
    setIsFollowing(isCurrentlyFollowing);

    // Get mutual followers (mock data for demo)
    setMutualFollowers([
      {
        id: 'mutual1',
        username: 'friend_user',
        displayName: 'Friend User',
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/c83f568c-6884-4143-8e92-785813a8b47d.jpg',
        verified: false,
        followers: 1200,
        following: 300,
        followersList: [],
        followingList: []
      }
    ]);
  }, [currentUser.id, targetUser.id]);

  const getFollowRelationships = (): FollowRelationship[] => {
    const stored = localStorage.getItem('bikbok_follows');
    return stored ? JSON.parse(stored) : [];
  };

  const saveFollowRelationships = (relationships: FollowRelationship[]) => {
    localStorage.setItem('bikbok_follows', JSON.stringify(relationships));
  };

  const handleFollowToggle = async () => {
    if (currentUser.id === targetUser.id) return; // Can't follow yourself
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const followData = getFollowRelationships();
    
    if (isFollowing) {
      // Unfollow
      const updatedData = followData.filter(
        rel => !(rel.followerId === currentUser.id && rel.followingId === targetUser.id)
      );
      saveFollowRelationships(updatedData);
      setIsFollowing(false);
      onFollowChange?.(false);
    } else {
      // Follow
      const newRelationship: FollowRelationship = {
        id: Date.now().toString(),
        followerId: currentUser.id,
        followingId: targetUser.id,
        createdAt: new Date().toISOString()
      };
      followData.push(newRelationship);
      saveFollowRelationships(followData);
      setIsFollowing(true);
      onFollowChange?.(true);
    }
    
    setIsLoading(false);
  };

  if (currentUser.id === targetUser.id) {
    return (
      <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg font-medium cursor-not-allowed">
        You
      </button>
    );
  }

  return (
    <div className="flex flex-col space-y-2">
      {/* Follow Button */}
      <button
        onClick={handleFollowToggle}
        disabled={isLoading}
        className={`px-4 py-1 rounded-lg font-medium transition-all duration-200 flex items-center justify-center text-sm ${
          isFollowing
            ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            : 'bg-red-500 text-white hover:bg-red-600'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isLoading ? (
          <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <>
            {isFollowing ? (
              <>
                <UserMinus className="w-3 h-3 mr-1" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-3 h-3 mr-1" />
                Follow
              </>
            )}
          </>
        )}
      </button>

      {/* Additional Actions */}
      <div className="flex space-x-2">
        <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
          <MessageCircle className="w-4 h-4 mr-1" />
          Message
        </button>
        <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Mutual Followers */}
      {mutualFollowers.length > 0 && (
        <div className="text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <div className="flex -space-x-2">
              {mutualFollowers.slice(0, 3).map((user, index) => (
                <img
                  key={user.id}
                  src={user.avatar}
                  alt={user.displayName}
                  className="w-6 h-6 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
            <span>
              Followed by {mutualFollowers[0].displayName}
              {mutualFollowers.length > 1 && ` and ${mutualFollowers.length - 1} others you follow`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FollowSystem;