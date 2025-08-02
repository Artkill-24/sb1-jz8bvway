import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, Save, Eye, MessageSquare, Package, CreditCard, Moon, Sun, BarChart3, Palette, MessageCircle } from 'lucide-react';
import { AdminConfig } from '../types';
import { apiService } from '../services/api';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from 'react-i18next';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { BrandingSettings } from './BrandingSettings';
import clsx from 'clsx';

export function AdminDashboard() {
  const [config, setConfig] = useState<AdminConfig | null>(null);
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const { mode, toggle } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const loadedConfig = await apiService.loadConfig();
      setConfig(loadedConfig);
    } catch (error) {
      console.error('Failed to load config:', error);
    }
  };

  const handleSave = async () => {
    if (!config) return;
    
    setIsSaving(true);
    try {
      await apiService.saveConfig(config);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } catch (error) {
      console.error('Failed to save config:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const updateConfig = (updates: Partial<AdminConfig>) => {
    if (!config) return;
    setConfig({ ...config, ...updates });
  };

  const updateFeature = (feature: keyof AdminConfig['enabledFeatures'], enabled: boolean) => {
    if (!config) return;
    setConfig({
      ...config,
      enabledFeatures: {
        ...config.enabledFeatures,
        [feature]: enabled
      }
    });
  };

  if (!config) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'integrations', name: 'Integrations', icon: Package },
    { id: 'branding', name: 'Branding', icon: Palette },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'responses', name: 'Responses', icon: MessageSquare },
    { id: 'preview', name: 'Preview', icon: Eye }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                {t('admin.title')}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggle}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                {mode === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <motion.button
                onClick={handleSave}
                disabled={isSaving}
                className={clsx(
                  "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all",
                  saveSuccess
                    ? "bg-green-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-400"
                )}
                whileTap={{ scale: 0.95 }}
              >
                <Save className="w-4 h-4" />
                {isSaving ? t('admin.saving') : saveSuccess ? t('admin.saved') : t('admin.save')}
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                      activeTab === tab.id
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-r-2 border-blue-600"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
            >
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.general')} Settings</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t('branding.companyName')}
                      </label>
                      <input
                        type="text"
                        value={config.companyName}
                        onChange={(e) => updateConfig({ companyName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Support Email
                      </label>
                      <input
                        type="email"
                        value={config.supportEmail}
                        onChange={(e) => updateConfig({ supportEmail: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Welcome Message
                      </label>
                      <input
                        type="text"
                        value={config.welcomeMessage}
                        onChange={(e) => updateConfig({ welcomeMessage: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Escalation Message
                      </label>
                      <input
                        type="text"
                        value={config.escalationMessage}
                        onChange={(e) => updateConfig({ escalationMessage: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Fallback Message
                    </label>
                    <textarea
                      value={config.fallbackMessage}
                      onChange={(e) => updateConfig({ fallbackMessage: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Features</h3>
                    <div className="space-y-4">
                      {Object.entries(config.enabledFeatures).map(([feature, enabled]) => (
                        <div key={feature} className="flex items-center justify-between">
                          <span className="text-gray-700 dark:text-gray-300 capitalize">
                            {t(`features.${feature}` as any)}
                          </span>
                          <button
                            onClick={() => updateFeature(feature as keyof AdminConfig['enabledFeatures'], !enabled)}
                            className={clsx(
                              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                              enabled ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-600"
                            )}
                          >
                            <span
                              className={clsx(
                                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                                enabled ? "translate-x-6" : "translate-x-1"
                              )}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'integrations' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.integrations')}</h2>
                  
                  <div className="space-y-6">
                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <MessageSquare className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-gray-900 dark:text-white">OpenAI API</h3>
                      </div>
                      <input
                        type="password"
                        placeholder="sk-..."
                        value={config.openaiApiKey}
                        onChange={(e) => updateConfig({ openaiApiKey: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <Package className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-gray-900 dark:text-white">Shopify Integration</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="your-store.myshopify.com"
                          value={config.shopifyDomain}
                          onChange={(e) => updateConfig({ shopifyDomain: e.target.value })}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        />
                        <input
                          type="password"
                          placeholder="API Key"
                          value={config.shopifyApiKey}
                          onChange={(e) => updateConfig({ shopifyApiKey: e.target.value })}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        />
                      </div>
                    </div>

                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-gray-900 dark:text-white">Stripe Integration</h3>
                      </div>
                      <input
                        type="password"
                        placeholder="sk_..."
                        value={config.stripeApiKey}
                        onChange={(e) => updateConfig({ stripeApiKey: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      />
                    </div>

                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-4">
                        <MessageCircle className="w-5 h-5 text-green-600" />
                        <h3 className="font-semibold text-gray-900 dark:text-white">WhatsApp Integration</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          type="password"
                          placeholder="WhatsApp API Key"
                          value={config.whatsappApiKey}
                          onChange={(e) => updateConfig({ whatsappApiKey: e.target.value })}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        />
                        <input
                          type="tel"
                          placeholder="+1234567890"
                          value={config.whatsappPhoneNumber}
                          onChange={(e) => updateConfig({ whatsappPhoneNumber: e.target.value })}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'branding' && (
                <BrandingSettings config={config} updateConfig={updateConfig} />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsDashboard />
              )}

              {activeTab === 'responses' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.responses')} Templates</h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Configure automated responses for common questions. The AI will use these as a base and enhance them contextually.
                  </p>
                  
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      🚧 Response template management is coming soon! For now, the AI uses built-in responses and learns from interactions.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'preview' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.preview')}</h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    This shows what your customers will see when they interact with the support widget.
                  </p>
                  
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-6 min-h-[400px] relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <p className="text-gray-500 dark:text-gray-400">
                        Check the bottom-right corner for the live widget preview!
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}