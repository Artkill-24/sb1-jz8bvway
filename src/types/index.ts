export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'order' | 'refund';
  metadata?: {
    orderId?: string;
    orderData?: OrderData;
    refundAmount?: number;
  };
}

export interface OrderData {
  id: string;
  orderNumber: string;
  status: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  shippingAddress: string;
  trackingNumber?: string;
  createdAt: Date;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export interface AdminConfig {
  openaiApiKey: string;
  shopifyApiKey: string;
  shopifyDomain: string;
  stripeApiKey: string;
  whatsappApiKey: string;
  whatsappPhoneNumber: string;
  companyName: string;
  companyLogo: string;
  welcomeMessage: string;
  fallbackMessage: string;
  escalationMessage: string;
  supportEmail: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  enabledFeatures: {
    orderLookup: boolean;
    refundProcessing: boolean;
    aiResponses: boolean;
    whatsappNotifications: boolean;
    humanEscalation: boolean;
    multiLanguage: boolean;
  };
}

export interface Theme {
  mode: 'light' | 'dark';
  toggle: () => void;
}

export interface AnalyticsData {
  totalChats: number;
  resolvedChats: number;
  averageResponseTime: number;
  escalatedChats: number;
  topQuestions: Array<{
    question: string;
    count: number;
  }>;
  dailyStats: Array<{
    date: string;
    chats: number;
    resolved: number;
  }>;
  languageStats: Array<{
    language: string;
    count: number;
  }>;
}

export interface ChatSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  resolved: boolean;
  escalated: boolean;
  language: string;
  messages: Message[];
  customerSatisfaction?: number;
}