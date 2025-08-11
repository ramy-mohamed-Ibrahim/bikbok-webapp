/**
 * Authentication hook for managing user authentication state
 */
import { useState, useEffect, createContext, useContext } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar: string;
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
}

interface LoginCredentials {
  emailOrPhone: string;
  password: string;
}

interface RegisterData {
  email?: string;
  phone?: string;
  username: string;
  password: string;
  birthday: string;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthState = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage or API)
    const savedUser = localStorage.getItem('bikBokUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('bikBokUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock user data
      const mockUser: User = {
        id: '1',
        username: credentials.emailOrPhone.includes('@') 
          ? credentials.emailOrPhone.split('@')[0] 
          : 'user_' + Math.random().toString(36).substr(2, 9),
        email: credentials.emailOrPhone.includes('@') ? credentials.emailOrPhone : '',
        displayName: 'John Doe',
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/7f6b4515-22df-4203-85a7-9eeb837362b8.jpg',
        verified: false
      };

      setUser(mockUser);
      localStorage.setItem('bikBokUser', JSON.stringify(mockUser));
    } catch (error) {
      throw new Error('Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock user data
      const mockUser: User = {
        id: Date.now().toString(),
        username: userData.username,
        email: userData.email || '',
        displayName: userData.username,
        avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/7f6b4515-22df-4203-85a7-9eeb837362b8.jpg',
        verified: false
      };

      setUser(mockUser);
      localStorage.setItem('bikBokUser', JSON.stringify(mockUser));
    } catch (error) {
      throw new Error('Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bikBokUser');
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout
  };
};