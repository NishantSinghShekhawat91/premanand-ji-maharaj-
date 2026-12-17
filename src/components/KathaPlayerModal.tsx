import React from 'react';
import {
  Headphones,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Volume2,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { KATHA_TRACKS, KathaTrack } from '../data/kathaData';
import { ASSETS } from '../data/satsangData';
import { LanguageCode } from '../types/game';

interface KathaPlayerModalProps {
  language: LanguageCode;
  activeTrack: KathaTrack;
  discourseText: string | null;
  loading: boolean;
  isPlaying: boolean;
  errorMsg: string | null;
  onSelectTrack: (track: KathaTrack) => void;
  onChangeKatha: () => void;
  onTogglePlayPause: () => void;
  onClose: () => void;
}

export const KathaPlayerModal: React.FC<KathaPlayerModalProps> = ({
  language,
  activeTrack,
  discourseText,
  loading,
  isPlaying,
  errorMsg,
  onSelectTrack,
  onChangeKatha,
  onTogglePlayPause,
  onClose,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const langMeta = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[1];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="katha-player-title"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-3xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DAC8] bg-[#F4ECE0] shrink-0">
          <div>
            <p className="text-xs font-medium text-[#786554]">
              {ui.kathaModalTitle} · {langMeta.nativeName}
            </p>
            <h2
              id="katha-player-title"
              className="font-display text-2xl font-semibold text-[#1F1A17]"
            >
              {ui.listenKatha}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Katha player"
            className="p-2 rounded-lg text-[#5C4E42] hover:bg-[#E7DAC9] hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Voice-Only Active Katha Card */}
          <div className="p-5 rounded-xl bg-[#251E19] text-[#FAF6EF] border border-amber-300/30 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={ASSETS.MAHARAJ_PORTRAIT}
                  alt="Shri Premanand Ji Maharaj"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-amber-300/40 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-amber-300 text-xs font-semibold">
                    <Headphones className="w-3.5 h-3.5 shrink-0" />
                    <span>{langMeta.nativeName} · Audio Only</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white truncate">
                    {activeTrack.titles[language] || activeTrack.titles.en}
                  </h3>
                  <p className="text-xs text-amber-100/75 truncate mt-0.5">
                    {activeTrack.subtitles[language] || activeTrack.subtitles.en}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={loading}
                  onClick={onTogglePlayPause}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#C25E00] hover:bg-[#A14D00] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{ui.preparingKatha}</span>
                    </>
                  ) : isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>{ui.pauseVoice}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>{ui.listenVoice}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={onChangeKatha}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 text-amber-200 border border-amber-300/35 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>{ui.changeKatha}</span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/30 rounded-md px-3 py-2">
                {errorMsg}
              </p>
            )}

            {discourseText ? (
              <div className="p-3.5 rounded-lg bg-black/25 border border-white/10 max-h-44 overflow-y-auto text-sm text-amber-50/90 leading-relaxed whitespace-pre-line">
                {discourseText}
              </div>
            ) : (
              <p className="text-xs text-amber-100/70">{ui.kathaVoiceOnlyHint}</p>
            )}
          </div>

          {/* Selectable Katha Playlist (Switch Anytime) */}
          <div className="space-y-2">
            {KATHA_TRACKS.map((track, idx) => {
              const selected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  disabled={loading}
                  onClick={() => onSelectTrack(track)}
                  className={`w-full text-left p-3.5 rounded-lg border flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:opacity-60 ${
                    selected
                      ? 'bg-[#F4ECE0] border-[#C25E00]'
                      : 'bg-white border-[#DECDB8] hover:bg-[#F7F1E7]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono-nums text-xs font-bold text-[#C25E00] shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F1A17] truncate">
                        {track.titles[language] || track.titles.en}
                      </p>
                      <p className="text-xs text-[#6B5B4D] truncate">
                        {track.subtitles[language] || track.subtitles.en}
                      </p>
                    </div>
                  </div>
                  <Volume2
                    className={`w-4 h-4 shrink-0 ${
                      selected && isPlaying ? 'text-[#C25E00] animate-pulse' : 'text-[#9A8977]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
