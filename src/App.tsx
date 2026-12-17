import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Armchair,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Camera,
  CheckSquare,
  Flag,
  Footprints,
  Globe,
  Headphones,
  Music,
  Pause,
  Play,
  RefreshCw,
  Repeat,
  Smartphone,
  Sparkles,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { AnalogJoystick } from './components/AnalogJoystick';
import { CircularMinimap } from './components/CircularMinimap';
import { DailyQuestsModal } from './components/DailyQuestsModal';
import { DialogueModal } from './components/DialogueModal';
import { GameSummaryModal } from './components/GameSummaryModal';
import { KathaPlayerModal } from './components/KathaPlayerModal';
import { LanguageGate } from './components/LanguageGate';
import { TitleScreen } from './components/TitleScreen';
import { Vrindavan3DScene } from './components/Vrindavan3DScene';
import { WisdomCounselModal } from './components/WisdomCounselModal';
import { WisdomJournal } from './components/WisdomJournal';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from './data/i18n';
import { KATHA_TRACKS, KathaTrack } from './data/kathaData';
import { getLocalizedSeekerSync, SEEKER_SCENARIOS, SEVA_LABELS_BY_LANG } from './data/satsangData';
import {
  CameraMode,
  DialogueChoice,
  GameState,
  LanguageCode,
  MeterDelta,
  Meters,
  MoveDirection,
  PersistentProgress,
  PersonalCounselEntry,
  QuestCategory,
  QuestMetricKey,
  SeekerScenario,
  SessionSummary,
  SevaSpot,
  TimePhase,
} from './types/game';
import { sadhanaAudio } from './utils/audio';
import {
  createPersonalizedQuest,
  loadProgress,
  recordTeaching,
  savePersonalCounsel,
  saveProgress,
} from './utils/storage';

const INITIAL_METERS: Meters = {
  shanti: 72,
  karuna: 55,
  bhakti: 60,
  prana: 90,
};

