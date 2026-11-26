export interface UserProfile {
  name: string;
  userId: string;
  avatarChar: string;
  avatarUrl?: string;
  role: string;
  email: string;
  phone: string;
  emailVerified: boolean;
  joinedOn: string;
  lastLoginAt: string;
  updatedAt: string;
}

export interface ChatbotItem {
  id: string;
  name: string;
  role: string;
  domain: string;
  enabled: boolean;
  model: string;
  tokenCount: number;
  messageCount: number;
  welcomeMessage: string;
  themeColor: string;
  avatarUrl?: string | null;
  instructions?: string;
  advancedRules?: string[];
  knowledgeText?: string;
  widgetPosition?: 'bottom-right' | 'bottom-left';
  chatTitle?: string;
  chatSubtitle?: string;
  knowledgeFiles: { name: string; size: string; status: 'ready' | 'syncing' }[];
  faqsCount: number;
  updatedAt: string;
}
