/**
 * Video storage utilities for user-generated content
 */
import { Video, LiveStream } from '../types';

export interface StoredVideo extends Video {
  userId: string;
  uploadedAt: string;
}

export interface StoredLiveStream extends LiveStream {
  userId: string;
  endedAt?: string;
}

/**
 * Save user-uploaded video
 */
export const saveUserVideo = (video: Video, userId: string): void => {
  try {
    const storageKey = 'bikbok_user_videos';
    const existingVideos = localStorage.getItem(storageKey);
    const videos: StoredVideo[] = existingVideos ? JSON.parse(existingVideos) : [];
    
    const storedVideo: StoredVideo = {
      ...video,
      userId,
      uploadedAt: new Date().toISOString()
    };
    
    videos.unshift(storedVideo); // Add to beginning
    localStorage.setItem(storageKey, JSON.stringify(videos));
    
    console.log('✅ Video saved successfully:', storedVideo);
  } catch (error) {
    console.error('❌ Error saving video:', error);
  }
};

/**
 * Get all user videos
 */
export const getUserVideos = (userId?: string): StoredVideo[] => {
  try {
    const storageKey = 'bikbok_user_videos';
    const data = localStorage.getItem(storageKey);
    const videos: StoredVideo[] = data ? JSON.parse(data) : [];
    
    if (userId) {
      return videos.filter(video => video.userId === userId);
    }
    
    return videos.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  } catch (error) {
    console.error('Error retrieving videos:', error);
    return [];
  }
};

/**
 * Get all videos (mock + user-generated)
 */
export const getAllVideos = (): Video[] => {
  const userVideos = getUserVideos();
  const mockVideos = getMockVideos();
  
  // Combine and sort by creation date
  const allVideos = [...userVideos, ...mockVideos];
  return allVideos.sort((a, b) => {
    const aDate = 'uploadedAt' in a ? new Date(a.uploadedAt) : new Date(a.createdAt);
    const bDate = 'uploadedAt' in b ? new Date(b.uploadedAt) : new Date(b.createdAt);
    return bDate.getTime() - aDate.getTime();
  });
};

/**
 * Save live stream
 */
export const saveLiveStream = (stream: LiveStream, userId: string): void => {
  try {
    const storageKey = 'bikbok_live_streams';
    const existingStreams = localStorage.getItem(storageKey);
    const streams: StoredLiveStream[] = existingStreams ? JSON.parse(existingStreams) : [];
    
    const storedStream: StoredLiveStream = {
      ...stream,
      userId
    };
    
    streams.unshift(storedStream);
    localStorage.setItem(storageKey, JSON.stringify(streams));
    
    console.log('✅ Live stream saved successfully:', storedStream);
  } catch (error) {
    console.error('❌ Error saving live stream:', error);
  }
};

/**
 * Get active live streams
 */
export const getActiveLiveStreams = (): StoredLiveStream[] => {
  try {
    const storageKey = 'bikbok_live_streams';
    const data = localStorage.getItem(storageKey);
    const streams: StoredLiveStream[] = data ? JSON.parse(data) : [];
    
    return streams.filter(stream => stream.isLive && !stream.endedAt);
  } catch (error) {
    console.error('Error retrieving live streams:', error);
    return [];
  }
};

/**
 * End live stream
 */
export const endLiveStream = (streamId: string): void => {
  try {
    const storageKey = 'bikbok_live_streams';
    const data = localStorage.getItem(storageKey);
    const streams: StoredLiveStream[] = data ? JSON.parse(data) : [];
    
    const updatedStreams = streams.map(stream => {
      if (stream.id === streamId) {
        return {
          ...stream,
          isLive: false,
          endedAt: new Date().toISOString()
        };
      }
      return stream;
    });
    
    localStorage.setItem(storageKey, JSON.stringify(updatedStreams));
    console.log('✅ Live stream ended successfully');
  } catch (error) {
    console.error('❌ Error ending live stream:', error);
  }
};

// Mock videos for demo
const getMockVideos = (): Video[] => {
  return [
    {
      id: '1',
      url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/9b654c64-b1bb-44c5-8338-229128e07d4c.jpg',
      thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/9b654c64-b1bb-44c5-8338-229128e07d4c.jpg',
      description: 'New dance challenge! Who can do this? 💃✨ #dance #challenge #viral',
      music: 'Trending Dance Beat - DJ Mix',
      user: {
        id: 'mock1',
        username: 'جوده صبري',
        displayName: 'جوده صبري',
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/5a365d86-ecf8-4567-bf6f-cb7ca9f20819.jpg',
        verified: true,
        followers: 2500000,
        following: 123
      },
      likes: 156000,
      comments: 8900,
      shares: 12000,
      isLiked: false,
      duration: 15,
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/87fab49e-dfad-49b3-bbea-eaec9d616525.jpg',
      thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/87fab49e-dfad-49b3-bbea-eaec9d616525.jpg',
      description: 'When you realize its Monday again 😅 #monday #mood #relatable',
      music: 'Comedy Sound Effect',
      user: {
        id: 'mock2',
        username: 'comedy_king',
        displayName: 'Mike Chen',
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/2d8facc5-cba9-432c-872d-c5c8c84646b1.jpg',
        verified: false,
        followers: 890000,
        following: 456
      },
      likes: 89000,
      comments: 5600,
      shares: 7800,
      isLiked: true,
      duration: 12,
      createdAt: '2024-01-14'
    }
  ];
};