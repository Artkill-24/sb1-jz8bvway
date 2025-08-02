import { OrderData, FAQItem, AdminConfig } from '../types';
import { AnalyticsData, ChatSession } from '../types';

// Mock data for demonstration
const mockOrders: OrderData[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    status: 'shipped',
    items: [
      { name: 'Wireless Headphones', quantity: 1, price: 199.99 },
      { name: 'Phone Case', quantity: 2, price: 24.99 }
    ],
    total: 249.97,
    shippingAddress: '123 Main St, New York, NY 10001',
    trackingNumber: 'TRK123456789',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    status: 'processing',
    items: [{ name: 'Smart Watch', quantity: 1, price: 299.99 }],
    total: 299.99,
    shippingAddress: '456 Oak Ave, Los Angeles, CA 90210',
    createdAt: new Date('2024-01-20')
  }
];

const mockFAQs: FAQItem[] = [
  {
    id: '1',
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days.',
    category: 'shipping',
    keywords: ['shipping', 'delivery', 'time', 'how long']
  },
  {
    id: '2',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for all items in original condition. Return shipping is free for defective items.',
    category: 'returns',
    keywords: ['return', 'refund', 'policy', 'exchange']
  },
  {
    id: '3',
    question: 'How can I track my order?',
    answer: 'You can track your order using the tracking number sent to your email, or by entering your order number here.',
    category: 'tracking',
    keywords: ['track', 'tracking', 'order status', 'where is my order']
  }
];

// Mock analytics data
const mockAnalytics: AnalyticsData = {
  totalChats: 1247,
  resolvedChats: 1198,
  averageResponseTime: 1.8,
  escalatedChats: 49,
  topQuestions: [
    { question: 'Order status inquiry', count: 342 },
    { question: 'Shipping information', count: 298 },
    { question: 'Return/refund request', count: 187 },
    { question: 'Product information', count: 156 },
    { question: 'Payment issues', count: 89 }
  ],
  dailyStats: [
    { date: '2024-01-15', chats: 45, resolved: 43 },
    { date: '2024-01-16', chats: 52, resolved: 49 },
    { date: '2024-01-17', chats: 38, resolved: 37 },
    { date: '2024-01-18', chats: 61, resolved: 58 },
    { date: '2024-01-19', chats: 47, resolved: 45 },
    { date: '2024-01-20', chats: 55, resolved: 52 },
    { date: '2024-01-21', chats: 43, resolved: 41 }
  ],
  languageStats: [
    { language: 'English', count: 847 },
    { language: 'Spanish', count: 234 },
    { language: 'Italian', count: 166 }
  ]
};

// Simulated API services
export const apiService = {
  // Shopify API simulation
  async getOrderByNumber(orderNumber: string): Promise<OrderData | null> {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
    return mockOrders.find(order => 
      order.orderNumber.toLowerCase().includes(orderNumber.toLowerCase())
    ) || null;
  },

  async getOrderByEmail(email: string): Promise<OrderData[]> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real implementation, would filter by customer email
    return mockOrders;
  },

  // OpenAI API simulation
  async generateAIResponse(message: string, context?: any): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('order') && lowerMessage.includes('status')) {
      return "I can help you check your order status! Please provide your order number (e.g., ORD-2024-001) or email address.";
    }
    
    if (lowerMessage.includes('refund') || lowerMessage.includes('return')) {
      return "I understand you'd like to process a return or refund. I can help you with that! Please provide your order number so I can look up your purchase details.";
    }
    
    if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
      return "For shipping questions: Standard delivery takes 3-5 business days, while express shipping takes 1-2 business days. Would you like to track a specific order?";
    }
    
    return "I'm here to help! I can assist you with order status, returns, refunds, shipping questions, and more. What would you like to know?";
  },

  // WhatsApp API simulation
  async sendWhatsAppNotification(phoneNumber: string, message: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`WhatsApp notification sent to ${phoneNumber}: ${message}`);
    return Math.random() > 0.1; // 90% success rate
  },

  // Human escalation
  async escalateToHuman(sessionId: string, context: any): Promise<{ success: boolean; ticketId?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (Math.random() > 0.05) { // 95% success rate
      return {
        success: true,
        ticketId: `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      };
    }
    
    return { success: false };
  },

  // Stripe API simulation
  async processRefund(orderId: string, amount: number): Promise<{ success: boolean; refundId?: string }> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (Math.random() > 0.1) { // 90% success rate
      return {
        success: true,
        refundId: `rf_${Math.random().toString(36).substr(2, 9)}`
      };
    }
    
    return { success: false };
  },

  // Analytics
  async getAnalytics(): Promise<AnalyticsData> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockAnalytics;
  },

  async saveChatSession(session: ChatSession): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // In real implementation, would save to database
    console.log('Chat session saved:', session);
    return true;
  },

  // FAQ search
  searchFAQs(query: string): FAQItem[] {
    const lowerQuery = query.toLowerCase();
    return mockFAQs.filter(faq => 
      faq.keywords.some(keyword => lowerQuery.includes(keyword)) ||
      faq.question.toLowerCase().includes(lowerQuery) ||
      faq.answer.toLowerCase().includes(lowerQuery)
    );
  },

  // Admin configuration
  async saveConfig(config: AdminConfig): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.setItem('adminConfig', JSON.stringify(config));
    return true;
  },

  async loadConfig(): Promise<AdminConfig> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const stored = localStorage.getItem('adminConfig');
    if (stored) {
      return JSON.parse(stored);
    }
    
    return {
      openaiApiKey: '',
      shopifyApiKey: '',
      shopifyDomain: '',
      stripeApiKey: '',
      whatsappApiKey: '',
      whatsappPhoneNumber: '',
      companyName: 'Your Store',
      companyLogo: '',
      welcomeMessage: 'Hi! How can I help you today?',
      fallbackMessage: "I'm sorry, I didn't understand that. Can you please rephrase your question?",
      escalationMessage: 'Let me connect you with a human agent who can better assist you.',
      supportEmail: 'support@yourstore.com',
      brandColors: {
        primary: '#3B82F6',
        secondary: '#1F2937',
        accent: '#10B981'
      },
      enabledFeatures: {
        orderLookup: true,
        refundProcessing: true,
        aiResponses: true,
        whatsappNotifications: false,
        humanEscalation: true,
        multiLanguage: true
      }
    };
  }
};