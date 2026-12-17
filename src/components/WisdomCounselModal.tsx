import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { ASSETS } from '../data/satsangData';
import { LanguageCode, PersonalCounselEntry, QuestCategory } from '../types/game';
import { sadhanaAudio } from '../utils/audio';

interface WisdomCounselModalProps {
  language: LanguageCode;
  savedCounsels: PersonalCounselEntry[];
  onSaveCounsel: (entry: PersonalCounselEntry) => void;
  onAddQuestFromCounsel: (
    counselId: string,
    title: string,
    description: string,
    category: QuestCategory
  ) => void;
  onClose: () => void;
}

const TOPICS_BY_LANG: Record<LanguageCode, string[]> = {
  en: ['Any Question', 'Family', 'Work & Anxiety', 'Naam Jap & Bhakti', 'Forgiveness', 'Discipline'],
  hi: ['कोई भी प्रश्न', 'परिवार व संबंध', 'कार्य व चिंता', 'नाम जप व भक्ति', 'क्षमा व क्रोध', 'संयम'],
  ne: ['कुनै पनि प्रश्न', 'परिवार र सम्बन्ध', 'काम र चिन्ता', 'नाम जप र भक्ति', 'क्षमा र क्रोध', 'अनुशासन'],
  ja: ['何でも質問', '家族と人間関係', '仕事と不安', '御名の唱和と信仰', '許しと怒り', '日々の規律'],
  fr: ['Toute question', 'Famille', 'Travail & Anxiété', 'Naam Jap & Dévotion', 'Pardon', 'Discipline'],
};

const STARTERS_BY_LANG: Record<LanguageCode, string[]> = {
  en: [
    'Maharaj Ji, how do I stay calm when people around me speak harshly?',
    'How can I practice Naam Jap sincerely while managing a busy daily job?',
    'Someone hurt me deeply and I am struggling to forgive them.',
  ],
  hi: [
    'महाराज जी, जब आसपास के लोग कठोर बोलें तो मन को शांत कैसे रखें?',
    'व्यस्त नौकरी और घर की जिम्मेदारियों के बीच नाम जप कैसे करें?',
    'किसी ने मेरा बहुत दिल दुखाया है, मैं उन्हें क्षमा कैसे करूँ?',
  ],
  ne: [
    'महाराजजी, वरपरका मानिसले कडा बोल्दा मनलाई शान्त कसरी राख्ने?',
    'व्यस्त काम र परिवारको जिम्मेवारीबीच नाम जप कसरी गर्ने?',
    'कसैले मेरो मन दुखाएको छ, म कसरी क्षमा दिन सकूँ?',
  ],
  ja: [
    'マハラジ・ジ、周囲の人から厳しい言葉を言われたとき、どうすれば心を静かに保てますか？',
    '忙しい仕事や家事の中で、どのようにラーダーの御名を唱えればよいですか？',
    '深く傷つけられた相手を、どうすれば心から許すことができますか？',
  ],
  fr: [
    'Maharaj Ji, comment garder son calme quand les autres parlent durement ?',
    'Comment pratiquer le Naam Jap avec sincérité malgré un travail très prenant ?',
    'Quelqu’un m’a profondément blessé et j’ai du mal à pardonner.',
  ],
};

