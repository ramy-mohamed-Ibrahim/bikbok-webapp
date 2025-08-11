/**
 * Mock data for the BikBok-like application
 */
import { Video, User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'جوده صبري',
    displayName: 'جوده صبري',
    avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/e842135e-b9df-4878-8a04-7799ad5d5621.jpg',
    verified: true,
    followers: 2500000,
    following: 123
  },
  {
    id: '2',
    username: 'comedy_king',
    displayName: 'Mike Chen',
    avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/77e94638-eaa9-49d7-b435-9950a0bf7b21.jpg',
    verified: false,
    followers: 890000,
    following: 456
  },
  {
    id: '3',
    username: 'food_lover',
    displayName: 'Emma Wilson',
    avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/f2b4544e-027d-4058-b7a4-41ba6debc31e.jpg',
    verified: true,
    followers: 1200000,
    following: 789
  },
  {
    id: '4',
    username: 'travel_vlogger',
    displayName: 'Alex Rodriguez',
    avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/bf767e05-6c13-483d-878f-43346b201271.jpg',
    verified: true,
    followers: 3100000,
    following: 234
  }
];

export const mockVideos: Video[] = [
  {
    id: '1',
    url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/59d7832d-1a8f-4ee6-8a7f-956958526543.jpg',
    thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/59d7832d-1a8f-4ee6-8a7f-956958526543.jpg',
    description: 'New dance challenge! Who can do this? 💃✨ #dance #challenge #viral',
    music: 'Trending Dance Beat - DJ Mix',
    user: mockUsers[0],
    likes: 156000,
    comments: 8900,
    shares: 12000,
    isLiked: false,
    duration: 15,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/7ac76fe9-abac-4eb1-bb14-b919071ec001.jpg',
    thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/7ac76fe9-abac-4eb1-bb14-b919071ec001.jpg',
    description: 'When you realize its Monday again 😅 #monday #mood #relatable',
    music: 'Comedy Sound Effect',
    user: mockUsers[1],
    likes: 89000,
    comments: 5600,
    shares: 7800,
    isLiked: true,
    duration: 12,
    createdAt: '2024-01-14'
  },
  {
    id: '3',
    url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/daba84f6-9c56-47e1-8e96-7f7baa6988b0.jpg',
    thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/daba84f6-9c56-47e1-8e96-7f7baa6988b0.jpg',
    description: '60-second pasta recipe that will blow your mind! 🍝👨‍🍳 #cooking #recipe #pasta',
    music: 'Kitchen Vibes - Upbeat',
    user: mockUsers[2],
    likes: 234000,
    comments: 15600,
    shares: 18900,
    isLiked: false,
    duration: 60,
    createdAt: '2024-01-13'
  },
  {
    id: '4',
    url: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/ee3714b6-bd8f-46cc-94cf-c3a8af0e432b.jpg',
    thumbnail: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/ee3714b6-bd8f-46cc-94cf-c3a8af0e432b.jpg',
    description: 'Hidden gem in Bali! This place is absolutely stunning 🌴🌊 #travel #bali #paradise',
    music: 'Tropical Chill - Ambient',
    user: mockUsers[3],
    likes: 445000,
    comments: 23400,
    shares: 34500,
    isLiked: true,
    duration: 30,
    createdAt: '2024-01-12'
  }
];
