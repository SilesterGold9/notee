import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, User, Palette, Moon, Info, Check, Type, Globe, Download, Upload, Trash2, Database, Github, Linkedin, MessageSquare, Bug, Instagram, Sparkles } from 'lucide-react';
import { UserPreferences } from '../types';
import { THEME_COLORS } from '../utils';
import { t } from '../i18n';
import { Modal } from './Modal';

export const Settings = ({ 
  prefs, 
  onUpdatePrefs, 
  onBack,
  onReplayOnboarding,
  onExport,
  onImport,
  onDeleteAll
}: { 
  prefs: UserPreferences, 
  onUpdatePrefs: (p: UserPreferences) => void,
  onBack: () => void,
  onReplayOnboarding: () => void,
  onExport: () => void,
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void,
  onDeleteAll: () => void
}) => {
  const [name, setName] = useState(prefs.name);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState<'feature' | 'bug' | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const lang = prefs.language;

  const handleFeedbackSubmit = () => {
    if (!feedbackText.trim()) return;
    // In a real app, this would send to an API.
    alert(t('settings.feedback.success', lang));
    setFeedbackModalOpen(null);
    setFeedbackText('');
  };

  return (
    <div className="flex flex-col h-full bg-[var(--bg-primary)]">
      {/* Delete All Modal */}
      <Modal 
        isOpen={deleteModalOpen} 
        onClose={() => setDeleteModalOpen(false)}
        title={t('settings.delete_all.title', lang)}
        actions={
          <>
            <button onClick={() => setDeleteModalOpen(false)} className="px-4 py-2 rounded-xl font-medium text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-colors">{t('settings.cancel', lang)}</button>
            <button onClick={() => { setDeleteModalOpen(false); onDeleteAll(); }} className="px-5 py-2 rounded-xl font-medium text-white shadow-md transition-transform active:scale-95 bg-red-500">{t('settings.delete_all.confirm', lang)}</button>
          </>
        }
      >
        <p className="text-[15px]">{t('settings.delete_all.desc', lang)}</p>
      </Modal>

      {/* Feedback Modal */}
      <Modal 
        isOpen={feedbackModalOpen !== null} 
        onClose={() => setFeedbackModalOpen(null)}
        title={feedbackModalOpen === 'feature' ? t('settings.feature_request', lang) : t('settings.report_bug', lang)}
        actions={
          <>
            <button onClick={() => setFeedbackModalOpen(null)} className="px-4 py-2 rounded-xl font-medium text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] transition-colors">{t('settings.cancel', lang)}</button>
            <button onClick={handleFeedbackSubmit} disabled={!feedbackText.trim()} className="px-5 py-2 rounded-xl font-medium text-white shadow-md transition-transform active:scale-95 disabled:opacity-50" style={{ backgroundColor: prefs.themeColor }}>{t('settings.submit', lang)}</button>
          </>
        }
      >
        <p className="text-[14px] mb-4">{feedbackModalOpen === 'feature' ? t('settings.feature_request.desc', lang) : t('settings.report_bug.desc', lang)}</p>
        <textarea 
          className="w-full bg-[var(--bg-secondary)] rounded-xl p-3 text-[15px] text-[var(--text-main)] outline-none focus:ring-2 resize-none h-32"
          style={{ '--tw-ring-color': prefs.themeColor } as React.CSSProperties}
          placeholder="..."
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          autoFocus
        />
      </Modal>

      <div className="flex items-center justify-between px-8 pt-4 pb-4 bg-[var(--bg-primary)]/90 backdrop-blur-xl z-10 sticky top-0 border-b border-[var(--border-subtle)]">
        <button onClick={onBack} className="flex items-center text-[16px] active:opacity-70 transition-opacity p-2 rounded-full hover:bg-[var(--bg-secondary)]" style={{ color: prefs.themeColor }}>
          <ChevronLeft className="w-6 h-6 mr-1" strokeWidth={2.5} />
          <span className="font-medium">{t('settings.back', lang)}</span>
        </button>
        <h2 className="font-bold text-[24px] text-[var(--text-main)] font-serif">{t('settings.title', lang)}</h2>
        <div className="w-20"></div>
      </div>

      <div className="px-8 py-8 space-y-8 overflow-y-auto max-w-3xl mx-auto w-full">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center mb-3 ml-2">
            <User className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.profile', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.name', lang)}</span>
              <input 
                type="text" 
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  onUpdatePrefs({ ...prefs, name: e.target.value });
                }}
                className="text-right text-[var(--text-muted)] outline-none text-[16px] bg-transparent w-1/2 focus:text-[var(--text-main)] transition-colors"
              />
            </div>
          </div>
        </motion.div>

        {/* Magic Features */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
          <div className="flex items-center mb-3 ml-2">
            <Sparkles className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.magic', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <div className="flex flex-col">
                <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.magic.toggle', lang)}</span>
                <span className="text-[12px] text-[var(--text-faint)]">{t('settings.magic.desc', lang)}</span>
              </div>
              <button 
                onClick={() => onUpdatePrefs({ ...prefs, enableAI: !prefs.enableAI })}
                className={`w-12 h-7 rounded-full transition-colors relative flex items-center px-1 ${prefs.enableAI ? 'bg-green-500' : 'bg-[var(--border-subtle)]'}`}
              >
                <motion.div 
                  layout
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                  initial={false}
                  animate={{ x: prefs.enableAI ? 20 : 0 }}
                />
              </button>
            </div>
            
            {prefs.enableAI && (
              <>
                <div className="h-px bg-[var(--border-subtle)] mx-4 my-1"></div>
                <div className="px-4 py-3 flex flex-col bg-[var(--bg-primary)] rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.api_key', lang)}</span>
                    <a 
                      href="https://aistudio.google.com/app/apikey" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[12px] font-medium text-blue-500 hover:underline"
                    >
                      Get API Key
                    </a>
                  </div>
                  <input 
                    type="password" 
                    placeholder={t('settings.api_key.placeholder', lang)}
                    value={prefs.geminiApiKey || ''}
                    onChange={(e) => onUpdatePrefs({ ...prefs, geminiApiKey: e.target.value })}
                    className="w-full bg-[var(--bg-secondary)] rounded-xl px-3 py-2 text-[14px] outline-none focus:ring-2 transition-all text-[var(--text-main)] placeholder:text-[var(--text-faint)]"
                    style={{ '--tw-ring-color': prefs.themeColor } as React.CSSProperties}
                  />
                  <span className="text-[12px] text-[var(--text-faint)] mt-2">{t('settings.api_key.desc', lang)}</span>
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="flex items-center mb-3 ml-2">
            <Palette className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.appearance', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-4 mb-2">
            <div className="grid grid-cols-5 gap-3">
              {THEME_COLORS.map(color => (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  key={color.value}
                  onClick={() => onUpdatePrefs({ ...prefs, themeColor: color.value })}
                  className={`aspect-square rounded-xl flex items-center justify-center transition-all ${prefs.themeColor === color.value ? 'ring-4 ring-offset-4' : ''}`}
                  style={{ backgroundColor: color.value, '--tw-ring-color': color.value, '--tw-ring-offset-color': 'var(--bg-card)' } as React.CSSProperties}
                >
                  {prefs.themeColor === color.value && <Check className="w-5 h-5 text-white" />}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.dark_mode', lang)}</span>
              <button 
                onClick={() => onUpdatePrefs({ ...prefs, darkMode: !prefs.darkMode })}
                className={`w-12 h-7 rounded-full transition-colors relative flex items-center px-1 ${prefs.darkMode ? 'bg-green-500' : 'bg-[var(--border-subtle)]'}`}
              >
                <motion.div 
                  layout
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                  initial={false}
                  animate={{ x: prefs.darkMode ? 20 : 0 }}
                />
              </button>
            </div>
            <div className="h-px bg-[var(--border-subtle)] mx-4 my-1"></div>
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <div className="flex flex-col">
                <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.show_splash', lang)}</span>
                <span className="text-[12px] text-[var(--text-faint)]">{t('settings.show_splash.desc', lang)}</span>
              </div>
              <button 
                onClick={() => onUpdatePrefs({ ...prefs, showSplash: !prefs.showSplash })}
                className={`w-12 h-7 rounded-full transition-colors relative flex items-center px-1 ${prefs.showSplash ? 'bg-green-500' : 'bg-[var(--border-subtle)]'}`}
              >
                <motion.div 
                  layout
                  className="w-5 h-5 bg-white rounded-full shadow-sm"
                  initial={false}
                  animate={{ x: prefs.showSplash ? 20 : 0 }}
                />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Typography & Language */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center mb-3 ml-2">
            <Type className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.typography', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5 mb-4">
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.font_size', lang)}</span>
              <div className="flex bg-[var(--bg-secondary)] rounded-lg p-1">
                {['small', 'medium', 'large'].map(size => (
                  <button
                    key={size}
                    onClick={() => onUpdatePrefs({ ...prefs, fontSize: size as any })}
                    className={`px-2.5 py-1 rounded-md text-[13px] font-medium transition-colors ${prefs.fontSize === size ? 'bg-[var(--bg-card)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-faint)] hover:text-[var(--text-muted)]'}`}
                  >
                    {t(`settings.font_size.${size}`, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center mb-3 ml-2 mt-6">
            <Globe className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.language', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <div className="px-4 py-3 flex items-center justify-between bg-[var(--bg-primary)] rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">Language</span>
              <div className="flex bg-[var(--bg-secondary)] rounded-lg p-1">
                <button
                  onClick={() => onUpdatePrefs({ ...prefs, language: 'en' })}
                  className={`px-2.5 py-1 rounded-md text-[13px] font-medium transition-colors ${prefs.language === 'en' ? 'bg-[var(--bg-card)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-faint)] hover:text-[var(--text-muted)]'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => onUpdatePrefs({ ...prefs, language: 'pt' })}
                  className={`px-2.5 py-1 rounded-md text-[13px] font-medium transition-colors ${prefs.language === 'pt' ? 'bg-[var(--bg-card)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-faint)] hover:text-[var(--text-muted)]'}`}
                >
                  PT
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Data & Storage */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <div className="flex items-center mb-3 ml-2">
            <Database className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.data', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <button 
              onClick={onExport}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.export', lang)}</span>
              <Download className="w-5 h-5 text-[var(--text-faint)]" />
            </button>
            <label className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)] cursor-pointer">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.import', lang)}</span>
              <Upload className="w-5 h-5 text-[var(--text-faint)]" />
              <input type="file" accept=".json" className="hidden" onChange={onImport} />
            </label>
            <div className="h-px bg-[var(--border-subtle)] mx-4 my-1"></div>
            <button 
              onClick={() => setDeleteModalOpen(true)}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors active:bg-red-100 dark:active:bg-red-900/40"
            >
              <span className="text-[16px] font-medium text-red-500">{t('settings.delete_all', lang)}</span>
              <Trash2 className="w-5 h-5 text-red-500" />
            </button>
          </div>
        </motion.div>

        {/* Feedback & Support */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center mb-3 ml-2">
            <MessageSquare className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.feedback', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <button 
              onClick={() => setFeedbackModalOpen('feature')}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.feature_request', lang)}</span>
              <ChevronLeft className="w-5 h-5 text-[var(--text-faint)] rotate-180" />
            </button>
            <button 
              onClick={() => setFeedbackModalOpen('bug')}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.report_bug', lang)}</span>
              <Bug className="w-5 h-5 text-[var(--text-faint)]" />
            </button>
          </div>
        </motion.div>

        {/* About & Social */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div className="flex items-center mb-3 ml-2">
            <Info className="w-4 h-4 mr-2 text-[var(--text-muted)]" />
            <h3 className="text-[13px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('settings.about', lang)}</h3>
          </div>
          <div className="bg-[var(--bg-card)] rounded-2xl overflow-hidden shadow-sm border border-[var(--border-subtle)] p-1.5">
            <div className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.developer', lang)}</span>
              <span className="text-[15px] text-[var(--text-muted)] font-medium">Silvestre Dourado</span>
            </div>
            <a 
              href="https://github.com/SilesterGold9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.github', lang)}</span>
              <Github className="w-5 h-5 text-[var(--text-muted)]" />
            </a>
            <a 
              href="https://www.linkedin.com/in/silvestre-dourado-b45425307/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.linkedin', lang)}</span>
              <Linkedin className="w-5 h-5 text-[var(--text-muted)]" />
            </a>
            <a 
              href="https://instagram.com/silvestre_dourado16" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.instagram', lang)}</span>
              <Instagram className="w-5 h-5 text-[var(--text-muted)]" />
            </a>
            <div className="h-px bg-[var(--border-subtle)] mx-4 my-1"></div>
            <button 
              onClick={onReplayOnboarding}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl hover:bg-[var(--bg-primary)] transition-colors active:bg-[var(--bg-secondary)]"
            >
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.replay', lang)}</span>
              <ChevronLeft className="w-5 h-5 text-[var(--text-faint)] rotate-180" />
            </button>
            <div className="w-full text-left px-4 py-3.5 flex items-center justify-between rounded-xl">
              <span className="text-[16px] font-medium text-[var(--text-main)]">{t('settings.version', lang)}</span>
              <span className="text-[15px] text-[var(--text-faint)]">1.2.0</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
