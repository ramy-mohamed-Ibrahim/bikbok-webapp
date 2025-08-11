/**
 * Main home page component for the BikBok-like application
 */
import React, { useState, useEffect } from 'react';
import { X, Gift } from 'lucide-react';
import TopNavigation from '../components/TopNavigation';
import BottomNavigation from '../components/BottomNavigation';
import VideoFeed from '../components/VideoFeed';
import AuthModal from '../components/auth/AuthModal';
import VideoUploader from '../components/upload/VideoUploader';
import VideoRecorder from '../components/upload/VideoRecorder';
import LiveStreamPlayer from '../components/live/LiveStreamPlayer';
import UserProfile from '../components/profile/UserProfile';
import Settings from '../components/settings/Settings';
import { getAllVideos, saveUserVideo, getActiveLiveStreams, saveLiveStream } from '../utils/videoStorage';
import { Video, User, LiveStream } from '../types';
import GiftSystem from '../components/gifts/GiftSystem';

/**
 * Home page provides tabs, feed, live, create, profile, and settings.
 * It also hosts the GiftSystem modal and a floating Gift button during live streams.
 */
const Home: React.FC = () => {
  const [activeTopTab, setActiveTopTab] = useState<'following' | 'foryou'>('foryou');
  const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'discover' | 'create' | 'inbox' | 'profile'>('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showVideoUploader, setShowVideoUploader] = useState(false);
  const [showVideoRecorder, setShowVideoRecorder] = useState(false);
  const [showLiveStream, setShowLiveStream] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [liveStreams, setLiveStreams] = useState<LiveStream[]>([]);
  const [currentLiveStream, setCurrentLiveStream] = useState<LiveStream | null>(null);

  // Gifts modal visibility
  const [showGiftsModal, setShowGiftsModal] = useState(false);

  useEffect(() => {
    // Load current user from localStorage
    const savedUser = localStorage.getItem('bikBokUser');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user data:', error);
      }
    }

    // Load videos and live streams
    loadVideos();
    loadLiveStreams();
  }, []);

  /**
   * Refresh videos from storage
   */
  const loadVideos = () => {
    const allVideos = getAllVideos();
    setVideos(allVideos);
  };

  /**
   * Refresh active live streams
   */
  const loadLiveStreams = () => {
    const activeStreams = getActiveLiveStreams();
    
    // Add demo live stream for testing gifts
    const demoLiveStream = {
      id: 'demo_live_stream',
      user: {
        id: 'demo_streamer_1',
        username: 'streaming_star',
        displayName: 'Sarah Streaming',
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/0ad53be6-c640-40c4-a741-e3465864921f.jpg',
        verified: true,
        followers: 1200000,
        following: 500,
        coins: 50000
      },
      title: '🔴 LIVE: Testing Gifts & Having Fun!',
      thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/eab48266-2192-40a1-89a6-8293c0e0e893.jpg',
      viewers: 15678,
      isLive: true,
      startedAt: new Date().toISOString(),
      description: 'Join me for a fun live stream! Send gifts to test the new gift system 🎁✨',
      category: 'Entertainment'
    };
    
    // Always include demo stream at the beginning
    setLiveStreams([demoLiveStream, ...activeStreams]);
  };

  // Filter videos based on active tab
  const displayVideos = activeTopTab === 'foryou' ? videos : videos.filter(v =>
    currentUser?.followingList?.includes(v.user.id) || v.user.id === currentUser?.id
  );

  /**
   * Handle bottom tab switches
   * - Ensures Home button reliably returns to the feed by closing overlays and live stream.
   */
  const handleBottomTabChange = (tab: 'home' | 'discover' | 'create' | 'inbox' | 'profile') => {
    // Special handling for Home: close all modals/overlays and exit live
    if (tab === 'home') {
      setActiveBottomTab('home');
      setActiveTopTab('foryou'); // default to For You on home
      // Close overlays/modals
      setShowLiveStream(false);
      setCurrentLiveStream(null);
      setShowProfile(false);
      setShowSettings(false);
      setShowVideoUploader(false);
      setShowVideoRecorder(false);
      setShowAuthModal(false);
      setShowGiftsModal(false);
      // Smoothly scroll to top of feed
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        window.scrollTo(0, 0);
      }
      return;
    }

    // Default behavior for other tabs
    setActiveBottomTab(tab);
    
    // Handle different sections
    switch (tab) {
      case 'create':
        if (currentUser) {
          setShowVideoUploader(true);
        } else {
          setAuthMode('login');
          setShowAuthModal(true);
        }
        break;
      case 'discover':
        // Placeholder: show discover hints/CTA in current UI
        break;
      case 'inbox':
        if (currentUser) {
          // Placeholder for inbox
        } else {
          setAuthMode('login');
          setShowAuthModal(true);
        }
        break;
      case 'profile':
        if (currentUser) {
          setShowProfile(true);
        } else {
          setAuthMode('register');
          setShowAuthModal(true);
        }
        break;
      default:
        break;
    }
  };

  /**
   * Open authentication modal
   */
  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  /**
   * Called when auth completes successfully
   */
  const handleAuthSuccess = () => {
    console.log('🎉 Home handleAuthSuccess called');
    setShowAuthModal(false);
    // Reload user data
    const savedUser = localStorage.getItem('bikBokUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        console.log('👤 Setting current user:', user);
        setCurrentUser(user);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
      }
    }
  };

  /**
   * Called when a user uploaded a video
   */
  const handleVideoUpload = (videoData: Video) => {
    if (currentUser) {
      saveUserVideo(videoData, currentUser.id);
      loadVideos(); // Refresh video list
    }
  };

  /**
   * Start a live stream for the current user
   */
  const handleStartLiveStream = () => {
    if (!currentUser) return;

    const liveStream: LiveStream = {
      id: Date.now().toString(),
      user: currentUser,
      title: `${currentUser.displayName}'s Live Stream`,
      thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/f0a822f7-3ff6-4de5-882e-955c5ca0bfcb.jpg',
      viewers: Math.floor(Math.random() * 1000) + 50,
      isLive: true,
      startedAt: new Date().toISOString(),
      description: 'Live streaming on BikBok!',
      category: 'Entertainment'
    };

    saveLiveStream(liveStream, currentUser.id);
    setCurrentLiveStream(liveStream);
    setShowLiveStream(true);
    loadLiveStreams();
  };

  /**
   * End current live stream player
   */
  const handleEndLiveStream = () => {
    setShowLiveStream(false);
    setCurrentLiveStream(null);
    loadLiveStreams();
  };

  /**
   * Update user object across app
   */
  const handleUserUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  /**
   * Update currentUser coins in state and storage after gifting
   */
  const handleCoinsUpdated = (newAmount: number) => {
    if (!currentUser) return;
    const updated = { ...currentUser, coins: newAmount };
    setCurrentUser(updated);
    try {
      localStorage.setItem('bikBokUser', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to persist updated coins', e);
    }
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      {/* Top Navigation */}
      <TopNavigation 
        activeTab={activeTopTab} 
        onTabChange={setActiveTopTab}
        onOpenAuth={openAuthModal}
        currentUser={currentUser}
        onOpenSettings={() => setShowSettings(true)}
      />

      {/* Main Content */}
      <div className="pt-16 pb-16">
        {showLiveStream && currentLiveStream ? (
          <>
            <LiveStreamPlayer 
              stream={currentLiveStream}
              isStreamer={currentUser?.id === currentLiveStream.user.id}
              onEndStream={handleEndLiveStream}
            />
            {/* Floating Gifts Button - ensures gifts always work during live */}
            <button
              onClick={() => {
                if (!currentUser) {
                  setAuthMode('login');
                  setShowAuthModal(true);
                  return;
                }
                setShowGiftsModal(true);
              }}
              className="fixed bottom-24 right-4 z-[90] px-4 py-3 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg flex items-center space-x-2"
              aria-label="Open gifts"
              title="Send Gift"
            >
              <Gift className="w-5 h-5" />
              <span>Send Gift</span>
            </button>
          </>
        ) : activeBottomTab === 'home' ? (
          <VideoFeed videos={displayVideos} currentUser={currentUser} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-6xl mb-4">
                {activeBottomTab === 'discover' && '🔍'}
                {activeBottomTab === 'create' && '📹'}
                {activeBottomTab === 'inbox' && '💬'}
                {activeBottomTab === 'profile' && '👤'}
              </div>
              <h2 className="text-2xl font-bold mb-2 capitalize">
                {activeBottomTab}
              </h2>
              <div className="space-y-4">
                <p className="text-gray-400">
                  {activeBottomTab === 'discover' && 'Discover trending content and hashtags'}
                  {activeBottomTab === 'create' && 'Create and upload your own videos'}
                  {activeBottomTab === 'inbox' && 'View your messages and notifications'}
                  {activeBottomTab === 'profile' && 'Manage your profile and settings'}
                </p>
                
                {/* Enhanced Create Section */}
                {activeBottomTab === 'create' && currentUser && (
                  <div className="space-y-4">
                    <div className="flex flex-col space-y-3">
                      <button
                        onClick={() => setShowVideoUploader(true)}
                        className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                      >
                        📹 Upload Video
                      </button>
                      <button
                        onClick={handleStartLiveStream}
                        className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                      >
                        🔴 Start Your Live Stream
                      </button>
                      <button
                        onClick={() => setShowVideoRecorder(true)}
                        className="px-6 py-3 bg-black hover:bg-gray-900 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                      >
                        🎥 Record Video
                      </button>
                      <button
                        onClick={() => {
                          const demoStream = {
                            id: 'demo_live_stream_test',
                            user: {
                              id: 'demo_streamer_1',
                              username: 'streaming_star',
                              displayName: 'Sarah Streaming',
                              avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/e3cc1e0b-60a7-4853-b823-6c0ceb3c686a.jpg',
                              verified: true,
                              followers: 1200000,
                              following: 500,
                              coins: 50000
                            },
                            title: '🎁 GIFT TESTING STREAM - Send Me Gifts!',
                            thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/3a3805b5-6107-42d4-ada8-198185beb8e9.jpg',
                            viewers: 12543,
                            isLive: true,
                            startedAt: new Date().toISOString(),
                            description: 'Perfect stream for testing the gift system! Try all the animated gifts 🌹🎩👧💪🐱',
                            category: 'Entertainment'
                          };
                          setCurrentLiveStream(demoStream);
                          setShowLiveStream(true);
                        }}
                        className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-lg font-bold transition-all transform hover:scale-105"
                      >
                        🎁 Join Gift Testing Stream
                        <div className="text-xs mt-1 opacity-90">Perfect for testing all gift animations!</div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Demo Live Stream Button */}
                {activeBottomTab === 'discover' && (
                  <div className="max-w-md mx-auto mb-8">
                    <button
                      onClick={() => {
                        const demoStream = {
                          id: 'demo_live_stream',
                          user: {
                            id: 'demo_streamer_1',
                            username: 'streaming_star',
                            displayName: 'Sarah Streaming',
                            avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/36eb370e-f892-45ef-9122-031453744fb4.jpg',
                            verified: true,
                            followers: 1200000,
                            following: 500,
                            coins: 50000
                          },
                          title: '🔴 LIVE: Testing Gifts & Having Fun!',
                          thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/923a343e-1ff6-444b-a275-cedf148b34d6.jpg',
                          viewers: 15678,
                          isLive: true,
                          startedAt: new Date().toISOString(),
                          description: 'Join me for a fun live stream! Send gifts to test the new gift system 🎁✨',
                          category: 'Entertainment'
                        };
                        setCurrentLiveStream(demoStream);
                        setShowLiveStream(true);
                      }}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-xl font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all transform hover:scale-105 shadow-lg"
                    >
                      🎁 Test Gift System - Join Demo Live Stream
                      <div className="text-sm font-normal mt-1 opacity-90">
                        Perfect for testing all gift animations!
                      </div>
                    </button>
                  </div>
                )}

                {/* Live Streams Section */}
                {activeBottomTab === 'discover' && liveStreams.length > 0 && (
                  <div className="max-w-md mx-auto">
                    <h3 className="text-white text-lg font-medium mb-4">🔴 Live Now</h3>
                    <div className="space-y-3">
                      {liveStreams.slice(0, 3).map((stream) => (
                        <div
                          key={stream.id}
                          onClick={() => {
                            setCurrentLiveStream(stream);
                            setShowLiveStream(true);
                          }}
                          className="flex items-center space-x-3 bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
                        >
                          <img
                            src={stream.user.avatar}
                            alt={stream.user.displayName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1 text-left">
                            <p className="font-medium text-white">{stream.user.displayName}</p>
                            <p className="text-sm text-gray-300">{stream.title}</p>
                            <p className="text-xs text-red-400">👁 {stream.viewers.toLocaleString()} watching</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeBottomTab} 
        onTabChange={handleBottomTabChange} 
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
        initialTab={authMode}
      />

      {/* Video Uploader Modal */}
      {showVideoUploader && currentUser && (
        <VideoUploader
          onClose={() => setShowVideoUploader(false)}
          onUpload={handleVideoUpload}
          currentUser={currentUser}
        />
      )}

      {/* Video Recorder Modal */}
      {showVideoRecorder && currentUser && (
        <VideoRecorder
          isOpen={showVideoRecorder}
          onClose={() => setShowVideoRecorder(false)}
          currentUser={currentUser}
          onSave={(videoData) => {
            // Store recorded video using existing persistence + refresh feed
            saveUserVideo(videoData, currentUser.id)
            loadVideos()
            setActiveBottomTab('home')
          }}
        />
      )}

      {/* User Profile Modal */}
      {showProfile && currentUser && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-y-auto">
          <div className="min-h-screen py-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-end mb-4 px-4">
                <button
                  onClick={() => setShowProfile(false)}
                  className="p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <UserProfile
                user={currentUser}
                currentUser={currentUser}
                videos={videos.filter(v => v.user.id === currentUser.id)}
                onClose={() => setShowProfile(false)}
                onUserUpdate={handleUserUpdate}
              />
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && currentUser && (
        <Settings
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
          currentUser={currentUser}
          onUserUpdate={handleUserUpdate}
        />
      )}

      {/* Gift System Modal - shown during live, uses current user coins */}
      {currentUser && currentLiveStream && (
        <GiftSystem
          isOpen={showGiftsModal}
          onClose={() => setShowGiftsModal(false)}
          currentUser={currentUser}
          recipientUser={currentLiveStream.user}
          onGiftSent={() => {
            // Close modal as soon as a gift is sent (extra safety; GiftSystem also closes itself)
            setShowGiftsModal(false)
          }}
          onCoinsUpdated={handleCoinsUpdated}
        />
      )}
    </div>
  );
};

export default Home;
