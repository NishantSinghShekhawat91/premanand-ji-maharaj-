import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, UserCheck, Volume2, X } from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from '../data/i18n';
import { ASSETS, getLocalizedSeekerSync } from '../data/satsangData';
import { DialogueChoice, LanguageCode, SeekerScenario } from '../types/game';
import { sadhanaAudio } from '../utils/audio';

const LOCALIZED_SEEKER_CACHE = new Map<string, SeekerScenario>();
const QUESTION_AUDIO_CACHE = new Map<string, string>();
const FEMALE_SEEKER_IDS = new Set([
  'seeker-meera',
  'seeker-kaveri',
  'seeker-lakshmi',
  'seeker-pratibha',
  'seeker-jayshree',
]);

interface DialogueModalProps {
  language: LanguageCode;
  seeker: SeekerScenario;
  alreadyGuided: boolean;
  onSelectChoice: (seeker: SeekerScenario, choice: DialogueChoice) => void;
  onBeforeSpeak?: () => void;
  onClose: () => void;
}

export const DialogueModal: React.FC<DialogueModalProps> = ({
  language,
  seeker,
  alreadyGuided,
  onSelectChoice,
  onBeforeSpeak,
  onClose,
}) => {
  const ui = UI_TRANSLATIONS[language];
  const langMeta = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[1];

  const [localizedSeeker, setLocalizedSeeker] = useState<SeekerScenario>(() =>
    getLocalizedSeekerSync(seeker, language)
  );
  const [translating, setTranslating] = useState<boolean>(
    language !== 'en' &&
      language !== 'hi' &&
      !LOCALIZED_SEEKER_CACHE.has(`${language}:${seeker.id}`)
  );
  const [selectedChoice, setSelectedChoice] = useState<DialogueChoice | null>(null);
  const [questionVoiceLoading, setQuestionVoiceLoading] = useState<boolean>(false);
  const [questionSpeaking, setQuestionSpeaking] = useState<boolean>(false);
  const [voiceLoading, setVoiceLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const questionAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mountedRef = useRef<boolean>(true);
  const autoSpokenKeyRef = useRef<string | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (questionAudioRef.current) {
        questionAudioRef.current.pause();
        questionAudioRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    let active = true;
    setSelectedChoice(null);
    setVoiceError(null);
    autoSpokenKeyRef.current = null;
    if (questionAudioRef.current) {
      questionAudioRef.current.pause();
      questionAudioRef.current = null;
      setQuestionSpeaking(false);
    }

    if (language === 'en' || language === 'hi') {
      setLocalizedSeeker(getLocalizedSeekerSync(seeker, language));
      setTranslating(false);
      return;
    }

    const cacheKey = `${language}:${seeker.id}`;
    const cached = LOCALIZED_SEEKER_CACHE.get(cacheKey);
    if (cached) {
      setLocalizedSeeker(cached);
      setTranslating(false);
      return;
    }

    setTranslating(true);
    fetch('/api/wisdom/localize-satsang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        payload: {
          name: seeker.name,
          role: seeker.role,
          locationLabel: seeker.locationLabel,
          question: seeker.question,
          context: seeker.context,
          choices: seeker.choices.map((c) => ({
            label: c.label,
            maharajReply: c.maharajReply,
            teachingTitle: c.teachingTitle,
            teachingQuote: c.teachingQuote,
          })),
        },
      }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Translation unavailable'))))
      .then((data) => {
        if (!active || !data?.question) return;
        const translated: SeekerScenario = {
          ...seeker,
          name: data.name || seeker.name,
          role: data.role || seeker.role,
          locationLabel: data.locationLabel || seeker.locationLabel,
          question: data.question,
          context: data.context || seeker.context,
          choices: seeker.choices.map((orig, i) => ({
            ...orig,
            label: data.choices?.[i]?.label || orig.label,
            maharajReply: data.choices?.[i]?.maharajReply || orig.maharajReply,
            teachingTitle: data.choices?.[i]?.teachingTitle || orig.teachingTitle,
            teachingQuote: data.choices?.[i]?.teachingQuote || orig.teachingQuote,
          })),
        };
        LOCALIZED_SEEKER_CACHE.set(cacheKey, translated);
        setLocalizedSeeker(translated);
      })
      .catch(() => {
        if (active) setLocalizedSeeker(seeker);
      })
      .finally(() => {
        if (active) setTranslating(false);
      });

    return () => {
      active = false;
    };
  }, [seeker, language]);

  const stopQuestionAudio = useCallback(() => {
    if (questionAudioRef.current) {
      questionAudioRef.current.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setQuestionSpeaking(false);
  }, []);

  const playWebSpeechFallback = useCallback(
    (textToSpeak: string, role: 'devotee_female' | 'devotee_male' | 'maharaj') => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
      try {
        window.speechSynthesis.cancel();
        const targetBcp = langMeta.bcp47 || 'hi-IN';
        const shortLang = targetBcp.split('-')[0].toLowerCase();
        const voices = window.speechSynthesis.getVoices?.() || [];
        const matchedVoice =
          voices.find((v) => v.lang.toLowerCase() === targetBcp.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(shortLang)) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
          voices[0];

        const utter = new SpeechSynthesisUtterance(textToSpeak);
        utter.lang = matchedVoice?.lang || targetBcp;
        if (matchedVoice) utter.voice = matchedVoice;
        utter.pitch = role === 'devotee_female' ? 1.12 : role === 'devotee_male' ? 0.98 : 0.94;
        utter.rate = 1.03;
        utter.volume = 1.0;
        utter.onend = () => {
          if (!mountedRef.current) return;
          if (role === 'maharaj') setIsSpeaking(false);
          else setQuestionSpeaking(false);
        };
        utter.onerror = () => {
          if (!mountedRef.current) return;
          if (role === 'maharaj') setIsSpeaking(false);
          else setQuestionSpeaking(false);
        };
        window.speechSynthesis.speak(utter);
        if (role === 'maharaj') setIsSpeaking(true);
        else setQuestionSpeaking(true);
        return true;
      } catch {
        return false;
      }
    },
    [langMeta.bcp47]
  );

  const speakDevoteeQuestion = useCallback(
    async (targetSeeker: SeekerScenario) => {
      const cacheKey = `${language}:${targetSeeker.id}:question`;
      const speakerRole = FEMALE_SEEKER_IDS.has(targetSeeker.id)
        ? 'devotee_female'
        : 'devotee_male';
      const spokenLine = `${ui.sacredGreeting} ${targetSeeker.question}`;

      sadhanaAudio.unlockAudio();
      onBeforeSpeak?.();
      if (audioRef.current) {
        audioRef.current.pause();
        setIsSpeaking(false);
      }

      const cachedUrl = QUESTION_AUDIO_CACHE.get(cacheKey);
      if (cachedUrl) {
        if (!mountedRef.current) return;
        if (questionAudioRef.current) questionAudioRef.current.pause();
        const qAudio = new Audio(cachedUrl);
        questionAudioRef.current = qAudio;
        qAudio.onended = () => {
          if (mountedRef.current) setQuestionSpeaking(false);
        };
        qAudio
          .play()
          .then(() => {
            if (mountedRef.current) setQuestionSpeaking(true);
          })
          .catch(() => {
            if (mountedRef.current) playWebSpeechFallback(spokenLine, speakerRole);
          });
        return;
      }

      setQuestionVoiceLoading(true);
      try {
        const ctrl = new AbortController();
        const tId = window.setTimeout(() => ctrl.abort(), 16000);
        let res: Response;
        try {
          res = await fetch('/api/wisdom/speak', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: spokenLine,
              language,
              speakerRole,
            }),
            signal: ctrl.signal,
          });
        } finally {
          window.clearTimeout(tId);
        }
        const data = await res.json();
        if (!mountedRef.current) return;
        if (!res.ok || !data?.audioBase64) {
          playWebSpeechFallback(spokenLine, speakerRole);
          return;
        }

        const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        QUESTION_AUDIO_CACHE.set(cacheKey, dataUrl);

        if (questionAudioRef.current) questionAudioRef.current.pause();
        const qAudio = new Audio(dataUrl);
        questionAudioRef.current = qAudio;
        qAudio.onended = () => {
          if (mountedRef.current) setQuestionSpeaking(false);
        };
        qAudio
          .play()
          .then(() => {
            if (mountedRef.current) setQuestionSpeaking(true);
          })
          .catch(() => {
            if (mountedRef.current) playWebSpeechFallback(spokenLine, speakerRole);
          });
      } catch {
        if (mountedRef.current) {
          playWebSpeechFallback(spokenLine, speakerRole);
        }
      } finally {
        if (mountedRef.current) setQuestionVoiceLoading(false);
      }
    },
    [language, onBeforeSpeak, playWebSpeechFallback, ui.sacredGreeting]
  );

  // Automatically stand & speak devotee question once localized text is ready
  useEffect(() => {
    if (translating || selectedChoice) return;
    const spokenKey = `${language}:${localizedSeeker.id}`;
    if (autoSpokenKeyRef.current === spokenKey) return;
    autoSpokenKeyRef.current = spokenKey;

    if (!sadhanaAudio.isMuted()) {
      void speakDevoteeQuestion(localizedSeeker);
    }
  }, [translating, selectedChoice, language, localizedSeeker, speakDevoteeQuestion]);

  const speakReply = async (choice: DialogueChoice) => {
    const spokenReply = `${choice.maharajReply} ${choice.teachingQuote}`;
    setVoiceError(null);
    setVoiceLoading(true);
    sadhanaAudio.unlockAudio();
    onBeforeSpeak?.();
    stopQuestionAudio();
    try {
      const ctrl = new AbortController();
      const tId = window.setTimeout(() => ctrl.abort(), 16500);
      let res: Response;
      try {
        res = await fetch('/api/wisdom/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: spokenReply,
            language,
            speakerRole: 'maharaj',
          }),
          signal: ctrl.signal,
        });
      } finally {
        window.clearTimeout(tId);
      }
      const data = await res.json();
      if (!mountedRef.current) return;
      if (!res.ok || !data?.audioBase64) {
        if (!playWebSpeechFallback(spokenReply, 'maharaj')) {
          setVoiceError(data?.error || 'Could not play voice.');
        }
        return;
      }

      if (audioRef.current) audioRef.current.pause();
      const audio = new Audio(
        `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`
      );
      sadhanaAudio.attachSaintlyEqToAudioElement(audio);
      audioRef.current = audio;
      audio.onended = () => {
        if (mountedRef.current) setIsSpeaking(false);
      };
      audio
        .play()
        .then(() => {
          if (mountedRef.current) setIsSpeaking(true);
        })
        .catch(() => {
          if (mountedRef.current && !playWebSpeechFallback(spokenReply, 'maharaj')) {
            setIsSpeaking(false);
          }
        });
    } catch {
      if (mountedRef.current && !playWebSpeechFallback(spokenReply, 'maharaj')) {
        setVoiceError('Network error while loading voice.');
      }
    } finally {
      if (mountedRef.current) setVoiceLoading(false);
    }
  };

  const handleChoose = (choice: DialogueChoice) => {
    stopQuestionAudio();
    setSelectedChoice(choice);
    if (!alreadyGuided) {
      onSelectChoice(localizedSeeker, choice);
    }
    void speakReply(choice);
  };

  const toggleQuestionVoice = () => {
    if (questionSpeaking && questionAudioRef.current) {
      questionAudioRef.current.pause();
      setQuestionSpeaking(false);
      return;
    }
    if (
      questionAudioRef.current &&
      questionAudioRef.current.src &&
      !questionAudioRef.current.ended
    ) {
      onBeforeSpeak?.();
      questionAudioRef.current
        .play()
        .then(() => setQuestionSpeaking(true))
        .catch(() => {});
      return;
    }
    void speakDevoteeQuestion(localizedSeeker);
  };

  const toggleVoice = () => {
    if (!selectedChoice) return;
    if (isSpeaking && audioRef.current) {
      audioRef.current.pause();
      setIsSpeaking(false);
      return;
    }
    if (audioRef.current && audioRef.current.src && !audioRef.current.ended) {
      onBeforeSpeak?.();
      audioRef.current
        .play()
        .then(() => setIsSpeaking(true))
        .catch(() => {});
      return;
    }
    void speakReply(selectedChoice);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialogue-seeker-name"
    >
      <div className="bg-[#FAF6EF] text-[#1F1A17] w-full max-w-3xl rounded-xl border border-[#DECDB8] overflow-hidden my-auto">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5DAC8] bg-[#F4ECE0]">
          <div>
            <p className="text-xs font-medium text-[#786554]">
              Ekantik Vartalap · {localizedSeeker.locationLabel} · {langMeta.nativeName}
            </p>
            <h2
              id="dialogue-seeker-name"
              className="font-display text-2xl font-semibold text-[#1F1A17]"
            >
              {localizedSeeker.name} — {localizedSeeker.role}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              stopQuestionAudio();
              if (audioRef.current) audioRef.current.pause();
              onClose();
            }}
            aria-label="Close dialogue"
            className="p-2 rounded-lg text-[#5C4E42] hover:bg-[#E7DAC9] hover:text-[#1F1A17] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {translating ? (
            <div className="py-12 flex items-center justify-center gap-3 text-sm text-[#5C4E42]">
              <Loader2 className="w-5 h-5 animate-spin text-[#C25E00]" />
              <span>{ui.listeningReflecting}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4 rounded-lg overflow-hidden border border-[#DECDB8] bg-[#E8DCCA] aspect-[4/3]">
                  <img
                    src={localizedSeeker.imageUrl}
                    alt={localizedSeeker.locationLabel}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-100/80 border border-[#DECDB8] text-xs font-semibold text-[#9A4900]">
                    <UserCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.devoteeStandingLabel}</span>
                  </div>

                  <p className="text-sm text-[#6B5B4D] leading-relaxed">
                    {localizedSeeker.context}
                  </p>

                  <div className="p-4 rounded-lg bg-[#F2EAE0] border border-[#DECDB8] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#786554]">
                        {localizedSeeker.name}:
                      </p>
                      <button
                        type="button"
                        disabled={questionVoiceLoading}
                        onClick={toggleQuestionVoice}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-[#FAF6EF] border border-[#DECDB8] text-xs font-semibold text-[#1F1A17] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                      >
                        {questionVoiceLoading ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin text-[#C25E00]" />
                            <span>{ui.preparingVoice}</span>
                          </>
                        ) : questionSpeaking ? (
                          <>
                            <Pause className="w-3 h-3 text-[#C25E00]" />
                            <span>{ui.pauseVoice}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3 text-[#C25E00]" />
                            <span>{ui.listenQuestion}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-base font-medium text-[#1F1A17] leading-relaxed">
                      “<span className="text-[#9A4900] font-semibold">{ui.sacredGreeting}</span>{' '}
                      {localizedSeeker.question}”
                    </p>
                  </div>
                </div>
              </div>

              {!selectedChoice ? (
                <div className="space-y-2.5">
                  {localizedSeeker.choices.map((choice, idx) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleChoose(choice)}
                      className="w-full text-left p-4 rounded-lg border border-[#DECDB8] bg-white hover:bg-[#F7F1E7] hover:border-[#C25E00] transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono-nums text-xs font-semibold text-[#C25E00] pt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <p className="text-sm font-medium text-[#1F1A17] leading-snug">
                          {choice.label}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="p-5 rounded-lg bg-[#F4ECE0] border border-[#DECDB8] flex flex-col sm:flex-row gap-4 items-start">
                    <img
                      src={ASSETS.MAHARAJ_PORTRAIT}
                      alt="Shri Premanand Ji Maharaj"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover border border-[#DECDB8] shrink-0"
                    />
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-medium text-[#786554]">
                          {selectedChoice.teachingTitle} · {langMeta.nativeName}
                        </p>
                        <button
                          type="button"
                          disabled={voiceLoading}
                          onClick={toggleVoice}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white hover:bg-[#FAF6EF] border border-[#DECDB8] text-xs font-semibold text-[#1F1A17] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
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
                      </div>

                      {voiceError && (
                        <p className="text-xs text-amber-900">{voiceError}</p>
                      )}

                      <p className="text-sm sm:text-base text-[#1F1A17] leading-relaxed">
                        “{selectedChoice.maharajReply}”
                      </p>
                      <p className="text-xs text-[#5C4E42] pt-1 font-medium">
                        {selectedChoice.teachingQuote}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <div className="text-xs text-[#5C4E42] font-mono-nums">
                      {[
                        selectedChoice.delta.shanti
                          ? `+${selectedChoice.delta.shanti} Shanti`
                          : null,
                        selectedChoice.delta.karuna
                          ? `+${selectedChoice.delta.karuna} Karuna`
                          : null,
                        selectedChoice.delta.bhakti
                          ? `+${selectedChoice.delta.bhakti} Bhakti`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        stopQuestionAudio();
                        if (audioRef.current) audioRef.current.pause();
                        onClose();
                      }}
                      className="px-5 py-2.5 bg-[#C25E00] hover:bg-[#A14D00] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {ui.continueParikrama}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
