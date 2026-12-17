import React from 'react';
import { X } from 'lucide-react';
import { PersistentProgress } from '../types/game';

interface WisdomJournalProps {
  progress: PersistentProgress;
  onClose: () => void;
}

export const WisdomJournal: React.FC<WisdomJournalProps> = ({
  progress,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wisdom-journal-title"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-3xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DAC8] bg-[#F4ECE0] shrink-0">
          <div>
            <p className="text-xs font-medium text-[#786554] font-mono-nums">
              Satsang Granth · {progress.unlockedTeachings.length} Teachings ·{' '}
              {progress.personalCounsels.length} Personal Counsels
            </p>
            <h2
              id="wisdom-journal-title"
              className="font-display text-2xl font-semibold text-[#1F1A17]"
            >
              Wisdom Journal
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wisdom journal"
            className="p-2 rounded-lg text-[#5C4E42] hover:bg-[#E7DAC9] hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Lifetime Stats Row */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-[#F2EAE0] border border-[#DECDB8]">
            <div>
              <p className="text-xs text-[#786554]">Lifetime Naam Jap</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {progress.lifetimeNaamJap.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Full 108 Malas</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {progress.lifetimeMalas}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Spiritual Points</p>
              <p className="font-mono-nums text-xl font-semibold text-[#C25E00]">
                {progress.spiritualPoints.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Satsang Teachings */}
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#1F1A17]">
              Ekantik Vartalap Teachings
            </h3>
            {progress.unlockedTeachings.length === 0 ? (
              <p className="text-sm text-[#6B5B4D] p-5 rounded-lg bg-white border border-[#DECDB8]">
                Walk along the Vrindavan Parikrama and speak with troubled seekers to collect
                real-life teachings here.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {progress.unlockedTeachings.map((item, idx) => (
                  <div
                    key={`${item.scenarioId}-${idx}`}
                    className="p-4 rounded-lg bg-white border border-[#DECDB8] space-y-2"
                  >
                    <p className="text-xs text-[#786554]">
                      For {item.seekerName} · {item.unlockedAt}
                    </p>
                    <h4 className="font-display text-lg font-semibold text-[#1F1A17]">
                      {item.teachingTitle}
                    </h4>
                    <p className="text-sm text-[#4E4237] leading-relaxed">
                      “{item.teachingQuote}”
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Personal Counsels */}
          {progress.personalCounsels.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-[#1F1A17]">
                Personal Counsel Reflections
              </h3>
              <div className="space-y-3">
                {progress.personalCounsels.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-lg bg-white border border-[#DECDB8] space-y-2"
                  >
                    <p className="text-xs text-[#786554]">
                      {c.focusArea} · {c.createdAt}
                    </p>
                    <p className="text-sm font-semibold text-[#1F1A17]">
                      “{c.mantraReflection}”
                    </p>
                    <p className="text-xs text-[#5C4E42]">
                      Practice: {c.practicalStep}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
