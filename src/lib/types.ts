interface User {
  id: string;
  createdAt: string;
  email: string;
  password: string;
  role: string;
}

interface Influencer {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phoneNumber: string;
  socialMediaHandles: string;
  audienceDemographics: {
    ageRange: string;
    location: string;
    interests: string[];
  };
  contentThemes: string[];
  engagementRates: {
    likes: number;
    comments: number;
    shares: number;
  };
}

interface Marketer {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phoneNumber: string;
  company: string;
}

interface Campaign {
  id: string;
  createdAt: string;
  name: string;
  description: string;
  budget: number;
  influencerId: string;
  marketerId: string;
}

interface Partnership {
  id: string;
  createdAt: string;
  influencerId: string;
  marketerId: string;
  campaignId: string;
  contract: string;
  status: string;
}

interface Activity {
  id: string;
  action: string;
  userId: string;
  timestamp: string;
  type: string;
}

interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

interface Stat {
  label: string;
  value: string;
}

interface RecentActivity {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  type: string;
}

export {
  User,
  Influencer,
  Marketer,
  Campaign,
  Partnership,
  Activity,
  ApiResponse,
  PaginatedResponse,
  Stat,
  RecentActivity,
};