/**
 * Type definitions for the BikBok-like application
 */

export interface SocialLinks {
  /** User social links (optional) */
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  website?: string;
}

export interface User {
  /** Unique user id */
  id: string;
  /** Username (handle) */
  username: string;
  /** Public display name */
  displayName: string;
  /** Avatar image URL */
  avatar: string;
  /** Verified badge */
  verified: boolean;
  /** Total followers count */
  followers: number;
  /** Total following count */
  following: number;
  /** Optional list of follower user IDs */
  followersList?: string[];
  /** Optional list of following user IDs */
  followingList?: string[];
  /** Live streaming state */
  isLiveStreaming?: boolean;
  /** Current live stream id */
  liveStreamId?: string;
  /** Wallet coins */
  coins?: number;

  /** User biography text (optional) */
  bio?: string;
  /** Social links (optional) */
  social?: SocialLinks;
}

export interface Video {
  /** Unique video id */
  id: string;
  /** Source URL */
  url: string;
  /** Thumbnail URL */
  thumbnail: string;
  /** Video description/caption */
  description: string;
  /** Music track name */
  music: string;
  /** Video owner */
  user: User;
  /** Engagement metrics */
  likes: number;
  comments: number;
  shares: number;
  /** Whether current user liked the video */
  isLiked: boolean;
  /** Duration in seconds */
  duration: number;
  /** ISO created at */
  createdAt: string;
  /** UGC flag */
  isUserGenerated?: boolean;
}

export interface Comment {
  /** Unique comment id */
  id: string;
  /** Comment author */
  user: User;
  /** Comment text */
  text: string;
  /** Likes on the comment */
  likes: number;
  /** Nested replies */
  replies: Comment[];
  /** ISO created at */
  createdAt: string;
}

export interface LiveStream {
  /** Unique stream id */
  id: string;
  /** Streamer user */
  user: User;
  /** Stream title */
  title: string;
  /** Thumbnail image */
  thumbnail: string;
  /** Live viewer count */
  viewers: number;
  /** Whether stream is live */
  isLive: boolean;
  /** ISO started at */
  startedAt: string;
  /** Optional description */
  description?: string;
  /** Optional category */
  category?: string;
}

export interface FollowRelationship {
  /** Relationship id */
  id: string;
  /** Follower user id */
  followerId: string;
  /** Following user id */
  followingId: string;
  /** ISO created at */
  createdAt: string;
}