export const WisdomCounselModal: React.FC<WisdomCounselModalProps> = ({
  language,
  savedCounsels,
  onSaveCounsel,
  onAddQuestFromCounsel,
  onClose,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const langMeta = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[1];
  const topics = TOPICS_BY_LANG[language];
  const starters = STARTERS_BY_LANG[language];

  const [focusArea, setFocusArea] = useState<string>(topics[0]);
  const [struggle, setStruggle] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filter recent counsel by active language or start fresh so Maharaj Ji only shows this language
  const languageCounsels = savedCounsels.filter((c) => c.language === language);
  const [activeResult, setActiveResult] = useState<PersonalCounselEntry | null>(
    languageCounsels[0] || null
  );

  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [voiceLoading, setVoiceLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [audioCache, setAudioCache] = useState<Record<string, string>>({});
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setFocusArea(TOPICS_BY_LANG[language][0]);
  }, [language]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const playAudioDataUrl = (dataUrl: string) => {
    stopAudio();
    const audio = new Audio(dataUrl);
    sadhanaAudio.attachSaintlyEqToAudioElement(audio);
    audioRef.current = audio;
    audio.onended = () => setIsSpeaking(false);
    audio.onerror = () => {
      setIsSpeaking(false);
      setVoiceError('Unable to play voice audio on this browser.');
    };
    audio
      .play()
      .then(() => setIsSpeaking(true))
      .catch(() => setIsSpeaking(false));
  };

  const speakCounsel = async (entry: PersonalCounselEntry) => {
    setVoiceError(null);

    if (audioCache[entry.id]) {
      playAudioDataUrl(audioCache[entry.id]);
      return;
    }

    setVoiceLoading(true);
    try {
      const fullSpeechText = [
        entry.greeting,
        entry.guidance,
        entry.practicalStep,
        entry.mantraReflection,
      ]
        .filter(Boolean)
        .join(' ');

      const res = await fetch('/api/wisdom/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: fullSpeechText, language }),
      });

      const data = await res.json();
      if (!res.ok) {
        setVoiceError(data.error || 'Could not generate Maharaj Ji voice audio.');
        return;
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      setAudioCache((prev) => ({ ...prev, [entry.id]: dataUrl }));
      playAudioDataUrl(dataUrl);
    } catch {
      setVoiceError('Network error while generating voice audio.');
    } finally {
      setVoiceLoading(false);
    }
  };

  const togglePlayPause = () => {
    if (!activeResult) return;
    if (isSpeaking && audioRef.current) {
      audioRef.current.pause();
      setIsSpeaking(false);
      return;
    }
    if (
      audioRef.current &&
      audioRef.current.src &&
      audioRef.current.currentTime > 0 &&
      !audioRef.current.ended
    ) {
      audioRef.current
        .play()
        .then(() => setIsSpeaking(true))
        .catch(() => {});
      return;
    }
    speakCounsel(activeResult);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = struggle.trim();
    if (trimmed.length < 2) {
      setErrorMsg(ui.askPlaceholder);
      return;
    }

    stopAudio();
    setLoading(true);
    setErrorMsg(null);
    setVoiceError(null);

    try {
      const response = await fetch('/api/wisdom/counsel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ struggle: trimmed, focusArea, language }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Could not receive counsel right now.');
        setLoading(false);
        return;
      }

      const entry: PersonalCounselEntry = {
        id: `counsel-${Date.now()}`,
        struggle: trimmed,
        focusArea,
        language,
        greeting: data.greeting,
        guidance: data.guidance,
        practicalStep: data.practicalStep,
        mantraReflection: data.mantraReflection,
        suggestedQuestTitle: data.suggestedQuestTitle,
        suggestedQuestCategory: data.suggestedQuestCategory,
        createdAt: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
        }),
        questAdded: false,
      };

      onSaveCounsel(entry);
      setActiveResult(entry);
      setStruggle('');
      setLoading(false);

      if (autoSpeak) {
        speakCounsel(entry);
      }
    } catch {
      setErrorMsg('Network error while connecting to Ekantik Vartalap.');
      setLoading(false);
    }
  };

  const handleAddQuest = (entry: PersonalCounselEntry) => {
    if (entry.questAdded) return;
    onAddQuestFromCounsel(
      entry.id,
      entry.suggestedQuestTitle,
      entry.practicalStep,
      entry.suggestedQuestCategory
    );
    setActiveResult((prev) =>
      prev && prev.id === entry.id ? { ...prev, questAdded: true } : prev
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wisdom-counsel-title"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-4xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DAC8] bg-[#F4ECE0] shrink-0">
          <div>
            <p className="text-xs font-medium text-[#786554]">
              {ui.askModalSub} · {langMeta.nativeName}
            </p>
            <h2
              id="wisdom-counsel-title"
              className="font-display text-2xl font-semibold text-[#1F1A17]"
            >
              {ui.askModalTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !autoSpeak;
                setAutoSpeak(next);
                if (!next) stopAudio();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DECDB8] bg-white hover:bg-[#F7F1E7] text-xs font-medium text-[#4E4237] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {autoSpeak ? (
                <Volume2 className="w-3.5 h-3.5 text-[#C25E00]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#786554]" aria-hidden="true" />
              )}
              <span>{autoSpeak ? ui.autoVoiceOn : ui.autoVoiceOff}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                stopAudio();
                onClose();
              }}
              aria-label="Close"
              className="p-2 rounded-lg text-[#5C4E42] hover:bg-[#E7DAC9] hover:text-[#1F1A17] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form onSubmit={handleSubmit} className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {topics.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setFocusArea(area)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      focusArea === area
                        ? 'bg-[#C25E00] text-white border-[#C25E00]'
                        : 'bg-white text-[#4E4237] border-[#DECDB8] hover:bg-[#F2EAE0]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>

              <textarea
                id="personal-struggle-input"
                rows={4}
                maxLength={1500}
                value={struggle}
                onChange={(e) => setStruggle(e.target.value)}
                placeholder={ui.askPlaceholder}
                className="w-full p-3.5 rounded-lg bg-white border border-[#DECDB8] text-sm text-[#1F1A17] placeholder:text-[#9A8977] focus:outline-none focus:border-[#C25E00] resize-none"
              />

              <div className="space-y-1.5">
                {starters.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => setStruggle(starter)}
                    className="w-full text-left text-xs text-[#5C4E42] hover:text-[#1F1A17] px-3 py-2 rounded-md bg-[#F2EAE0]/70 hover:bg-[#F2EAE0] transition-colors cursor-pointer"
                  >
                    “{starter}”
                  </button>
                ))}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C25E00] hover:bg-[#A14D00] disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{ui.listeningReflecting}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{ui.askButton}</span>
                  </>
                )}
              </button>
            </form>

            {/* Spoken & Written Reply */}
            <div className="lg:col-span-7 space-y-4">
              {activeResult ? (
                <div className="p-5 rounded-xl bg-white border border-[#DECDB8] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EFE6D8]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={ASSETS.MAHARAJ_PORTRAIT}
                        alt="Shri Premanand Ji Maharaj"
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-lg object-cover border border-[#DECDB8] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs text-[#786554]">
                          {langMeta.nativeName} · {activeResult.createdAt}
                        </p>
                        <p className="font-display text-xl font-semibold text-[#1F1A17]">
                          {activeResult.greeting}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={voiceLoading}
                        onClick={togglePlayPause}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F4ECE0] hover:bg-[#E7DAC9] text-[#1F1A17] border border-[#DECDB8] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                      >
                        {voiceLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C25E00]" />
                            <span>{ui.preparingVoice}</span>
                          </>
                        ) : isSpeaking ? (
                          <>
                            <Pause className="w-3.5 h-3.5 text-[#C25E00]" />
                            <span>{ui.pauseVoice}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 text-[#C25E00]" />
                            <span>{ui.listenVoice}</span>
                          </>
                        )}
                      </button>

                      {audioCache[activeResult.id] && !voiceLoading && (
                        <button
                          type="button"
                          onClick={() => speakCounsel(activeResult)}
                          aria-label="Replay"
                          className="p-2 rounded-lg bg-[#F4ECE0] hover:bg-[#E7DAC9] text-[#4E4237] border border-[#DECDB8] transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {voiceError && (
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      {voiceError}
                    </div>
                  )}

                  <p className="text-xs text-[#786554] italic">“{activeResult.struggle}”</p>

                  <div className="text-sm text-[#2D251F] leading-relaxed whitespace-pre-line">
                    {activeResult.guidance}
                  </div>

                  <div className="p-4 rounded-lg bg-[#F4ECE0] border border-[#DECDB8] space-y-1.5">
                    <p className="text-xs font-semibold text-[#786554]">{ui.todayStep}</p>
                    <p className="text-sm font-medium text-[#1F1A17]">
                      {activeResult.practicalStep}
                    </p>
                  </div>

                  <p className="font-display text-lg font-medium text-[#5C4E42]">
                    “{activeResult.mantraReflection}”
                  </p>

                  <div className="pt-2 border-t border-[#EFE6D8] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-[#5C4E42]">
                      <strong className="font-semibold text-[#1F1A17]">
                        {activeResult.suggestedQuestTitle}
                      </strong>{' '}
                      · +65 pts
                    </div>
                    <button
                      type="button"
                      disabled={activeResult.questAdded}
                      onClick={() => handleAddQuest(activeResult)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeResult.questAdded
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
                          : 'bg-[#1F1A17] hover:bg-[#3A312B] text-white'
                      }`}
                    >
                      {activeResult.questAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{ui.addedToQuests}</span>
                        </>
                      ) : (
                        <span>{ui.addToQuests}</span>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-[#F4ECE0]/60 border border-[#DECDB8] text-center space-y-3">
                  <img
                    src={ASSETS.MAHARAJ_PORTRAIT}
                    alt="Shri Premanand Ji Maharaj"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover border border-[#DECDB8] mx-auto"
                  />
                  <h3 className="font-display text-2xl font-semibold text-[#1F1A17]">
                    {ui.askModalTitle}
                  </h3>
                  <p className="text-sm text-[#5C4E42] max-w-md mx-auto leading-relaxed">
                    {langMeta.subtitle}
                  </p>
                </div>
              )}

              {languageCounsels.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {languageCounsels.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        stopAudio();
                        setVoiceError(null);
                        setActiveResult(item);
                      }}
                      className={`text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                        activeResult?.id === item.id
                          ? 'bg-[#F4ECE0] border-[#C25E00]'
                          : 'bg-white border-[#DECDB8] hover:bg-[#F7F1E7]'
                      }`}
                    >
                      <p className="font-semibold text-[#1F1A17] truncate">{item.struggle}</p>
                      <p className="text-[#786554] truncate mt-0.5">
                        {item.focusArea} · {item.createdAt}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
