import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SquarePen, Folder as FolderIcon, Lock, Check, Wind, Focus, Zap, Book, Briefcase, Lightbulb, PenTool, Sparkles } from 'lucide-react';
import { UserPreferences } from '../types';
import { THEME_COLORS } from '../utils';
import { t } from '../i18n';

export const Onboarding = ({ onComplete }: { onComplete: (prefs: UserPreferences) => void }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [useCase, setUseCase] = useState('');
  const [themeColor, setThemeColor] = useState(THEME_COLORS[0].value);
  const [language, setLanguage] = useState<'en' | 'pt'>('en');
  const [enableAI, setEnableAI] = useState(true);

  const handleNext = () => {
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
    else if (step === 3 && name.trim()) setStep(4);
    else if (step === 4 && useCase) setStep(5);
    else if (step === 5) setStep(6);
    else if (step === 6) setStep(7);
    else if (step === 7) onComplete({ name: name.trim(), themeColor, darkMode: false, language, fontSize: 'medium', enableAI, showSplash: true });
  };

  const USE_CASES = [
    { id: 'journal', icon: Book, label: t('usecase.journal', language) },
    { id: 'work', icon: Briefcase, label: t('usecase.work', language) },
    { id: 'ideas', icon: Lightbulb, label: t('usecase.ideas', language) },
    { id: 'creative', icon: PenTool, label: t('usecase.creative', language) },
  ];

  return (
    <div className="flex flex-col h-full w-full bg-[var(--bg-primary)] items-center justify-center">
      <div className="flex flex-col w-full max-w-2xl px-8 py-16 h-full relative">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <div className="absolute top-8 right-8 flex gap-2">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${language === 'en' ? 'bg-[var(--bg-card)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-faint)]'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('pt')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${language === 'pt' ? 'bg-[var(--bg-card)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-faint)]'}`}
              >
                PT
              </button>
            </div>

            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="w-24 h-24 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl"
              style={{ backgroundColor: THEME_COLORS[0].value, boxShadow: `0 25px 50px -12px ${THEME_COLORS[0].value}40` }}
            >
              <SquarePen className="w-12 h-12 text-white" strokeWidth={1.5} />
            </motion.div>
            <h1 className="text-4xl font-bold tracking-tight text-center mb-4 text-[var(--text-main)] font-serif">
              {t('app.title', language)}
            </h1>
            <p className="text-[19px] text-[var(--text-muted)] text-center font-medium">
              {t('app.subtitle', language)}
            </p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-12 font-serif">{t('onboarding.philosophy', language)}</h2>
            
            <div className="space-y-8 w-full">
              {[
                { icon: Wind, title: t('onboarding.breathe', language), desc: t('onboarding.breathe.desc', language) },
                { icon: Focus, title: t('onboarding.focus', language), desc: t('onboarding.focus.desc', language) },
                { icon: Zap, title: t('onboarding.speed', language), desc: t('onboarding.speed.desc', language) },
                { icon: Lock, title: t('onboarding.privacy', language), desc: t('onboarding.privacy.desc', language) }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1) }}
                  className="flex items-start"
                >
                  <item.icon className="w-8 h-8 mr-4 shrink-0" style={{ color: THEME_COLORS[0].value }} strokeWidth={1.5} />
                  <div>
                    <h3 className="font-semibold text-[var(--text-main)] text-[17px]">{item.title}</h3>
                    <p className="text-[var(--text-muted)] text-[15px] mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-4 font-serif">{t('onboarding.who', language)}</h2>
            <p className="text-[var(--text-muted)] mb-8 text-[17px]">{t('onboarding.who.desc', language)}</p>
            <input 
              type="text"
              placeholder={t('onboarding.name.placeholder', language)}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] rounded-2xl px-6 py-5 text-[19px] outline-none focus:ring-2 transition-all text-[var(--text-main)] placeholder:text-[var(--text-faint)]"
              style={{ '--tw-ring-color': THEME_COLORS[0].value } as React.CSSProperties}
              autoFocus
            />
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-4 font-serif">{t('onboarding.intent', language)}</h2>
            <p className="text-[var(--text-muted)] mb-8 text-[17px]">{t('onboarding.intent.desc', language)}</p>
            <div className="grid grid-cols-2 gap-4">
              {USE_CASES.map((uc, i) => (
                <motion.button
                  key={uc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setUseCase(uc.id)}
                  className={`flex flex-col items-center p-6 rounded-3xl transition-all ${useCase === uc.id ? 'bg-[var(--bg-card)] shadow-md scale-105' : 'bg-[var(--bg-secondary)] hover:bg-[var(--border-subtle)]'}`}
                  style={{ border: useCase === uc.id ? `2px solid ${THEME_COLORS[0].value}` : '2px solid transparent' }}
                >
                  <uc.icon className="w-8 h-8 mb-3" style={{ color: useCase === uc.id ? THEME_COLORS[0].value : 'var(--text-muted)' }} strokeWidth={1.5} />
                  <span className="font-medium text-[var(--text-main)] text-center text-[15px]">{uc.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div 
            key="step5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-4 font-serif">{t('onboarding.vibe', language)}</h2>
            <p className="text-[var(--text-muted)] mb-12 text-[17px]">{t('onboarding.vibe.desc', language)}</p>
            <div className="grid grid-cols-2 gap-4">
              {THEME_COLORS.map((color, i) => (
                <motion.button
                  key={color.value}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setThemeColor(color.value)}
                  className={`flex items-center p-4 rounded-2xl transition-all ${themeColor === color.value ? 'bg-[var(--bg-card)] shadow-md scale-105' : 'bg-[var(--bg-secondary)] hover:bg-[var(--border-subtle)]'}`}
                  style={{ border: themeColor === color.value ? `2px solid ${color.value}` : '2px solid transparent' }}
                >
                  <div className="w-8 h-8 rounded-full mr-3 flex items-center justify-center" style={{ backgroundColor: color.value }}>
                    {themeColor === color.value && <Check className="w-4 h-4 text-white" />}
                  </div>
                  <span className="font-medium text-[var(--text-main)]">{color.name}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 6 && (
          <motion.div 
            key="step6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-4 font-serif">{t('onboarding.magic', language)}</h2>
            <p className="text-[var(--text-muted)] mb-12 text-[17px]">{t('onboarding.magic.desc', language)}</p>
            
            <div 
              onClick={() => setEnableAI(!enableAI)}
              className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex items-center justify-between ${enableAI ? 'bg-[var(--bg-card)] shadow-md' : 'bg-[var(--bg-secondary)] border-transparent'}`}
              style={{ borderColor: enableAI ? themeColor : 'transparent' }}
            >
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-4 ${enableAI ? 'bg-[var(--bg-primary)]' : 'bg-[var(--bg-card)]'}`}>
                  <Sparkles className={`w-6 h-6 ${enableAI ? '' : 'text-[var(--text-faint)]'}`} style={{ color: enableAI ? themeColor : undefined }} />
                </div>
                <span className="font-bold text-[17px] text-[var(--text-main)]">{t('onboarding.magic.toggle', language)}</span>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${enableAI ? 'bg-green-500 border-green-500' : 'border-[var(--text-faint)]'}`}>
                {enableAI && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
              </div>
            </div>
          </motion.div>
        )}

        {step === 7 && (
          <motion.div 
            key="step7"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-2xl"
              style={{ backgroundColor: themeColor, boxShadow: `0 25px 50px -12px ${themeColor}40` }}
            >
              <Check className="w-12 h-12 text-white" strokeWidth={2} />
            </motion.div>
            <h2 className="text-4xl font-bold tracking-tight text-[var(--text-main)] mb-4 font-serif">{t('onboarding.ready', language)}</h2>
            <p className="text-[19px] text-[var(--text-muted)] font-medium">
              {t('onboarding.ready.desc', language, { name })}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button 
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
        disabled={(step === 3 && !name.trim()) || (step === 4 && !useCase)}
        className="w-full text-white font-semibold text-[17px] rounded-2xl py-5 mt-8 transition-all disabled:opacity-50 shadow-lg"
        style={{ backgroundColor: step >= 5 ? themeColor : THEME_COLORS[0].value, boxShadow: `0 10px 15px -3px ${step >= 5 ? themeColor : THEME_COLORS[0].value}40` }}
      >
        {step === 7 ? t('onboarding.enter', language) : t('onboarding.continue', language)}
      </motion.button>
      </div>
    </div>
  );
};
