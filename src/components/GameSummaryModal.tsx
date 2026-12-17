import React from 'react';
import { ASSETS } from '../data/satsangData';
import { SessionSummary } from '../types/game';

interface GameSummaryModalProps {
  summary: SessionSummary;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

export const GameSummaryModal: React.FC<GameSummaryModalProps> = ({
  summary,
  onPlayAgain,
  onReturnTitle,
}) => {
  const isCompleted = summary.outcome === 'COMPLETED';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-title"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-2xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto">
        <div className="relative h-44 bg-[#251E19]">
          <img
            src={ASSETS.KELI_KUNJ}
            alt="Keli Kunj Ashram Courtyard at sunset"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-6">
            <div className="text-white">
              <p className="text-xs text-amber-200/90">
                {isCompleted ? 'Sandhya Aarti Complete' : 'Rest & Renewal at Keli Kunj'}
              </p>
              <h2 id="summary-title" className="font-display text-3xl font-semibold">
                {isCompleted
                  ? 'A Blessed Day in Vrindavan'
                  : 'Pause Gently to Restore Vitality'}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm text-[#4E4237] leading-relaxed">
            {isCompleted
              ? 'You walked the sacred path with patience, answered seekers with compassion, and steady Naam Jap illumined the ashram.'
              : 'Even great saints honor the body’s limits with humility. Rest calmly at Keli Kunj and begin anew with fresh devotion.'}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-lg bg-[#F2EAE0] border border-[#DECDB8]">
            <div>
              <p className="text-xs text-[#786554]">Naam Jap Chants</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {summary.naamJapCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Seekers Guided</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {summary.seekersGuided} / 8
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Seva Acts Offered</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {summary.sevaPerformed}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Distractions Calmed</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {summary.obstaclesDissolved}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Final Shanti & Bhakti</p>
              <p className="font-mono-nums text-xl font-semibold text-[#1F1A17]">
                {summary.finalMeters.shanti}% · {summary.finalMeters.bhakti}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[#786554]">Points Earned</p>
              <p className="font-mono-nums text-xl font-semibold text-[#C25E00]">
                +{summary.spiritualPointsEarned}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onReturnTitle}
              className="px-5 py-2.5 bg-[#F2EAE0] hover:bg-[#E7DAC9] text-[#1F1A17] text-sm font-semibold rounded-lg border border-[#DECDB8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Main Menu
            </button>
            <button
              type="button"
              onClick={onPlayAgain}
              className="px-6 py-2.5 bg-[#C25E00] hover:bg-[#A14D00] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
