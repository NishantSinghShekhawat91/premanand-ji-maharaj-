import React from 'react';
import { CheckCircle2, Circle, Sparkles, X } from 'lucide-react';
import { QuestCategory, SpiritualQuest } from '../types/game';

interface DailyQuestsModalProps {
  quests: SpiritualQuest[];
  spiritualPoints: number;
  onCompletePersonalQuest: (questId: string) => void;
  onOpenPersonalCounsel: () => void;
  onClose: () => void;
}

const CATEGORY_LABEL: Record<QuestCategory, string> = {
  CHANTING: 'Naam Jap · Chanting',
  SEVA: 'Nishkam Seva · Service',
  FORGIVENESS: 'Kshama · Forgiveness',
  DISCIPLINE: 'Sadhana · Inner Discipline',
};

export const DailyQuestsModal: React.FC<DailyQuestsModalProps> = ({
  quests,
  spiritualPoints,
  onCompletePersonalQuest,
  onOpenPersonalCounsel,
  onClose,
}) => {
  const completedCount = quests.filter((q) => q.completed).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-quests-title"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-2xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DAC8] bg-[#F4ECE0] shrink-0">
          <div>
            <p className="text-xs font-medium text-[#786554] font-mono-nums">
              Daily Sadhana · {completedCount}/{quests.length} Completed ·{' '}
              {spiritualPoints.toLocaleString()} Spiritual Points
            </p>
            <h2
              id="daily-quests-title"
              className="font-display text-2xl font-semibold text-[#1F1A17]"
            >
              Today’s Spiritual Quests
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close daily quests"
            className="p-2 rounded-lg text-[#5C4E42] hover:bg-[#E7DAC9] hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quest List */}
        <div className="p-6 overflow-y-auto space-y-4">
          {quests.map((quest) => {
            const pct = Math.min(100, Math.round((quest.progress / quest.target) * 100));
            return (
              <div
                key={quest.id}
                className={`p-4 rounded-xl border transition-colors ${
                  quest.completed
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-white border-[#DECDB8]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    {quest.completed ? (
                      <CheckCircle2
                        className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="w-5 h-5 text-[#A18E7A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-medium text-[#786554]">
                        {CATEGORY_LABEL[quest.category]}
                        {quest.isPersonalized ? ' · Personalized' : ''}
                      </p>
                      <h3 className="text-base font-semibold text-[#1F1A17]">
                        {quest.title}
                      </h3>
                      <p className="text-sm text-[#4E4237] leading-relaxed">
                        {quest.description}
                      </p>
                      {quest.reflectionPrompt && !quest.completed && (
                        <p className="text-xs text-[#786554] pt-1">
                          Practice: {quest.reflectionPrompt}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-mono-nums text-xs font-semibold text-[#C25E00]">
                      +{quest.pointsReward} pts
                    </p>
                    <p className="font-mono-nums text-xs text-[#6B5B4D] mt-0.5">
                      {Math.min(quest.progress, quest.target)} / {quest.target}
                    </p>
                  </div>
                </div>

                {/* Progress Bar & Action */}
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex-1 h-2 bg-[#EFE6D8] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${
                        quest.completed ? 'bg-emerald-600' : 'bg-[#C25E00]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {quest.metricKey === 'PERSONAL_PRACTICE' && !quest.completed && (
                    <button
                      type="button"
                      onClick={() => onCompletePersonalQuest(quest.id)}
                      className="px-3.5 py-1.5 bg-[#1F1A17] hover:bg-[#3A312B] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Mark Practiced
                    </button>
                  )}

                  {quest.completed && (
                    <span className="text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                      Completed
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Personalize Callout */}
          <div className="p-4 rounded-xl bg-[#F4ECE0] border border-[#DECDB8] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#C25E00] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#1F1A17]">
                  Want a quest tailored to your current life struggle?
                </p>
                <p className="text-xs text-[#5C4E42]">
                  Share what is on your mind in Personal Counsel to add a custom daily practice.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPersonalCounsel}
              className="px-4 py-2 bg-[#C25E00] hover:bg-[#A14D00] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Personal Counsel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
