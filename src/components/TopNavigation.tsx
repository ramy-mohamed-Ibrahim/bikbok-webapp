/**
 * Top navigation component for the TikTok-like application
 */
import React from 'react';
import { Search, MessageCircle } from 'lucide-react';

interface TopNavigationProps {
  activeTab: 'following' | 'foryou';
  onTabChange: (tab: 'following' | 'foryou') => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
  currentUser?: any;
  onOpenSettings?: () => void;
}

const TopNavigation: React.FC<TopNavigationProps> = ({ activeTab, onTabChange, onOpenAuth, currentUser, onOpenSettings }) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left side - Search */}
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <Search className="w-6 h-6 text-white" />
        </button>

        {/* Center - Tab navigation */}
        <div className="flex items-center space-x-8">
          <button
            onClick={() => onTabChange('following')}
            className={`text-lg font-medium transition-colors ${
              activeTab === 'following' ? 'text-white' : 'text-gray-400'
            }`}
          >
            Following
          </button>
          <div className="w-px h-6 bg-gray-600" />
          <button
            onClick={() => onTabChange('foryou')}
            className={`text-lg font-medium transition-colors ${
              activeTab === 'foryou' ? 'text-white' : 'text-gray-400'
            }`}
          >
            For You
          </button>
        </div>

        {/* Right side - Messages & Profile */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => onOpenAuth?.('login')}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </button>
          
          {currentUser ? (
            <>
              {/* Coins Display */}
              <div className="flex items-center space-x-1 bg-yellow-500/20 px-3 py-1 rounded-full">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                </svg>
                <span className="text-white text-sm font-medium">
                  {((currentUser.coins || 0) >= 1000000) 
                    ? `${((currentUser.coins || 0) / 1000000).toFixed(1)}M`
                    : ((currentUser.coins || 0) >= 1000)
                    ? `${((currentUser.coins || 0) / 1000).toFixed(1)}K`
                    : (currentUser.coins || 0).toString()
                  }
                </span>
              </div>
              
              {/* Settings Button */}
              <button 
                onClick={onOpenSettings}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              
              {/* User Avatar */}
              <img
                src={currentUser.avatar}
                alt={currentUser.displayName}
                className="w-8 h-8 rounded-full object-cover border-2 border-white/20"
              />
            </>
          ) : (
            <button 
              onClick={() => onOpenAuth?.('login')}
              className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-full transition-colors"
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopNavigation;
