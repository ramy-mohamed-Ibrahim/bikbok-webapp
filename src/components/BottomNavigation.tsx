/**
 * Bottom navigation component for main app navigation
 */
import React from 'react';
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: 'home' | 'discover' | 'create' | 'inbox' | 'profile';
  onTabChange: (tab: 'home' | 'discover' | 'create' | 'inbox' | 'profile') => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'discover', icon: Search, label: 'Discover' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'inbox', icon: MessageCircle, label: 'Inbox' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-gray-800">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isCreate = item.id === 'create';

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as any)}
              className={`flex flex-col items-center justify-center p-2 min-w-[64px] ${
                isCreate ? 'relative' : ''
              }`}
            >
              {isCreate ? (
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
              ) : (
                <Icon 
                  className={`w-6 h-6 ${
                    isActive ? 'text-white' : 'text-gray-400'
                  }`} 
                />
              )}
              <span 
                className={`text-xs mt-1 ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;
