/**
 * Settings component with purchase coins, messages, and security options
 */
import React, { useState } from 'react';
import { 
  X, Settings as SettingsIcon, Coins, MessageCircle, Shield, 
  ChevronRight, DollarSign, Lock, Eye, EyeOff, User, Bell,
  CreditCard, Trash2, Download, LogOut
} from 'lucide-react';
import { User } from '../../types';
import CoinPurchase from '../payment/CoinPurchase';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onUserUpdate: (user: User) => void;
}

const Settings: React.FC<SettingsProps> = ({ isOpen, onClose, currentUser, onUserUpdate }) => {
  const [activeSection, setActiveSection] = useState<'main' | 'coins' | 'messages' | 'security'>('main');
  const [showCoinPurchase, setShowCoinPurchase] = useState(false);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    privateAccount: false,
    showOnlineStatus: true,
    allowDirectMessages: true
  });
  const [changePassword, setChangePassword] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [messages] = useState([
    {
      id: '1',
      from: { name: 'Sarah Johnson', avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/893385b5-1266-4976-86ea-6a1bfeffc71b.jpg', username: 'dance_queen' },
      message: 'Hey! Loved your latest video 🔥',
      timestamp: '2 hours ago',
      unread: true
    },
    {
      id: '2', 
      from: { name: 'Mike Chen', avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/d7cd716e-9524-4a64-9744-3716498030d0.jpg', username: 'comedy_king' },
      message: 'Want to collaborate on a video?',
      timestamp: '1 day ago',
      unread: false
    },
    {
      id: '3',
      from: { name: 'Emma Wilson', avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/348321d3-7045-4e4e-b8c7-61d7b7155c5e.jpg', username: 'food_lover' },
      message: 'Thanks for following! Check out my cooking tips',
      timestamp: '3 days ago',
      unread: false
    }
  ]);

  if (!isOpen) return null;

  const handleCoinsUpdated = (newAmount: number) => {
    const updatedUser = { ...currentUser, coins: newAmount };
    onUserUpdate(updatedUser);
    localStorage.setItem('bikBokUser', JSON.stringify(updatedUser));
  };

  const handlePasswordChange = () => {
    // In a real app, this would make an API call
    console.log('Password change requested');
    alert('Password change functionality would be implemented here');
    setChangePassword({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleSecurityToggle = (setting: string) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem('bikBokUser');
    onClose();
    window.location.reload();
  };

  const renderMainSettings = () => (
    <div className="space-y-2">
      {/* Account Section */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg mb-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.displayName}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{currentUser.displayName}</h3>
            <p className="text-gray-600">@{currentUser.username}</p>
            <div className="flex items-center mt-1">
              <Coins className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="text-sm font-medium text-gray-700">{currentUser.coins || 0} coins</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="space-y-1">
        <button
          onClick={() => setShowCoinPurchase(true)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Coins className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Purchase Coins</div>
              <div className="text-sm text-gray-600">Buy coins for gifts and premium features</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button
          onClick={() => setActiveSection('messages')}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MessageCircle className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Messages</div>
              <div className="text-sm text-gray-600">View your inbox and direct messages</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">2</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </button>

        <button
          onClick={() => setActiveSection('security')}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Security</div>
              <div className="text-sm text-gray-600">Privacy settings and account security</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        {/* Additional Settings */}
        <div className="border-t border-gray-200 pt-4 mt-6">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-gray-500" />
              <span className="font-medium text-gray-900">Notifications</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center space-x-3">
              <Download className="w-5 h-5 text-gray-500" />
              <span className="font-medium text-gray-900">Download My Data</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-4 hover:bg-red-50 rounded-lg transition-colors text-red-600"
          >
            <div className="flex items-center space-x-3">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  const renderMessages = () => (
    <div>
      <div className="flex items-center mb-6">
        <button
          onClick={() => setActiveSection('main')}
          className="mr-4 text-blue-500 hover:text-blue-600"
        >
          ← Back
        </button>
        <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
      </div>

      <div className="space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-lg border-2 transition-colors cursor-pointer ${
              message.unread
                ? 'border-blue-200 bg-blue-50 hover:bg-blue-100'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-start space-x-3">
              <img
                src={message.from.avatar}
                alt={message.from.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="font-medium text-gray-900">{message.from.name}</span>
                    <span className="text-gray-600 ml-2">@{message.from.username}</span>
                  </div>
                  <span className="text-sm text-gray-500">{message.timestamp}</span>
                </div>
                <p className="text-gray-700">{message.message}</p>
                {message.unread && (
                  <div className="mt-2">
                    <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">New</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
          <p className="text-gray-600">When you receive messages, they'll appear here</p>
        </div>
      )}
    </div>
  );

  const renderSecurity = () => (
    <div>
      <div className="flex items-center mb-6">
        <button
          onClick={() => setActiveSection('main')}
          className="mr-4 text-blue-500 hover:text-blue-600"
        >
          ← Back
        </button>
        <h3 className="text-lg font-semibold text-gray-900">Security & Privacy</h3>
      </div>

      <div className="space-y-6">
        {/* Change Password */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4 flex items-center">
            <Lock className="w-5 h-5 mr-2" />
            Change Password
          </h4>
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Current Password"
              value={changePassword.currentPassword}
              onChange={(e) => setChangePassword(prev => ({ ...prev, currentPassword: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="password"
              placeholder="New Password"
              value={changePassword.newPassword}
              onChange={(e) => setChangePassword(prev => ({ ...prev, newPassword: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={changePassword.confirmPassword}
              onChange={(e) => setChangePassword(prev => ({ ...prev, confirmPassword: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handlePasswordChange}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Update Password
            </button>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900 flex items-center">
            <Eye className="w-5 h-5 mr-2" />
            Privacy Settings
          </h4>
          
          {[
            { key: 'twoFactorEnabled', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security' },
            { key: 'privateAccount', label: 'Private Account', desc: 'Only followers can see your content' },
            { key: 'showOnlineStatus', label: 'Show Online Status', desc: 'Let others see when you\'re online' },
            { key: 'allowDirectMessages', label: 'Allow Direct Messages', desc: 'Receive messages from other users' }
          ].map((setting) => (
            <div key={setting.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">{setting.label}</div>
                <div className="text-sm text-gray-600">{setting.desc}</div>
              </div>
              <button
                onClick={() => handleSecurityToggle(setting.key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  securitySettings[setting.key as keyof typeof securitySettings]
                    ? 'bg-blue-500'
                    : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    securitySettings[setting.key as keyof typeof securitySettings]
                      ? 'translate-x-6'
                      : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Danger Zone */}
        <div className="border-t border-red-200 pt-6">
          <h4 className="font-medium text-red-900 mb-4 flex items-center">
            <Trash2 className="w-5 h-5 mr-2" />
            Danger Zone
          </h4>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
            Delete Account
          </button>
          <p className="text-sm text-gray-600 mt-2">
            This action cannot be undone. All your data will be permanently deleted.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
        <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <SettingsIcon className="w-6 h-6 text-gray-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Settings</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeSection === 'main' && renderMainSettings()}
            {activeSection === 'messages' && renderMessages()}
            {activeSection === 'security' && renderSecurity()}
          </div>
        </div>
      </div>

      {/* Coin Purchase Modal */}
      <CoinPurchase
        isOpen={showCoinPurchase}
        onClose={() => setShowCoinPurchase(false)}
        currentUser={currentUser}
        onCoinsUpdated={handleCoinsUpdated}
      />
    </>
  );
};

export default Settings;
