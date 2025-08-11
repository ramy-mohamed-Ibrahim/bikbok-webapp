/**
 * EditProfileModal component provides UI to edit display name, bio, avatar, and social links
 */
import React, { useState } from 'react';
import { X, Type, Image as ImageIcon, AlignLeft, Link as LinkIcon, Check } from 'lucide-react';
import { User } from '../../types';

interface EditProfileModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** Close handler */
  onClose: () => void;
  /** Current user object */
  user: User;
  /** Callback when user updates are saved */
  onUpdate?: (user: User) => void;
}

/**
 * Persist user to localStorage and notify parent
 */
const persistUser = (user: User, onUpdate?: (u: User) => void) => {
  try {
    localStorage.setItem('bikBokUser', JSON.stringify(user));
    onUpdate?.(user);
  } catch (e) {
    console.error('Failed to persist user', e);
  }
};

const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose, user, onUpdate }) => {
  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [bio, setBio] = useState(user.bio || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [social, setSocial] = useState({
    instagram: user.social?.instagram || '',
    tiktok: user.social?.tiktok || '',
    youtube: user.social?.youtube || '',
    website: user.social?.website || '',
  });

  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState<string | null>(null);

  if (!isOpen) return null;

  /**
   * Save one section at a time based on key
   */
  const handleSave = async (section: 'name' | 'bio' | 'avatar' | 'social') => {
    setSaving(true);
    try {
      const updated: User = {
        ...user,
        ...(section === 'name' ? { displayName } : {}),
        ...(section === 'bio' ? { bio } : {}),
        ...(section === 'avatar' ? { avatar } : {}),
        ...(section === 'social' ? { social } : {}),
      };
      persistUser(updated, onUpdate);
      setSavedFlag(section);
      setTimeout(() => setSavedFlag(null), 1500);
    } finally {
      setSaving(false);
    }
  };

  /**
   * Render action card with header, content, and save button
   */
  const ActionCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    description: string;
    children: React.ReactNode;
    onSave: () => void;
    saving: boolean;
    success: boolean;
  }> = ({ icon, title, description, children, onSave, saving, success }) => (
    <div className="p-5 border-2 border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="p-2 bg-gray-100 rounded-lg mr-3">{icon}</div>
          <div>
            <div className="font-semibold text-gray-900">{title}</div>
            <div className="text-sm text-gray-600">{description}</div>
          </div>
        </div>
        {success && (
          <span className="inline-flex items-center text-green-600 text-sm">
            <Check className="w-4 h-4 mr-1" /> Saved
          </span>
        )}
      </div>
      <div className="space-y-3">{children}</div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={onSave}
          disabled={saving}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Type className="w-6 h-6 text-gray-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Edit Profile</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Change Display Name */}
          <ActionCard
            icon={<Type className="w-5 h-5 text-gray-700" />}
            title="Change Display Name"
            description="Update your public name shown on your profile"
            onSave={() => handleSave('name')}
            saving={saving}
            success={savedFlag === 'name'}
          >
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Enter new display name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </ActionCard>

          {/* Update Bio */}
          <ActionCard
            icon={<AlignLeft className="w-5 h-5 text-gray-700" />}
            title="Update Bio"
            description="Tell people more about you"
            onSave={() => handleSave('bio')}
            saving={saving}
            success={savedFlag === 'bio'}
          >
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Write a short bio..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
            />
          </ActionCard>

          {/* Change Profile Photo */}
          <ActionCard
            icon={<ImageIcon className="w-5 h-5 text-gray-700" />}
            title="Change Profile Photo"
            description="Paste an image URL to update your avatar"
            onSave={() => handleSave('avatar')}
            saving={saving}
            success={savedFlag === 'avatar'}
          >
            <div className="flex items-center space-x-3">
              <img
                src={avatar || user.avatar}
                alt="Preview"
                className="w-14 h-14 rounded-full object-cover border"
              />
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <p className="text-xs text-gray-500">Tip: Use a high-quality square image URL.</p>
          </ActionCard>

          {/* Update Social Links */}
          <ActionCard
            icon={<LinkIcon className="w-5 h-5 text-gray-700" />}
            title="Update Social Links"
            description="Add or edit your social profiles"
            onSave={() => handleSave('social')}
            saving={saving}
            success={savedFlag === 'social'}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={social.instagram}
                onChange={(e) => setSocial((s) => ({ ...s, instagram: e.target.value }))}
                placeholder="Instagram username"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={social.tiktok}
                onChange={(e) => setSocial((s) => ({ ...s, tiktok: e.target.value }))}
                placeholder="TikTok username"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={social.youtube}
                onChange={(e) => setSocial((s) => ({ ...s, youtube: e.target.value }))}
                placeholder="YouTube channel"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="url"
                value={social.website}
                onChange={(e) => setSocial((s) => ({ ...s, website: e.target.value }))}
                placeholder="Website URL"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </ActionCard>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
