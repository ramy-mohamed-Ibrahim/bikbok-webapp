/**
 * User authentication utilities with test credentials
 */
import { User } from '../types';

// Test user credentials
const TEST_CREDENTIALS = [
  {
    username: '1',
    password: '1'
  },
  {
    username: '01111222691',
    password: '01111222691'
  }
];

/**
 * Authenticate user with username/password
 */
export const authenticateUser = async (username: string, password: string): Promise<User | null> => {
  // Check test credentials
  if (username === TEST_CREDENTIALS.username && password === TEST_CREDENTIALS.password) {
    const testUser: User = {
      id: 'test_user_1',
      username: '1',
      displayName: 'Test User',
      avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/1fd563f8-bac5-49d2-b4d4-405f6cd6d1a9.jpg',
      verified: true,
      followers: 1250,
      following: 89,
      followersList: [],
      followingList: [],
      coins: 0, // Initialize with 0 coins
      isLiveStreaming: false
    };

    // Save to localStorage
    localStorage.setItem('bikBokUser', JSON.stringify(testUser));
    return testUser;
  }

  // Regular authentication would go here
  return null;
};

/**
 * Update user coins
 */
export const updateUserCoins = (userId: string, newCoinAmount: number): void => {
  try {
    const savedUser = localStorage.getItem('bikBokUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.id === userId) {
        user.coins = newCoinAmount;
        localStorage.setItem('bikBokUser', JSON.stringify(user));
      }
    }
  } catch (error) {
    console.error('Error updating user coins:', error);
  }
};

/**
 * Get user coins
 */
export const getUserCoins = (userId: string): number => {
  try {
    const savedUser = localStorage.getItem('bikBokUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user.id === userId) {
        return user.coins || 0;
      }
    }
  } catch (error) {
    console.error('Error getting user coins:', error);
  }
  return 0;
};
