import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Upload, Eye } from 'lucide-react';
import { AdminConfig } from '../types';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

interface BrandingSettingsProps {
  config: AdminConfig;
  updateConfig: (updates: Partial<AdminConfig>) => void;
}

export function BrandingSettings({ config, updateConfig }: BrandingSettingsProps) {
  const [previewMode, setPreviewMode] = useState(false);
  const { t } = useTranslation();

  const updateBrandColor = (colorType: keyof AdminConfig['brandColors'], color: string) => {
    updateConfig({
      brandColors: {
        ...config.brandColors,
        [colorType]: color
      }
    });
  };

  const colorPresets = [
    { name: 'Blue', primary: '#3B82F6', secondary: '#1F2937', accent: '#10B981' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#374151', accent: '#F59E0B' },
    { name: 'Green', primary: '#10B981', secondary: '#1F2937', accent: '#3B82F6' },
    { name: 'Red', primary: '#EF4444', secondary: '#374151', accent: '#8B5CF6' },
    { name: 'Orange', primary: '#F97316', secondary: '#1F2937', accent: '#10B981' },
    { name: 'Pink', primary: '#EC4899', secondary: '#374151', accent: '#3B82F6' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.branding')}</h2>
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className={clsx(
            "flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors",
            previewMode
              ? "bg-blue-600 text-white"
              : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          )}
        >
          <Eye className="w-4 h-4" />
          {t('branding.preview')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Settings Panel */}
        <div className="space-y-6">
          {/* Company Info */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Company Information
            </h3>
            
            <div className="space-y-4">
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
                  {t('branding.logo')}
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={config.companyLogo}
                    onChange={(e) => updateConfig({ companyLogo: e.target.value })}
                    placeholder="https://example.com/logo.png"
                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <Upload className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Color Settings */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Brand Colors
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('branding.primaryColor')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={config.brandColors.primary}
                      onChange={(e) => updateBrandColor('primary', e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={config.brandColors.primary}
                      onChange={(e) => updateBrandColor('primary', e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('branding.secondaryColor')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={config.brandColors.secondary}
                      onChange={(e) => updateBrandColor('secondary', e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={config.brandColors.secondary}
                      onChange={(e) => updateBrandColor('secondary', e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('branding.accentColor')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={config.brandColors.accent}
                      onChange={(e) => updateBrandColor('accent', e.target.value)}
                      className="w-12 h-10 rounded-lg border border-gray-300 dark:border-gray-600"
                    />
                    <input
                      type="text"
                      value={config.brandColors.accent}
                      onChange={(e) => updateBrandColor('accent', e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Color Presets */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Quick Presets
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {colorPresets.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => updateConfig({ brandColors: { primary: preset.primary, secondary: preset.secondary, accent: preset.accent } })}
                      className="flex items-center gap-2 p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.primary }}></div>
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.secondary }}></div>
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.accent }}></div>
                      </div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Live Preview
          </h3>
          
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 min-h-[400px] relative overflow-hidden">
            {/* Mock Chat Widget Preview */}
            <div className="absolute bottom-4 right-4">
              <div 
                className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white"
                style={{ backgroundColor: config.brandColors.primary }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* Mock Chat Window */}
            {previewMode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute bottom-24 right-4 w-80 h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden"
              >
                {/* Header */}
                <div 
                  className="p-4 text-white flex items-center gap-3"
                  style={{ backgroundColor: config.brandColors.primary }}
                >
                  {config.companyLogo && (
                    <img src={config.companyLogo} alt="Logo" className="w-8 h-8 rounded-full bg-white/20" />
                  )}
                  <div>
                    <h3 className="font-semibold">{config.companyName}</h3>
                    <p className="text-sm opacity-90">AI Support</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 space-y-3">
                  <div className="flex justify-start">
                    <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-2xl max-w-[80%]">
                      <p className="text-sm text-gray-900 dark:text-white">{config.welcomeMessage}</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div 
                      className="px-4 py-2 rounded-2xl max-w-[80%] text-white"
                      style={{ backgroundColor: config.brandColors.primary }}
                    >
                      <p className="text-sm">Hello! I need help with my order.</p>
                    </div>
                  </div>
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full text-sm dark:bg-gray-700 dark:text-white"
                      disabled
                    />
                    <button 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: config.brandColors.primary }}
                      disabled
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
              <p className="text-sm">
                {previewMode ? 'Interactive preview of your chat widget' : 'Click "Preview" to see your chat widget in action'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}