function clampMeter(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

function applyDelta(meters: Meters, delta: MeterDelta): Meters {
  return {
    shanti: clampMeter(meters.shanti + (delta.shanti || 0)),
    karuna: clampMeter(meters.karuna + (delta.karuna || 0)),
    bhakti: clampMeter(meters.bhakti + (delta.bhakti || 0)),
    prana: clampMeter(meters.prana + (delta.prana || 0)),
  };
}

export default function App() {
  const [progress, setProgress] = useState<PersistentProgress>(() => loadProgress());
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(
    () => progress.selectedLanguage || 'hi'
  );
  // Always ask language option first on launch!
  const [gameState, setGameState] = useState<GameState>('LANGUAGE_SELECT');
  const [returnState, setReturnState] = useState<GameState>('TITLE_MENU');

  const [sessionId, setSessionId] = useState<number>(1);
  const [meters, setMeters] = useState<Meters>(INITIAL_METERS);
  const [naamJapCount, setNaamJapCount] = useState<number>(0);
  const [guidedSeekerIds, setGuidedSeekerIds] = useState<string[]>([]);
  const [sevaPerformed, setSevaPerformed] = useState<number>(0);
  const [obstaclesDissolved, setObstaclesDissolved] = useState<number>(0);
  const [sessionPointsEarned, setSessionPointsEarned] = useState<number>(0);
  const [sevaCooldowns, setSevaCooldowns] = useState<Record<string, number>>({});

  const [cameraMode, setCameraMode] = useState<CameraMode>('FOLLOW');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isSeatedOnAsan, setIsSeatedOnAsan] = useState<boolean>(false);

  const dpadInputRef = useRef<Record<MoveDirection, boolean>>({
    UP: false,
    DOWN: false,
    LEFT: false,
    RIGHT: false,
  });
  const joystickRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const camNudgeRef = useRef<{ yaw: number }>({ yaw: 0 });
  const minimapRef = useRef<{ playerX: number; playerZ: number; camYaw: number }>({
    playerX: 9.5,
    playerZ: -10,
    camYaw: 0,
  });

  const [activeSeeker, setActiveSeeker] = useState<SeekerScenario | null>(null);
  const [nearbyTarget, setNearbyTarget] = useState<
    | { kind: 'SEEKER'; seeker: SeekerScenario }
    | { kind: 'SEVA'; seva: SevaSpot; cooldown: number }
    | { kind: 'ASAN' }
    | null
  >(null);

  const [chantPulseTrigger, setChantPulseTrigger] = useState<number>(0);
  const [interactTrigger, setInteractTrigger] = useState<number>(0);
  const [jumpTrigger, setJumpTrigger] = useState<number>(0);
  const [autoNaamJap, setAutoNaamJap] = useState<boolean>(false);
  const [inRadhaMandir, setInRadhaMandir] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [summary, setSummary] = useState<SessionSummary | null>(null);

  // Voice-Only Katha Player State (persists across 3D Vrindavan exploration)
  const [kathaTrackIndex, setKathaTrackIndex] = useState<number>(0);
  const [kathaDiscourses, setKathaDiscourses] = useState<Record<string, string>>({});
  const [kathaAudioUrls, setKathaAudioUrls] = useState<Record<string, string>>({});
  const [kathaLoading, setKathaLoading] = useState<boolean>(false);
  const [kathaPlaying, setKathaPlaying] = useState<boolean>(false);
  const [kathaError, setKathaError] = useState<string | null>(null);
  const [showKathaMiniBar, setShowKathaMiniBar] = useState<boolean>(false);

  const lastChantAtRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);
  const kathaAudioRef = useRef<HTMLAudioElement | null>(null);
  const kathaRequestSeqRef = useRef<number>(0);
  const kathaDiscourseRef = useRef<Record<string, string>>({});
  const kathaAudioUrlRef = useRef<Record<string, string>>({});

  const ui = UI_TRANSLATIONS[selectedLang];
  const langMeta = LANGUAGE_OPTIONS.find((l) => l.code === selectedLang) || LANGUAGE_OPTIONS[1];
  const activeKathaTrack = KATHA_TRACKS[kathaTrackIndex] || KATHA_TRACKS[0];
  const activeKathaKey = `${selectedLang}:${activeKathaTrack.id}`;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3200);
  }, []);

  const pauseKathaAudio = useCallback(() => {
    if (kathaAudioRef.current) {
      kathaAudioRef.current.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setKathaPlaying(false);
  }, []);

  const stopKathaAudio = useCallback(() => {
    kathaRequestSeqRef.current += 1;
    if (kathaAudioRef.current) {
      kathaAudioRef.current.pause();
      kathaAudioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setKathaLoading(false);
    setKathaPlaying(false);
    setShowKathaMiniBar(false);
  }, []);

  useEffect(() => {
    void sadhanaAudio.preloadNaamVoice();
    return () => {
      if (kathaAudioRef.current) {
        kathaAudioRef.current.pause();
        kathaAudioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const playKathaTrack = useCallback(
    async (track: KathaTrack) => {
      const lang = selectedLang;
      const cacheKey = `${lang}:${track.id}`;
      const reqId = ++kathaRequestSeqRef.current;

      sadhanaAudio.unlockAudio();
      if (sadhanaAudio.isMuted()) {
        setMuted(false);
        sadhanaAudio.setMuted(false);
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        try {
          const primeUtter = new SpeechSynthesisUtterance(' ');
          primeUtter.volume = 0;
          window.speechSynthesis.speak(primeUtter);
        } catch {
          // ignore
        }
      }

      if (!kathaAudioRef.current) {
        kathaAudioRef.current = new Audio();
      } else {
        kathaAudioRef.current.pause();
      }
      // Gesture-unlock persistent Audio element synchronously before async fetch
      const audioEl = kathaAudioRef.current;
      try {
        audioEl.src =
          'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
        const p = audioEl.play();
        if (p) {
          p.then(() => {
            if (
              kathaRequestSeqRef.current === reqId &&
              audioEl.src.startsWith('data:audio/wav;base64,UklGRig')
            ) {
              audioEl.pause();
            }
          }).catch(() => {});
        }
      } catch {
        // ignore priming error
      }

      setKathaPlaying(false);
      setKathaError(null);
      setShowKathaMiniBar(true);

      const speakFallbackWithWebSpeech = (textToSpeak: string): boolean => {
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
          utter.rate = 1.03;
          utter.pitch = 0.94;
          utter.volume = 1.0;
          utter.onstart = () => {
            if (kathaRequestSeqRef.current === reqId) {
              setKathaPlaying(true);
              setKathaError(null);
            }
          };
          utter.onend = () => {
            if (kathaRequestSeqRef.current === reqId) {
              setKathaPlaying(false);
            }
          };
          utter.onerror = () => {
            if (kathaRequestSeqRef.current === reqId) {
              setKathaPlaying(false);
            }
          };
          window.speechSynthesis.speak(utter);
          setKathaPlaying(true);
          return true;
        } catch {
          return false;
        }
      };

      const startElementPlayback = (audioUrl: string, textFallback: string) => {
        if (kathaRequestSeqRef.current !== reqId) return;
        audioEl.pause();
        audioEl.src = audioUrl;
        audioEl.currentTime = 0;
        audioEl.playbackRate = 1.02;
        audioEl.volume = 1.0;
        sadhanaAudio.attachSaintlyEqToAudioElement(audioEl);
        audioEl.onended = () => {
          if (kathaAudioRef.current === audioEl) {
            setKathaPlaying(false);
          }
        };
        audioEl
          .play()
          .then(() => {
            if (kathaRequestSeqRef.current === reqId) {
              setKathaPlaying(true);
              setKathaError(null);
            }
          })
          .catch(() => {
            if (kathaRequestSeqRef.current === reqId) {
              if (!speakFallbackWithWebSpeech(textFallback)) {
                setKathaPlaying(false);
                setKathaError(ui.listenVoice);
              }
            }
          });
      };

      // Use built-in curated Katha script immediately so voice generation starts with zero LLM delay
      let discourse =
        kathaDiscourseRef.current[cacheKey] ||
        track.scripts?.[lang] ||
        track.scripts?.en ||
        '';
      if (discourse && !kathaDiscourseRef.current[cacheKey]) {
        kathaDiscourseRef.current[cacheKey] = discourse;
        setKathaDiscourses((prev) => ({ ...prev, [cacheKey]: discourse }));
      }

      const cachedAudio = kathaAudioUrlRef.current[cacheKey];
      if (cachedAudio) {
        setKathaLoading(false);
        startElementPlayback(cachedAudio, discourse);
        return;
      }

      setKathaLoading(true);
      try {
        if (!discourse) {
          const title = track.titles[lang] || track.titles.en;
          const kathaRes = await fetch('/api/wisdom/katha', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              topicTitle: title,
              topicFocus: track.focusPrompt,
              theme: title,
              focusPrompt: track.focusPrompt,
              language: lang,
            }),
          });
          const kathaData = await kathaRes.json();
          if (kathaRequestSeqRef.current !== reqId) return;
          if (!kathaRes.ok || !kathaData?.discourse) {
            setKathaError(kathaData?.error || 'Could not load Katha discourse.');
            return;
          }
          discourse = kathaData.discourse;
          kathaDiscourseRef.current[cacheKey] = discourse;
          setKathaDiscourses((prev) => ({ ...prev, [cacheKey]: discourse }));
        }

        const speakCtrl = new AbortController();
        const timeoutId = window.setTimeout(() => speakCtrl.abort(), 18500);
        let speakRes: Response;
        try {
          speakRes = await fetch('/api/wisdom/speak', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: discourse,
              language: lang,
              speakerRole: 'maharaj',
            }),
            signal: speakCtrl.signal,
          });
        } finally {
          window.clearTimeout(timeoutId);
        }

        const speakData = await speakRes.json();
        if (kathaRequestSeqRef.current !== reqId) return;
        if (!speakRes.ok || !speakData?.audioBase64) {
          if (!speakFallbackWithWebSpeech(discourse)) {
            setKathaError(speakData?.error || 'Could not generate Maharaj Ji voice.');
          }
          return;
        }

        const dataUrl = `data:${speakData.mimeType || 'audio/wav'};base64,${speakData.audioBase64}`;
        kathaAudioUrlRef.current[cacheKey] = dataUrl;
        setKathaAudioUrls((prev) => ({ ...prev, [cacheKey]: dataUrl }));
        startElementPlayback(dataUrl, discourse);
      } catch {
        if (kathaRequestSeqRef.current === reqId) {
          if (!discourse || !speakFallbackWithWebSpeech(discourse)) {
            setKathaError('Network error while loading Katha voice.');
          }
        }
      } finally {
        if (kathaRequestSeqRef.current === reqId) {
          setKathaLoading(false);
        }
      }
    },
    [selectedLang, langMeta.bcp47, ui.listenVoice]
  );

  const handleSelectKathaTrack = useCallback(
    (track: KathaTrack) => {
      const idx = KATHA_TRACKS.findIndex((t) => t.id === track.id);
      if (idx >= 0) setKathaTrackIndex(idx);
      void playKathaTrack(track);
    },
    [playKathaTrack]
  );

  const handleChangeKatha = useCallback(() => {
    const nextIdx = (kathaTrackIndex + 1) % KATHA_TRACKS.length;
    setKathaTrackIndex(nextIdx);
    const nextTrack = KATHA_TRACKS[nextIdx];
    void playKathaTrack(nextTrack);
  }, [kathaTrackIndex, playKathaTrack]);

  const toggleKathaPlayPause = useCallback(() => {
    if (kathaLoading) return;
    sadhanaAudio.unlockAudio();
    if (kathaPlaying) {
      pauseKathaAudio();
      return;
    }
    const cachedUrl = kathaAudioUrlRef.current[activeKathaKey];
    if (kathaAudioRef.current && cachedUrl) {
      if (sadhanaAudio.isMuted()) {
        setMuted(false);
        sadhanaAudio.setMuted(false);
      }
      if (kathaAudioRef.current.src !== cachedUrl) {
        kathaAudioRef.current.src = cachedUrl;
      }
      if (kathaAudioRef.current.ended) {
        kathaAudioRef.current.currentTime = 0;
      }
      sadhanaAudio.attachSaintlyEqToAudioElement(kathaAudioRef.current);
      kathaAudioRef.current
        .play()
        .then(() => {
          setKathaPlaying(true);
          setKathaError(null);
        })
        .catch(() => setKathaPlaying(false));
      return;
    }
    void playKathaTrack(activeKathaTrack);
  }, [kathaLoading, kathaPlaying, activeKathaKey, playKathaTrack, activeKathaTrack]);

  const handleSelectLanguage = (lang: LanguageCode) => {
    pauseKathaAudio();
    kathaRequestSeqRef.current += 1;
    if (kathaAudioRef.current) {
      kathaAudioRef.current = null;
    }
    setKathaLoading(false);
    setSelectedLang(lang);
    void sadhanaAudio.preloadNaamVoice();
    setProgress((prev) => {
      const next: PersistentProgress = { ...prev, selectedLanguage: lang };
      saveProgress(next);
      return next;
    });
  };

  // Derive Time Phase naturally from day progress
  const timePhase: TimePhase = useMemo(() => {
    const score =
      guidedSeekerIds.length * 12 + sevaPerformed * 5 + Math.floor(naamJapCount / 15);
    if (score >= 75) return 'SANDHYA_AARTI';
    if (score >= 42) return 'SATSANG_SABHA';
    if (score >= 16) return 'PRATAH_SEVA';
    return 'BRAHMAMUHURTA';
  }, [guidedSeekerIds.length, sevaPerformed, naamJapCount]);

  const activePhaseDisplay = ui.phaseLabels[timePhase];

  const advanceQuestMetric = useCallback(
    (metricKey: QuestMetricKey, amount: number = 1) => {
      setProgress((prev) => {
        let pointsGained = 0;
        let completedTitle: string | null = null;

        const updatedQuests = prev.dailyQuests.map((q) => {
          if (q.completed || q.metricKey !== metricKey) return q;
          const nextProg = Math.min(q.target, q.progress + amount);
          const nowDone = nextProg >= q.target;
          if (nowDone) {
            pointsGained += q.pointsReward;
            completedTitle = q.title;
          }
          return {
            ...q,
            progress: nextProg,
            completed: nowDone,
          };
        });

        const next: PersistentProgress = {
          ...prev,
          spiritualPoints: prev.spiritualPoints + pointsGained,
          dailyQuests: updatedQuests,
        };
        saveProgress(next);

        if (pointsGained > 0 && completedTitle) {
          setSessionPointsEarned((s) => s + pointsGained);
          sadhanaAudio.playGhanti();
          showToast(`${completedTitle} · +${pointsGained} pts`);
        }

        return next;
      });
    },
    [showToast]
  );

  const startNewSession = useCallback(() => {
    setSessionId((id) => id + 1);
    setMeters(INITIAL_METERS);
    setNaamJapCount(0);
    setGuidedSeekerIds([]);
    setSevaPerformed(0);
    setObstaclesDissolved(0);
    setSessionPointsEarned(0);
    setSevaCooldowns({});
    setCameraMode('FOLLOW');
    setIsRunning(false);
    setIsSeatedOnAsan(false);
    setInRadhaMandir(false);
    setActiveSeeker(null);
    setNearbyTarget(null);
    setSummary(null);
    setGameState('PLAYING');
    sadhanaAudio.playGhanti();
    void sadhanaAudio.preloadNaamVoice();
    showToast(ui.radhaKeliKunjHome);
  }, [showToast, ui.radhaKeliKunjHome]);

  const finishDay = useCallback(
    (outcome: 'COMPLETED' | 'RESTED') => {
      if (outcome === 'COMPLETED') {
        sadhanaAudio.playVictoryAarti();
      }
      setProgress((prev) => {
        const next: PersistentProgress = {
          ...prev,
          daysCompleted: prev.daysCompleted + 1,
        };
        saveProgress(next);
        return next;
      });
      setSummary({
        naamJapCount,
        malasCompleted: Math.floor(naamJapCount / 108),
        seekersGuided: guidedSeekerIds.length,
        sevaPerformed,
        obstaclesDissolved,
        spiritualPointsEarned: sessionPointsEarned,
        finalMeters: meters,
        outcome,
      });
      setGameState('DAY_SUMMARY');
    },
    [
      naamJapCount,
      guidedSeekerIds.length,
      sevaPerformed,
      obstaclesDissolved,
      sessionPointsEarned,
      meters,
    ]
  );

  useEffect(() => {
    if (gameState === 'PLAYING' && meters.prana <= 0) {
      finishDay('RESTED');
    }
  }, [gameState, meters.prana, finishDay]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setSevaCooldowns((prev) => {
        const next: Record<string, number> = {};
        let changed = false;
        for (const [k, v] of Object.entries(prev)) {
          if (v > 1) {
            next[k] = v - 1;
            changed = true;
          } else if (v > 0) {
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  const triggerNaamJap = useCallback(() => {
    const now = performance.now();
    if (now - lastChantAtRef.current < 190) return;
    lastChantAtRef.current = now;

    setNaamJapCount((c) => {
      const nextCount = c + 1;
      sadhanaAudio.playMaharajNaamVoice(nextCount);
      if (nextCount % 108 === 0) {
        sadhanaAudio.playVictoryAarti();
        showToast('108 Mala · +25 Spiritual Points');
        setProgress((prev) => {
          const next: PersistentProgress = {
            ...prev,
            lifetimeNaamJap: prev.lifetimeNaamJap + 1,
            lifetimeMalas: prev.lifetimeMalas + 1,
            spiritualPoints: prev.spiritualPoints + 25,
          };
          saveProgress(next);
          return next;
        });
        setSessionPointsEarned((s) => s + 25);
      } else {
        setProgress((prev) => {
          const next: PersistentProgress = {
            ...prev,
            lifetimeNaamJap: prev.lifetimeNaamJap + 1,
          };
          saveProgress(next);
          return next;
        });
      }
      return nextCount;
    });

    setMeters((m) => applyDelta(m, { bhakti: 1, shanti: 1 }));
    setChantPulseTrigger((n) => n + 1);
    advanceQuestMetric('NAAM_JAP', 1);
  }, [advanceQuestMetric, showToast]);

  // Continuous Auto Naam Jap ("राधा राधा" continuous loop manually OR automatically inside Shri Radha Rani Mandir)
  const effectiveAutoJap = autoNaamJap || inRadhaMandir;
  useEffect(() => {
    if (!effectiveAutoJap || gameState !== 'PLAYING') return;
    triggerNaamJap();
    const id = window.setInterval(() => {
      triggerNaamJap();
    }, 980);
    return () => window.clearInterval(id);
  }, [effectiveAutoJap, gameState, triggerNaamJap]);

  const handleRadhaMandirPresenceChange = useCallback(
    (inside: boolean) => {
      setInRadhaMandir(inside);
      if (inside) {
        sadhanaAudio.playGhanti();
        showToast(ui.radhaMandirToast);
      }
    },
    [showToast, ui.radhaMandirToast]
  );

  const handleSitAtAsan = useCallback(() => {
    setIsSeatedOnAsan(true);
    setCameraMode('ASAN_DARBAR');
    sadhanaAudio.playGhanti();
    showToast(`${ui.radhaKeliKunjHome} · ${ui.sitAsan}`);
  }, [showToast, ui.radhaKeliKunjHome, ui.sitAsan]);

  const handleStandUp = useCallback(() => {
    setIsSeatedOnAsan(false);
    setCameraMode((prev) => (prev === 'ASAN_DARBAR' ? 'FOLLOW' : prev));
  }, []);

  const cycleCameraMode = useCallback(() => {
    setCameraMode((m) =>
      m === 'FOLLOW' ? 'ASAN_DARBAR' : m === 'ASAN_DARBAR' ? 'ORBIT_KELI_KUNJ' : 'FOLLOW'
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'INPUT'
      ) {
        return;
      }

      if (gameState === 'PLAYING') {
        const lower = e.key.toLowerCase();
        if (e.code === 'Space') {
          e.preventDefault();
          triggerNaamJap();
        } else if (lower === 'e') {
          e.preventDefault();
          setInteractTrigger((n) => n + 1);
        } else if (lower === 'f') {
          e.preventDefault();
          if (isSeatedOnAsan) handleStandUp();
          else handleSitAtAsan();
        } else if (lower === 'r') {
          e.preventDefault();
          setIsRunning((r) => !r);
        } else if (lower === 'j') {
          e.preventDefault();
          setJumpTrigger((n) => n + 1);
        } else if (lower === 'n') {
          e.preventDefault();
          setAutoNaamJap((a) => !a);
        } else if (lower === 'c') {
          e.preventDefault();
          cycleCameraMode();
        }
      } else if (e.key === 'Escape') {
        if (
          gameState === 'DIALOGUE' ||
          gameState === 'WISDOM_COUNSEL' ||
          gameState === 'QUESTS' ||
          gameState === 'JOURNAL' ||
          gameState === 'KATHA_PLAYER'
        ) {
          setActiveSeeker(null);
          setGameState(returnState);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, returnState, triggerNaamJap, isSeatedOnAsan, handleSitAtAsan, handleStandUp, cycleCameraMode]);

  const handleInteractSeeker = useCallback(
    (seeker: SeekerScenario) => {
      pauseKathaAudio();
      setActiveSeeker(seeker);
      setReturnState('PLAYING');
      setGameState('DIALOGUE');
    },
    [pauseKathaAudio]
  );

  const handleInteractVisitingDevotee = useCallback(() => {
    pauseKathaAudio();
    const nextUnguided =
      SEEKER_SCENARIOS.find((s) => !guidedSeekerIds.includes(s.id)) || SEEKER_SCENARIOS[0];
    setActiveSeeker(nextUnguided);
    setReturnState('PLAYING');
    setGameState('DIALOGUE');
  }, [guidedSeekerIds, pauseKathaAudio]);

  const handleInteractSeva = useCallback(
    (seva: SevaSpot) => {
      const remaining = Math.ceil(sevaCooldowns[seva.id] || 0);
      const localized = SEVA_LABELS_BY_LANG[selectedLang][seva.id];
      const title = localized?.title || seva.title;
      const action = localized?.action || seva.actionLabel;

      if (remaining > 0) {
        showToast(`${title} (${remaining}s)`);
        return;
      }
      setSevaCooldowns((prev) => ({ ...prev, [seva.id]: seva.cooldownSec }));
      setMeters((m) => applyDelta(m, seva.delta));
      setSevaPerformed((s) => s + 1);
      setSessionPointsEarned((p) => p + 15);
      setProgress((prev) => {
        const next: PersistentProgress = {
          ...prev,
          spiritualPoints: prev.spiritualPoints + 15,
        };
        saveProgress(next);
        return next;
      });
      sadhanaAudio.playGhanti();
      showToast(`${action} · +15 pts`);
      advanceQuestMetric('SEVA_ACTS', 1);
    },
    [sevaCooldowns, selectedLang, showToast, advanceQuestMetric]
  );

  const handleSelectDialogueChoice = useCallback(
    (seeker: SeekerScenario, choice: DialogueChoice) => {
      sadhanaAudio.playWisdomChord();
      setMeters((m) => applyDelta(m, choice.delta));
      setGuidedSeekerIds((ids) => (ids.includes(seeker.id) ? ids : [...ids, seeker.id]));
      const pts = choice.isOptimal ? 30 : 15;
      setSessionPointsEarned((p) => p + pts);

      setProgress((prev) => {
        const withTeaching = recordTeaching(prev, {
          scenarioId: seeker.id,
          seekerName: seeker.name,
          teachingTitle: choice.teachingTitle,
          teachingQuote: choice.teachingQuote,
          unlockedAt: new Date().toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
          }),
        });
        const next: PersistentProgress = {
          ...withTeaching,
          spiritualPoints: withTeaching.spiritualPoints + pts,
        };
        saveProgress(next);
        return next;
      });

      advanceQuestMetric('SEEKERS_GUIDED', 1);
    },
    [advanceQuestMetric]
  );

  const handleCollectBead = useCallback((kind: 'LOTUS_PETAL' | 'TULSI_BEAD') => {
    sadhanaAudio.playNaamChime(3);
    setMeters((m) =>
      applyDelta(m, kind === 'TULSI_BEAD' ? { bhakti: 4, shanti: 2 } : { shanti: 4, prana: 2 })
    );
  }, []);

  const handleDissolveObstacle = useCallback(
    (_label: string) => {
      setObstaclesDissolved((n) => n + 1);
      setMeters((m) => applyDelta(m, { shanti: 2, bhakti: 1 }));
      advanceQuestMetric('OBSTACLES_DISSOLVED', 1);
    },
    [advanceQuestMetric]
  );

  const handleObstacleTouch = useCallback(
    (label: string) => {
      sadhanaAudio.playDistractionThud();
      setMeters((m) => applyDelta(m, { shanti: -7, prana: -8 }));
      showToast(`${label} · ${ui.chantRadha}`);
    },
    [showToast, ui.chantRadha]
  );

  const handleSaveCounsel = useCallback((entry: PersonalCounselEntry) => {
    setProgress((prev) => savePersonalCounsel(prev, entry));
    sadhanaAudio.playWisdomChord();
  }, []);

  const handleAddQuestFromCounsel = useCallback(
    (
      counselId: string,
      title: string,
      description: string,
      category: QuestCategory
    ) => {
      const newQuest = createPersonalizedQuest(title, description, category);
      setProgress((prev) => {
        const updatedCounsels = prev.personalCounsels.map((c) =>
          c.id === counselId ? { ...c, questAdded: true } : c
        );
        const next: PersistentProgress = {
          ...prev,
          dailyQuests: [newQuest, ...prev.dailyQuests],
          personalCounsels: updatedCounsels,
        };
        saveProgress(next);
        return next;
      });
      sadhanaAudio.playGhanti();
      showToast(`+ ${title}`);
    },
    [showToast]
  );

  const handleCompletePersonalQuest = useCallback(
    (questId: string) => {
      setProgress((prev) => {
        let gained = 0;
        let title = '';
        const updatedQuests = prev.dailyQuests.map((q) => {
          if (q.id !== questId || q.completed) return q;
          gained = q.pointsReward;
          title = q.title;
          return { ...q, progress: q.target, completed: true };
        });

        const next: PersistentProgress = {
          ...prev,
          spiritualPoints: prev.spiritualPoints + gained,
          dailyQuests: updatedQuests,
        };
        saveProgress(next);

        if (gained > 0) {
          setSessionPointsEarned((s) => s + gained);
          sadhanaAudio.playGhanti();
          showToast(`${title} · +${gained} pts`);
        }

        return next;
      });
    },
    [showToast]
  );

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sadhanaAudio.setMuted(next);
    if (next) {
      pauseKathaAudio();
    }
  };

  const openModal = (target: GameState) => {
    if (target === 'WISDOM_COUNSEL' || target === 'DIALOGUE') {
      pauseKathaAudio();
    }
    setReturnState(gameState === 'TITLE_MENU' ? 'TITLE_MENU' : 'PLAYING');
    setGameState(target);
  };

  const handleOpenKatha = () => {
    sadhanaAudio.unlockAudio();
    openModal('KATHA_PLAYER');
    if (!kathaPlaying && !kathaLoading) {
      void playKathaTrack(activeKathaTrack);
    }
  };

  const closeModal = () => {
    setActiveSeeker(null);
    setGameState(returnState);
  };

  const completedDailyQuests = progress.dailyQuests.filter((q) => q.completed).length;

  const isIn3DWorld =
    gameState !== 'LANGUAGE_SELECT' && gameState !== 'TITLE_MENU';

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#1F1A17]">
      {gameState === 'LANGUAGE_SELECT' && (
        <LanguageGate
          selectedLanguage={selectedLang}
          onSelectLanguage={handleSelectLanguage}
          onContinue={() => setGameState('TITLE_MENU')}
        />
      )}

      {gameState === 'TITLE_MENU' && (
        <TitleScreen
          language={selectedLang}
          progress={progress}
          onStartGame={startNewSession}
          onOpenKatha={handleOpenKatha}
          onOpenCounsel={() => openModal('WISDOM_COUNSEL')}
          onOpenQuests={() => openModal('QUESTS')}
          onOpenJournal={() => openModal('JOURNAL')}
          onOpenLanguageSelect={() => setGameState('LANGUAGE_SELECT')}
        />
      )}

      {isIn3DWorld && (
        <div className="h-screen w-screen overflow-hidden bg-[#1D1916] relative select-none">
          {/* 100% Full-Bleed 3D Open-World Viewport */}
          <Vrindavan3DScene
            key={sessionId}
            isPlaying={gameState === 'PLAYING'}
            timePhase={timePhase}
            cameraMode={cameraMode}
            isRunning={isRunning}
            isSeatedOnAsan={isSeatedOnAsan}
            activeSeekerId={activeSeeker?.id ?? null}
            dpadInputRef={dpadInputRef}
            joystickRef={joystickRef}
            camNudgeRef={camNudgeRef}
            minimapRef={minimapRef}
            guidedSeekerIds={guidedSeekerIds}
            sevaCooldowns={sevaCooldowns}
            chantPulseTrigger={chantPulseTrigger}
            interactTrigger={interactTrigger}
            jumpTrigger={jumpTrigger}
            onInteractSeeker={handleInteractSeeker}
            onInteractSeva={handleInteractSeva}
            onSitAtAsan={handleSitAtAsan}
            onStandUp={handleStandUp}
            onInteractVisitingDevotee={handleInteractVisitingDevotee}
            onRadhaMandirPresenceChange={handleRadhaMandirPresenceChange}
            onCollectBead={handleCollectBead}
            onDissolveObstacle={handleDissolveObstacle}
            onObstacleTouch={handleObstacleTouch}
            onNearbyTargetChange={setNearbyTarget}
          />

          {/* Top-Left HUD: Back Arrow + Circular Minimap + Audio Button + Mala/Phase Readout */}
          <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 flex items-start gap-2.5">
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              aria-label={ui.mainMenu}
              className="w-9 h-9 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-start gap-2">
              <div className="relative">
                <CircularMinimap
                  minimapRef={minimapRef}
                  guidedSeekerIds={guidedSeekerIds}
                  language={selectedLang}
                />
                {/* Music / Sound Mute Icon tucked on bottom-left edge of minimap (like screenshot) */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                  className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-[#1F1A17]/85 hover:bg-[#1F1A17] text-white border border-white/35 flex items-center justify-center shadow-md cursor-pointer transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Music className="w-4 h-4" />}
                </button>
              </div>

              <div className="px-2.5 py-1 rounded-full bg-[#1F1A17]/80 border border-white/20 text-[#FAF6EF] text-[11px] font-mono-nums shadow flex items-center gap-2">
                <span className="text-amber-300 font-semibold">
                  Mala {naamJapCount % 108}/108
                </span>
                <span className="text-white/50">·</span>
                <span>{progress.spiritualPoints} pts</span>
                <span className="hidden sm:inline text-white/50">·</span>
                <span className="hidden sm:inline text-white/85">{activePhaseDisplay.label}</span>
              </div>
            </div>
          </div>

          {/* Top-Right HUD: Clean Open-World Utility Circles (Zero Weapons Button!) */}
          <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 flex items-center gap-2">
            {/* Daily Quests */}
            <button
              type="button"
              onClick={() => openModal('QUESTS')}
              title={ui.dailyQuests}
              aria-label={ui.dailyQuests}
              className="relative w-11 h-11 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <CheckSquare className="w-5 h-5" />
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-[#1F1A17] text-[9px] font-extrabold leading-none border border-[#1F1A17]">
                {completedDailyQuests}/{progress.dailyQuests.length}
              </span>
            </button>

            {/* Sit on Asan / Stand Up */}
            <button
              type="button"
              onClick={() => (isSeatedOnAsan ? handleStandUp() : handleSitAtAsan())}
              title={`${isSeatedOnAsan ? ui.standUp : ui.sitAsan} (F)`}
              aria-label={isSeatedOnAsan ? ui.standUp : ui.sitAsan}
              className={`w-11 h-11 rounded-full border flex items-center justify-center shadow-lg transition-colors cursor-pointer ${
                isSeatedOnAsan
                  ? 'bg-[#C25E00] border-amber-300 text-white'
                  : 'bg-[#1F1A17]/80 hover:bg-[#1F1A17] border-white/30 text-white'
              }`}
            >
              <Armchair className="w-5 h-5" />
            </button>

            {/* 3-Mode Camera Switch */}
            <button
              type="button"
              onClick={cycleCameraMode}
              title={`${
                cameraMode === 'FOLLOW'
                  ? ui.cameraFollow
                  : cameraMode === 'ASAN_DARBAR'
                    ? ui.cameraDarbar
                    : ui.cameraOrbit
              } (C)`}
              aria-label={ui.cameraFollow}
              className="w-11 h-11 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <Camera className="w-5 h-5" />
            </button>

            {/* Wisdom Journal */}
            <button
              type="button"
              onClick={() => openModal('JOURNAL')}
              title={ui.wisdomJournal}
              aria-label={ui.wisdomJournal}
              className="w-11 h-11 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <BookOpen className="w-5 h-5" />
            </button>

            {/* Language Selector */}
            <button
              type="button"
              onClick={() => {
                setReturnState('PLAYING');
                setGameState('LANGUAGE_SELECT');
              }}
              title={`${ui.changeLanguage}: ${langMeta.nativeName}`}
              aria-label={ui.changeLanguage}
              className="relative w-11 h-11 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <Globe className="w-5 h-5" />
              <span className="absolute -bottom-1 -right-1 px-1 py-0.5 rounded-full bg-white text-[#1F1A17] text-[8px] font-extrabold uppercase leading-none border border-[#1F1A17]">
                {selectedLang}
              </span>
            </button>

            {/* Listen to Katha (Voice Only) */}
            <button
              type="button"
              onClick={handleOpenKatha}
              title={ui.listenKatha}
              aria-label={ui.listenKatha}
              className={`w-11 h-11 rounded-full border flex items-center justify-center shadow-lg transition-colors cursor-pointer ${
                kathaPlaying
                  ? 'bg-[#C25E00] border-amber-300 text-white'
                  : 'bg-[#1F1A17]/80 hover:bg-[#1F1A17] border-white/30 text-white'
              }`}
            >
              <Headphones className="w-5 h-5" />
            </button>

            {/* Complete Day */}
            <button
              type="button"
              onClick={() => finishDay('COMPLETED')}
              title={ui.completeDay}
              aria-label={ui.completeDay}
              className="w-11 h-11 rounded-full bg-[#1F1A17]/80 hover:bg-[#C25E00] text-white border border-white/30 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>

          {inRadhaMandir && (
            <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#4C0519]/90 text-amber-200 border border-amber-300/60 text-xs font-semibold whitespace-nowrap max-w-[85vw] truncate shadow-xl flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>{ui.radhaMandirBanner}</span>
            </div>
          )}

          {gameState === 'PLAYING' && showKathaMiniBar && (
            <div
              className={`absolute ${
                inRadhaMandir ? 'top-14' : 'top-16 sm:top-4'
              } left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-full bg-[#1F1A17]/95 text-[#FAF6EF] border border-amber-300/50 shadow-xl flex items-center gap-2 max-w-[92vw] sm:max-w-lg`}
            >
              <button
                type="button"
                onClick={handleOpenKatha}
                className="flex items-center gap-1.5 min-w-0 text-left cursor-pointer hover:text-amber-300 transition-colors"
                title={ui.listenKatha}
              >
                <Headphones className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="text-xs font-semibold truncate max-w-[140px] sm:max-w-[200px]">
                  {kathaLoading
                    ? ui.preparingKatha
                    : activeKathaTrack.titles[selectedLang] || activeKathaTrack.titles.en}
                </span>
              </button>

              <button
                type="button"
                disabled={kathaLoading}
                onClick={toggleKathaPlayPause}
                aria-label={kathaPlaying ? ui.pauseVoice : ui.listenVoice}
                className="w-7 h-7 rounded-full bg-[#C25E00] hover:bg-[#A14D00] disabled:opacity-50 text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                {kathaPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                disabled={kathaLoading}
                onClick={handleChangeKatha}
                title={ui.changeKatha}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 text-amber-200 text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${kathaLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{ui.changeKatha}</span>
              </button>

              <button
                type="button"
                onClick={stopKathaAudio}
                aria-label="Close Katha bar"
                className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {toastMsg && (
            <div className="pointer-events-none absolute top-28 sm:top-16 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-lg bg-[#1F1A17]/95 text-[#FAF6EF] border border-amber-400/50 text-xs sm:text-sm font-medium whitespace-nowrap max-w-[90vw] truncate shadow-lg">
              {toastMsg}
            </div>
          )}

          {/* Bottom-Left HUD: 360 Analog Joystick + Phone (Ask Maharaj Ji) + Green/Yellow Meters */}
          <div className="absolute bottom-3.5 left-4 sm:bottom-5 sm:left-6 z-20 flex flex-col items-start gap-2.5">
            <div className="flex items-end gap-3">
              <AnalogJoystick joystickRef={joystickRef} />

              {/* Phone Icon -> Ask Maharaj Ji Any Question in Chosen Language */}
              <button
                type="button"
                onClick={() => openModal('WISDOM_COUNSEL')}
                title={ui.askMaharajJi}
                aria-label={ui.askMaharajJi}
                className="w-12 h-12 rounded-full bg-[#1F1A17]/85 hover:bg-[#C25E00] text-white border-2 border-amber-300/75 flex items-center justify-center shadow-xl transition-colors cursor-pointer mb-0.5"
              >
                <Smartphone className="w-5 h-5" />
              </button>
            </div>

            {/* Slim Green (Prana) & Yellow (Bhakti/Shanti) Bars tucked at bottom-left like screenshot */}
            <div className="flex items-center gap-2">
              <div
                className="w-24 sm:w-28 h-2.5 rounded-full bg-[#1F1A17]/75 border border-white/25 overflow-hidden"
                title={`Prana ${meters.prana}%`}
              >
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{ width: `${meters.prana}%` }}
                />
              </div>
              <div
                className="w-14 sm:w-16 h-2.5 rounded-full bg-[#1F1A17]/75 border border-white/25 overflow-hidden"
                title={`Bhakti ${meters.bhakti}% · Shanti ${meters.shanti}%`}
              >
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${Math.round((meters.bhakti + meters.shanti) / 2)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom-Right HUD: Contextual Prompt + Naam Jap (in Punch slot) + Jump + Run */}
          <div className="absolute bottom-3.5 right-4 sm:bottom-5 sm:right-6 z-20 flex flex-col items-end gap-3">
            {/* Contextual Seeker / Visiting Devotee / Seva / Asan Prompt */}
            {isSeatedOnAsan ? (
              <button
                type="button"
                onClick={handleInteractVisitingDevotee}
                className="px-4 py-2 rounded-full bg-[#1F1A17]/90 hover:bg-[#C25E00] text-white border border-amber-300/60 text-xs sm:text-sm font-semibold shadow-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                {ui.answerDevotee} (E)
              </button>
            ) : (
              nearbyTarget && (
                <button
                  type="button"
                  onClick={() => setInteractTrigger((n) => n + 1)}
                  className="px-4 py-2 rounded-full bg-[#1F1A17]/90 hover:bg-[#C25E00] text-white border border-amber-300/60 text-xs sm:text-sm font-semibold shadow-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  {nearbyTarget.kind === 'ASAN'
                    ? `${ui.sitAsan} (E)`
                    : nearbyTarget.kind === 'SEEKER'
                      ? `${ui.speakWith} ${
                          getLocalizedSeekerSync(nearbyTarget.seeker, selectedLang).name
                        } (E)`
                      : nearbyTarget.cooldown > 0
                        ? `${
                            SEVA_LABELS_BY_LANG[selectedLang][nearbyTarget.seva.id]?.title ||
                            nearbyTarget.seva.title
                          } (${nearbyTarget.cooldown}s)`
                        : `${
                            SEVA_LABELS_BY_LANG[selectedLang][nearbyTarget.seva.id]?.action ||
                            nearbyTarget.seva.actionLabel
                          } (E)`}
                </button>
              )
            )}

            {/* Continuous Auto Naam Jap Toggle Pill */}
            <button
              type="button"
              onClick={() => setAutoNaamJap((a) => !a)}
              aria-pressed={effectiveAutoJap}
              title={`${effectiveAutoJap ? ui.autoJapOn : ui.autoJap} (N)`}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold shadow-lg transition-colors whitespace-nowrap cursor-pointer ${
                effectiveAutoJap
                  ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-200 text-white'
                  : 'bg-[#1F1A17]/85 hover:bg-[#1F1A17] border-white/30 text-amber-200'
              }`}
            >
              <Repeat className={`w-3.5 h-3.5 ${effectiveAutoJap ? 'animate-spin' : ''}`} />
              <span>{effectiveAutoJap ? ui.autoJapOn : ui.autoJap}</span>
            </button>

            {/* 3 Screenshot-Layout Action Circles: Naam Jap (Punch slot) + Jump + Run */}
            <div className="relative w-40 h-32 sm:w-44 sm:h-36">
              {/* Naam Jap Button placed exactly in Screenshot's Punch/Fist position */}
              <button
                type="button"
                onClick={triggerNaamJap}
                title={`${ui.chantRadha}`}
                aria-label={ui.chantRadha}
                className="absolute left-0 top-1 w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-[#C25E00]/95 hover:bg-[#A14D00] active:scale-95 text-white border-2 border-amber-200 flex flex-col items-center justify-center shadow-2xl transition-transform cursor-pointer"
              >
                <Sparkles className="w-5 h-5 mb-0.5" aria-hidden="true" />
                <span className="text-[11px] font-bold leading-none">{ui.naamJapShort}</span>
              </button>

              {/* Jump Button (Screenshot's right-middle leaping figure) */}
              <button
                type="button"
                onClick={() => setJumpTrigger((n) => n + 1)}
                title={`${ui.jumpLabel} (J)`}
                aria-label={ui.jumpLabel}
                className="absolute right-1 top-0 w-14 h-14 rounded-full bg-[#1F1A17]/80 hover:bg-[#1F1A17] active:scale-95 text-white border-2 border-white/35 flex flex-col items-center justify-center shadow-xl transition-transform cursor-pointer"
              >
                <ArrowUp className="w-5 h-5" aria-hidden="true" />
                <span className="text-[9px] font-semibold leading-none mt-0.5">{ui.jumpLabel}</span>
              </button>

              {/* Run / Sprint Toggle Button (Screenshot's bottom-right runner) */}
              <button
                type="button"
                onClick={() => setIsRunning((r) => !r)}
                title={`${isRunning ? ui.runMode : ui.walkMode} (R)`}
                aria-label={isRunning ? ui.runMode : ui.walkMode}
                className={`absolute right-1 bottom-0 w-14 h-14 rounded-full active:scale-95 border-2 flex flex-col items-center justify-center shadow-xl transition-all cursor-pointer ${
                  isRunning
                    ? 'bg-amber-500 border-white text-[#1F1A17]'
                    : 'bg-[#1F1A17]/80 hover:bg-[#1F1A17] border-white/35 text-white'
                }`}
              >
                {isRunning ? (
                  <Zap className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Footprints className="w-5 h-5" aria-hidden="true" />
                )}
                <span className="text-[9px] font-semibold leading-none mt-0.5">
                  {isRunning ? ui.runMode : ui.walkMode}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {gameState === 'DIALOGUE' && activeSeeker && (
        <DialogueModal
          language={selectedLang}
          seeker={activeSeeker}
          alreadyGuided={guidedSeekerIds.includes(activeSeeker.id)}
          onSelectChoice={handleSelectDialogueChoice}
          onBeforeSpeak={pauseKathaAudio}
          onClose={closeModal}
        />
      )}

      {gameState === 'KATHA_PLAYER' && (
        <KathaPlayerModal
          language={selectedLang}
          activeTrack={activeKathaTrack}
          discourseText={kathaDiscourses[activeKathaKey] || null}
          loading={kathaLoading}
          isPlaying={kathaPlaying}
          errorMsg={kathaError}
          onSelectTrack={handleSelectKathaTrack}
          onChangeKatha={handleChangeKatha}
          onTogglePlayPause={toggleKathaPlayPause}
          onClose={closeModal}
        />
      )}

      {gameState === 'WISDOM_COUNSEL' && (
        <WisdomCounselModal
          language={selectedLang}
          savedCounsels={progress.personalCounsels}
          onSaveCounsel={handleSaveCounsel}
          onAddQuestFromCounsel={handleAddQuestFromCounsel}
          onClose={closeModal}
        />
      )}

      {gameState === 'QUESTS' && (
        <DailyQuestsModal
          quests={progress.dailyQuests}
          spiritualPoints={progress.spiritualPoints}
          onCompletePersonalQuest={handleCompletePersonalQuest}
          onOpenPersonalCounsel={() => setGameState('WISDOM_COUNSEL')}
          onClose={closeModal}
        />
      )}

      {gameState === 'JOURNAL' && (
        <WisdomJournal progress={progress} onClose={closeModal} />
      )}

      {gameState === 'DAY_SUMMARY' && summary && (
        <GameSummaryModal
          summary={summary}
          onPlayAgain={startNewSession}
          onReturnTitle={() => setGameState('TITLE_MENU')}
        />
      )}
    </div>
  );
}
