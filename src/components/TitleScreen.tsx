import React from 'react';
import { BookOpen, Compass, Globe, Headphones, HeartHandshake, Sparkles } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { ASSETS, SEEKER_SCENARIOS } from '../data/satsangData';
import { LanguageCode, PersistentProgress } from '../types/game';

interface TitleScreenProps {
  language: LanguageCode;
  progress: PersistentProgress;
  onStartGame: () => void;
  onOpenKatha: () => void;
  onOpenCounsel: () => void;
  onOpenQuests: () => void;
  onOpenJournal: () => void;
  onOpenLanguageSelect: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  language,
  progress,
  onStartGame,
  onOpenKatha,
  onOpenCounsel,
  onOpenQuests,
  onOpenJournal,
  onOpenLanguageSelect,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const langMeta = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[1];
  const completedQuestsCount = progress.dailyQuests.filter((q) => q.completed).length;

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#1F1A17] flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="w-full border-b border-[#E5DAC8] bg-[#FAF6EF]">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-display text-2xl font-bold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0">
            {ui.brandTitle}
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C4E42]">
            <button
              type="button"
              onClick={onOpenQuests}
              className="hover:text-[#1F1A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.dailyQuests}
            </button>
            <button
              type="button"
              onClick={onOpenKatha}
              className="inline-flex items-center gap-1.5 hover:text-[#1F1A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.listenKatha}</span>
            </button>
            <button
              type="button"
              onClick={onOpenCounsel}
              className="hover:text-[#1F1A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.askMaharajJi}
            </button>
            <button
              type="button"
              onClick={onOpenJournal}
              className="hover:text-[#1F1A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.wisdomJournal}
            </button>
            <button
              type="button"
              onClick={onOpenLanguageSelect}
              className="inline-flex items-center gap-1.5 hover:text-[#1F1A17] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{langMeta.nativeName}</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={onStartGame}
            className="px-5 py-2.5 bg-[#C25E00] hover:bg-[#A14D00] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C25E00]"
          >
            {ui.beginParikrama}
          </button>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-10 md:py-14 flex flex-col gap-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#786554]">
                {ui.heroEyebrow}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.08] text-[#1F1A17] text-balance">
                {ui.heroHeadline}
              </h1>

              <p className="text-base leading-relaxed text-[#4E4237] max-w-[60ch]">
                {ui.heroBody}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartGame}
                className="px-6 py-3 bg-[#C25E00] hover:bg-[#A14D00] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C25E00]"
              >
                {ui.beginParikrama}
              </button>
              <button
                type="button"
                onClick={onOpenKatha}
                className="inline-flex items-center gap-1.5 px-5 py-3 bg-[#F2EAE0] hover:bg-[#E7DAC9] text-[#1F1A17] text-sm font-semibold rounded-lg border border-[#DECDB8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Headphones className="w-4 h-4 text-[#C25E00]" aria-hidden="true" />
                <span>{ui.listenKatha}</span>
              </button>
              <button
                type="button"
                onClick={onOpenCounsel}
                className="px-5 py-3 bg-[#F2EAE0] hover:bg-[#E7DAC9] text-[#1F1A17] text-sm font-semibold rounded-lg border border-[#DECDB8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.askMaharajJi} ({langMeta.nativeName})
              </button>
              <button
                type="button"
                onClick={onOpenQuests}
                className="px-5 py-3 bg-transparent hover:bg-[#F2EAE0] text-[#4E4237] text-sm font-semibold rounded-lg border border-[#DECDB8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.dailyQuests} ({completedQuestsCount}/{progress.dailyQuests.length})
              </button>
            </div>
          </div>

          {/* Right Hero Artwork */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#DECDB8] bg-[#251E19] min-h-[300px] lg:min-h-[420px]">
            <img
              src={ASSETS.KELI_KUNJ}
              alt="Radha Keli Kunj — Home of Shri Premanand Ji Maharaj"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-6">
              <div className="flex items-center gap-4">
                <img
                  src={ASSETS.MAHARAJ_PORTRAIT}
                  alt="Shri Premanand Ji Maharaj"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-lg object-cover border border-amber-200/40 shrink-0"
                />
                <div className="text-white">
                  <p className="font-display text-xl font-semibold leading-snug">
                    {ui.heroQuote}
                  </p>
                  <p className="text-xs text-amber-100/80 mt-1">{ui.radhaKeliKunjHome}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Spiritual Progress Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-[#E5DAC8] py-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#786554]">{ui.statNaamJap}</p>
            <p className="font-mono-nums text-2xl font-semibold text-[#1F1A17]">
              {progress.lifetimeNaamJap.toLocaleString()}
            </p>
            <p className="text-xs text-[#6B5B4D] font-mono-nums">
              {progress.lifetimeMalas} × 108
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-[#786554]">{ui.statPoints}</p>
            <p className="font-mono-nums text-2xl font-semibold text-[#C25E00]">
              {progress.spiritualPoints.toLocaleString()}
            </p>
            <p className="text-xs text-[#6B5B4D]">{ui.dailyQuests}</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-[#786554]">{ui.statQuests}</p>
            <p className="font-mono-nums text-2xl font-semibold text-[#1F1A17]">
              {completedQuestsCount} / {progress.dailyQuests.length}
            </p>
            <p className="text-xs text-[#6B5B4D]">Naam Jap · Seva · Kshama</p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-[#786554]">{ui.statTeachings}</p>
            <p className="font-mono-nums text-2xl font-semibold text-[#1F1A17]">
              {progress.unlockedTeachings.length} / {SEEKER_SCENARIOS.length}
            </p>
            <p className="text-xs text-[#6B5B4D]">{ui.wisdomJournal}</p>
          </div>
        </section>

        {/* How to Play & Features */}
        <section id="how-to-play" className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#C25E00]">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                01. 3D Vrindavan & Keli Kunj
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4E4237]">
              Walk as Premanand Ji Maharaj through 3D Radha Keli Kunj, Yamuna Ghat, and the
              Gaushala using WASD, Arrow keys, or clicking the ground. Press Space for Naam Jap.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#C25E00]">
              <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                02. Real People & Cows
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4E4237]">
              Serve Gir cows at the Gaushala, light brass diyas by the Yamuna, water Tulsi inside
              Radha Keli Kunj, and counsel real seekers facing everyday life struggles.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#C25E00]">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                03. Speak in {langMeta.nativeName}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4E4237]">
              Ask any question in {langMeta.nativeName}—Maharaj Ji answers exclusively in{' '}
              {langMeta.nativeName} with both written guidance and spoken audio.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5DAC8] py-4 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#786554]">
          <span>{ui.radhaKeliKunjHome}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenLanguageSelect}
              className="inline-flex items-center gap-1.5 text-[#5C4E42] hover:text-[#1F1A17] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.changeLanguage}: {langMeta.nativeName}</span>
            </button>
            <button
              type="button"
              onClick={onOpenJournal}
              className="inline-flex items-center gap-1.5 text-[#5C4E42] hover:text-[#1F1A17] cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.wisdomJournal}</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
