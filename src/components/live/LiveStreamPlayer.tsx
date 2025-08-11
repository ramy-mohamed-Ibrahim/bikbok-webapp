/**
 * Live stream player component for viewing live broadcasts
 */
import React, { useState, useRef, useEffect } from 'react';
import { Eye, Heart, MessageCircle, Gift, Share, Users, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { LiveStream } from '../../types';
import GiftSystem from '../gifts/GiftSystem';
import '../gifts/GiftAnimations.css';

interface LiveStreamPlayerProps {
  stream: LiveStream;
  isStreamer?: boolean;
  onEndStream?: () => void;
  currentUser?: any;
}

const LiveStreamPlayer: React.FC<LiveStreamPlayerProps> = ({ 
  stream, 
  isStreamer = false,
  onEndStream,
  currentUser
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [chatMessages, setChatMessages] = useState<Array<{id: string, user: string, message: string}>>([
    { id: '1', user: 'viewer123', message: 'Amazing stream! 🔥' },
    { id: '2', user: 'fan_user', message: 'Love your content!' },
    { id: '3', user: 'music_lover', message: 'What song is this?' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    // Simulate live stream initialization
    if (videoRef.current && isStreamer) {
      // In a real app, this would initialize the camera/microphone
      navigator.mediaDevices?.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.log('Error accessing media devices:', err));
    }
  }, [isStreamer]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now().toString(),
        user: 'You',
        message: newMessage.trim()
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  const toggleMic = () => {
    setIsMicOn(!isMicOn);
    // In real app: stream.getAudioTracks()[0].enabled = !isMicOn;
  };

  const toggleCamera = () => {
    setIsCameraOn(!isCameraOn);
    // In real app: stream.getVideoTracks()[0].enabled = !isCameraOn;
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
      {/* Live Stream Video */}
      <div className="absolute inset-0">
        {isStreamer ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted={isMuted}
            playsInline
          />
        ) : (
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${stream.thumbnail})` }}
          >
            {/* Live overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30">
              <div className="absolute inset-0 animate-pulse bg-red-500/5"></div>
            </div>
          </div>
        )}
      </div>

      {/* Live Badge */}
      <div className="absolute top-4 left-4 z-50">
        <div className="flex items-center space-x-2">
          <div className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full flex items-center">
            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
            LIVE
          </div>
          <div className="px-3 py-1 bg-black/50 text-white text-sm rounded-full flex items-center">
            <Eye className="w-4 h-4 mr-1" />
            {stream.viewers.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Stream Controls (for streamers) */}
      {isStreamer && (
        <div className="absolute top-4 right-4 z-50 flex space-x-2">
          <button
            onClick={toggleMic}
            className={`p-3 rounded-full ${isMicOn ? 'bg-white/20' : 'bg-red-500'} text-white transition-colors`}
          >
            {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>
          <button
            onClick={toggleCamera}
            className={`p-3 rounded-full ${isCameraOn ? 'bg-white/20' : 'bg-red-500'} text-white transition-colors`}
          >
            {isCameraOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>
          <button
            onClick={onEndStream}
            className="px-4 py-2 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition-colors"
          >
            End Stream
          </button>
        </div>
      )}

      {/* Stream Info */}
      <div className="absolute bottom-20 left-4 right-80 z-30 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <img 
            src={stream.user.avatar} 
            alt={stream.user.displayName}
            className="w-12 h-12 rounded-full border-2 border-white object-cover"
          />
          <div>
            <h3 className="font-bold text-lg">{stream.user.displayName}</h3>
            <p className="text-sm text-gray-300">@{stream.user.username}</p>
          </div>
          {!isStreamer && (
            <button className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-medium transition-colors">
              Follow
            </button>
          )}
        </div>
        <h2 className="text-xl font-bold mb-2">{stream.title}</h2>
        {stream.description && (
          <p className="text-sm text-gray-300">{stream.description}</p>
        )}
      </div>

      {/* Live Chat */}
      <div className="absolute right-4 bottom-20 top-20 w-72 z-40">
        <div className="bg-black/70 backdrop-blur-sm rounded-lg h-full flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-white/20">
            <h3 className="text-white font-medium flex items-center">
              <MessageCircle className="w-4 h-4 mr-2" />
              Live Chat
            </h3>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="text-sm">
                <span className="text-blue-400 font-medium">{msg.user}:</span>
                <span className="text-white ml-2">{msg.message}</span>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-white/20">
            <div className="flex space-x-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Say something..."
                className="flex-1 px-3 py-2 bg-white/10 text-white placeholder-gray-400 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                onClick={handleSendMessage}
                className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute right-4 bottom-80 z-40 flex flex-col space-y-4">
        <button className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
          <Heart className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
          <Gift className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
          <Share className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default LiveStreamPlayer;