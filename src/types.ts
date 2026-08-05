export type ViewMode = 'landing' | 'canvas' | 'pricing' | 'docs' | 'history';
export type DeviceFrame = 'desktop' | 'tablet' | 'mobile';
export type ActiveTab = 'preview' | 'code' | 'split';
export type CodeLanguage = 'html' | 'react' | 'tailwind' | 'nextjs';

export interface ThemeOption {
  id: string;
  name: string;
  primaryGradient: string;
  badgeBg: string;
  borderHover: string;
  accentHex: string;
}

export interface GeneratedWebsite {
  id: string;
  title: string;
  prompt: string;
  summary: string;
  htmlCode: string;
  reactCode?: string;
  theme: string;
  framework: string;
  createdAt: string;
}

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  category: string;
  theme: string;
  previewUrl?: string;
  badge: string;
  htmlCode: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  tier: 'Free' | 'Pro' | 'Enterprise';
  creditsLeft: number;
}
