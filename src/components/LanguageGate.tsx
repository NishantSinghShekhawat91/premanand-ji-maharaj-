import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { ASSETS } from '../data/satsangData';
import { LanguageCode } from '../types/game';

interface LanguageGateProps {
  selectedLanguage: LanguageCode | null;
  onSelectLanguage: (lang: LanguageCode) => void;
  onContinue: () => void;
}

export const LanguageGate: React.FC<LanguageGateProps> = ({
  selectedLanguage,
  onSelectLanguage,
  onContinue,
}) => {
  const activeLang: LanguageCode = selectedLanguage || 'hi';
  const ui = UI_TRANSLATIONS[activeLang];

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#1F1A17] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl border border-[#DECDB8] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Artwork & Maharaj Ji Portrait */}
        <div className="md:col-span-5 relative min-h-[260px] bg-[#251E19]">
          <img
            src={ASSETS.MAHARAJ_PORTRAIT}
            alt="Shri Premanand Ji Maharaj at Radha Keli Kunj"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-6">
            <div className="text-white space-y-1">
              <p className="text-xs text-amber-200/90">{ui.radhaKeliKunjHome}</p>
              <p className="font-display text-2xl font-semibold leading-snug">
                {LANGUAGE_OPTIONS.find((l) => l.code === activeLang)?.greetingLine}
              </p>
            </div>
          </div>
        </div>

        {/* Right Language Choice */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C25E00]">
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Language · भाषा · 言語 · Langue</span>
            </div>
            <h1 className="font-display text-3xl font-semibold text-[#1F1A17] text-balance">
              {ui.selectLanguageTitle}
            </h1>
            <p className="text-sm text-[#4E4237] leading-relaxed">{ui.selectLanguageDesc}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = activeLang === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectLanguage(lang.code)}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F4ECE0] border-[#C25E00]'
                      : 'bg-[#FAF6EF]/60 border-[#DECDB8] hover:bg-[#F4ECE0]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-[#1F1A17]">
                      {lang.nativeName}
                    </span>
                    <span className="text-xs text-[#786554]">{lang.englishName}</span>
                  </div>
                  <p className="text-xs text-[#5C4E42] mt-1 leading-snug">{lang.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (!selectedLanguage) onSelectLanguage(activeLang);
                onContinue();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#C25E00] hover:bg-[#A14D00] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.continueBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
