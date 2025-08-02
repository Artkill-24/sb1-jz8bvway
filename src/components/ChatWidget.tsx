import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2, Package, RefreshCw, Moon, Sun, User, Star, Globe, MessageSquare as WhatsAppIcon } from 'lucide-react';
import { Message, OrderData } from '../types';
import { apiService } from '../services/api';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import clsx from 'clsx';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const [showSatisfaction, setShowSatisfaction] = useState(false);
  const [satisfaction, setSatisfaction] = useState<number | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { mode, toggle } = useTheme();
  const { t, i18n } = useTranslation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add welcome message
      const welcomeMessage: Message = {
        id: '1',
        content: t('chat.welcome'),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length, t]);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setCurrentLanguage(lang);
    
    // Update welcome message in new language
    if (messages.length > 0 && messages[0].id === '1') {
      const updatedMessages = [...messages];
      updatedMessages[0] = {
        ...updatedMessages[0],
        content: t('chat.welcome')
      };
      setMessages(updatedMessages);
    }
  };

  const handleEscalation = async () => {
    setIsLoading(true);
    try {
      const result = await apiService.escalateToHuman('current-session', { messages });
      
      if (result.success) {
        setIsEscalated(true);
        const escalationMessage: Message = {
          id: Date.now().toString(),
          content: t('chat.escalated'),
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, escalationMessage]);
        
        // Send WhatsApp notification if enabled
        await apiService.sendWhatsAppNotification(
          '+1234567890', // This would come from user profile
          `New escalated chat session. Ticket ID: ${result.ticketId}`
        );
      }
    } catch (error) {
      console.error('Escalation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSatisfactionRating = (rating: number) => {
    setSatisfaction(rating);
    setShowSatisfaction(false);
    
    const thankYouMessage: Message = {
      id: Date.now().toString(),
      content: t('chat.thankYou'),
      sender: 'ai',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, thankYouMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      // Check if it's an order lookup request
      const orderNumberMatch = inputValue.match(/(?:ORD|order|#)\s*[-]?\s*(\d{4}[-]\d{3})/i);
      
      if (orderNumberMatch) {
        const orderNumber = orderNumberMatch[0];
        const orderData = await apiService.getOrderByNumber(orderNumber);
        
        if (orderData) {
          const orderMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: t('order.found'),
            sender: 'ai',
            timestamp: new Date(),
            type: 'order',
            metadata: { orderId: orderData.id, orderData }
          };
          setMessages(prev => [...prev, orderMessage]);
        } else {
          const notFoundMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: t('order.notFound'),
            sender: 'ai',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, notFoundMessage]);
        }
      } else {
        // Generate AI response
        const aiResponse = await apiService.generateAIResponse(inputValue);
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: aiResponse,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I'm sorry, I'm experiencing some technical difficulties. Please try again in a moment.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleRefund = async (orderId: string, amount: number) => {
    setIsLoading(true);
    try {
      const result = await apiService.processRefund(orderId, amount);
      
      const refundMessage: Message = {
        id: Date.now().toString(),
        content: result.success 
          ? t('order.refundSuccess', { amount: amount.toFixed(2) })
          : t('order.refundError'),
        sender: 'ai',
        timestamp: new Date(),
        type: result.success ? 'refund' : 'text'
      };
      
      setMessages(prev => [...prev, refundMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now().toString(),
        content: "There was an error processing your refund. Please try again or contact support.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
    
    // Show satisfaction survey after successful interaction
    if (!showSatisfaction && !isEscalated && messages.length > 4) {
      setTimeout(() => setShowSatisfaction(true), 2000);
    }
  };

  const OrderCard = ({ orderData }: { orderData: OrderData }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 mt-2">
      <div className="flex items-center gap-2 mb-3">
        <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        <span className="font-semibold text-gray-900 dark:text-white">{t('order.status')} {orderData.orderNumber}</span>
        <span className={clsx(
          "px-2 py-1 rounded-full text-xs font-medium",
          orderData.status === 'shipped' && "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
          orderData.status === 'processing' && "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
          orderData.status === 'delivered' && "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
        )}>
          {orderData.status}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
        <div>
          <strong>{t('order.items')}:</strong>
          <ul className="mt-1 ml-4">
            {orderData.items.map((item, index) => (
              <li key={index}>• {item.name} (Qty: {item.quantity}) - ${item.price}</li>
            ))}
          </ul>
        </div>
        <div><strong>{t('order.total')}:</strong> ${orderData.total.toFixed(2)}</div>
        <div><strong>{t('order.date')}:</strong> {format(orderData.createdAt, 'MMM dd, yyyy')}</div>
        {orderData.trackingNumber && (
          <div><strong>{t('order.tracking')}:</strong> {orderData.trackingNumber}</div>
        )}
      </div>
      
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => handleRefund(orderData.id, orderData.total)}
          disabled={isLoading}
          className="flex items-center gap-1 px-3 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          {t('order.refund')}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className={clsx(
          "fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-50 flex items-center justify-center",
          "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
          "text-white transition-all duration-300 hover:scale-105"
        )}
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 h-[500px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl z-40 flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold">{t('admin.title')}</h3>
                  <p className="text-sm text-blue-100">{isEscalated ? 'Human Agent' : 'AI Assistant'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Language Selector */}
                <select
                  value={currentLanguage}
                  onChange={(e) => changeLanguage(e.target.value)}
                  className="bg-white/10 text-white text-xs rounded px-2 py-1 border-0 focus:ring-1 focus:ring-white/30"
                >
                  <option value="en" className="text-gray-900">EN</option>
                  <option value="es" className="text-gray-900">ES</option>
                  <option value="it" className="text-gray-900">IT</option>
                </select>
                
                <button
                  onClick={toggle}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx(
                    "flex",
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={clsx(
                      "max-w-[80%] px-4 py-2 rounded-2xl",
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                    )}
                  >
                    <p className="text-sm">{message.content}</p>
                    {message.type === 'order' && message.metadata?.orderData && (
                      <OrderCard orderData={message.metadata.orderData} />
                    )}
                    <p className="text-xs opacity-70 mt-1">
                      {format(message.timestamp, 'HH:mm')}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Satisfaction Survey */}
              {showSatisfaction && !satisfaction && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl max-w-[90%]">
                    <p className="text-sm text-gray-900 dark:text-white mb-3">{t('chat.satisfaction')}</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => handleSatisfactionRating(rating)}
                          className="p-1 hover:bg-yellow-100 dark:hover:bg-yellow-900/20 rounded transition-colors"
                        >
                          <Star className="w-4 h-4 text-yellow-500 hover:fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-2xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('chat.typing')}</p>
                    <div className="flex items-center gap-1">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              {!isEscalated && (
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={handleEscalation}
                    disabled={isLoading}
                    className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                  >
                    <User className="w-3 h-3" />
                    {t('chat.escalate')}
                  </button>
                </div>
              )}
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('chat.placeholder')}
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white disabled:opacity-50"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className="w-10 h-10 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}