import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

type SupportedLang = 'en' | 'hi' | 'ne' | 'ja' | 'fr';

const LANG_META: Record<
  SupportedLang,
  { name: string; nativeRule: string; ttsLang: string; fallbackTtsLang?: string }
> = {
  en: {
    name: 'English',
    nativeRule: 'Respond EXCLUSIVELY in clear, warm English. Do not write in other languages.',
    ttsLang: 'en-US',
  },
  hi: {
    name: 'Hindi (हिन्दी)',
    nativeRule:
      'Respond EXCLUSIVELY in natural, pure Hindi written in Devanagari script (हिन्दी). Do NOT write English sentences.',
    ttsLang: 'hi-IN',
  },
  ne: {
    name: 'Nepali (नेपाली)',
    nativeRule:
      'Respond EXCLUSIVELY in natural, respectful Nepali written in Devanagari script (नेपाली). Do NOT write English or Hindi.',
    ttsLang: 'ne-NP',
    fallbackTtsLang: 'hi-IN',
  },
  ja: {
    name: 'Japanese (日本語)',
    nativeRule:
      'Respond EXCLUSIVELY in natural, polite Japanese (日本語). Do NOT write English.',
    ttsLang: 'ja-JP',
  },
  fr: {
    name: 'French (Français)',
    nativeRule:
      'Respond EXCLUSIVELY in natural, compassionate French (Français). Do NOT write English.',
    ttsLang: 'fr-FR',
  },
};

function parseLang(val: unknown): SupportedLang {
  if (val === 'hi' || val === 'ne' || val === 'ja' || val === 'fr' || val === 'en') {
    return val;
  }
  return 'en';
}

const COUNSEL_SCHEMA = {
  type: 'object',
  properties: {
    greeting: {
      type: 'string',
      description: 'A warm 1-sentence affectionate opening from Maharaj Ji in the requested language.',
    },
    guidance: {
      type: 'string',
      description:
        'Heartfelt, comforting, practical answer (2 concise paragraphs) written ONLY in the requested language to sound natural when spoken aloud.',
    },
    practicalStep: {
      type: 'string',
      description: 'One concrete real-life practice in the requested language.',
    },
    mantraReflection: {
      type: 'string',
      description: 'A short closing blessing or quote in the requested language.',
    },
    suggestedQuestTitle: {
      type: 'string',
      description: 'A short 4-8 word daily spiritual quest title in the requested language.',
    },
    suggestedQuestCategory: {
      type: 'string',
      description: 'Must be one of: CHANTING, SEVA, FORGIVENESS, DISCIPLINE.',
    },
  },
  required: [
    'greeting',
    'guidance',
    'practicalStep',
    'mantraReflection',
    'suggestedQuestTitle',
    'suggestedQuestCategory',
  ],
};

const SATSANG_LOCALIZE_SCHEMA = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    role: { type: 'string' },
    locationLabel: { type: 'string' },
    question: { type: 'string' },
    context: { type: 'string' },
    choices: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string' },
          maharajReply: { type: 'string' },
          teachingTitle: { type: 'string' },
          teachingQuote: { type: 'string' },
        },
        required: ['label', 'maharajReply', 'teachingTitle', 'teachingQuote'],
      },
    },
  },
  required: ['name', 'role', 'locationLabel', 'question', 'context', 'choices'],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/wisdom/counsel', async (req, res) => {
    const rawStruggle = typeof req.body?.struggle === 'string' ? req.body.struggle.trim() : '';
    const mood = typeof req.body?.focusArea === 'string' ? req.body.focusArea.trim() : '';
    const lang = parseLang(req.body?.language);
    const meta = LANG_META[lang];

    if (!rawStruggle || rawStruggle.length < 2) {
      return res.status(400).json({ error: 'Please write your question for Maharaj Ji.' });
    }

    if (rawStruggle.length > 1500) {
      return res.status(400).json({ error: 'Please keep your question under 1,500 characters.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error:
          'Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
    }

    const systemInstruction = `You are answering a seeker's question in the serene, loving, deeply grounded spiritual voice of Shri Hit Premanand Ji Maharaj of Radha Keli Kunj, Vrindavan.

STRICT LANGUAGE REQUIREMENT:
${meta.nativeRule}
Every single JSON string value (greeting, guidance, practicalStep, mantraReflection, suggestedQuestTitle) MUST be strictly in ${meta.name}.

Core teachings & natural speech style to embody:
- Speak with intimate, affectionate Vrindavan saintly warmth—like a loving elder speaking directly to a dear child's heart (use tender natural openers appropriate to the language, e.g. in Hindi: "अरे प्यारे...", "सुनो भाई...").
- Emphasize steady Radha Naam Jap, honest livelihood, purity of conduct, rising immediately without self-hatred after mistakes, and forgiving calmly without bitterness.
- Keep sentences natural, unhurried, and spoken-friendly (2 concise paragraphs) so they sound deeply authentic when read aloud.
- Never prescribe medical or psychiatric treatment; for severe distress, gently encourage seeking trusted human support alongside spiritual steadiness.`;

    try {
      const promptText = mood
        ? `Topic: ${mood}\nSeeker's question: "${rawStruggle}"`
        : `Seeker's question: "${rawStruggle}"`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: promptText,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: COUNSEL_SCHEMA,
        },
        store: false,
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        return res.status(502).json({ error: 'No response returned from the wisdom service.' });
      }

      const parsed = JSON.parse(rawJson);
      const validCategories = ['CHANTING', 'SEVA', 'FORGIVENESS', 'DISCIPLINE'];
      const category = validCategories.includes(parsed.suggestedQuestCategory)
        ? parsed.suggestedQuestCategory
        : 'DISCIPLINE';

      return res.json({
        greeting: String(parsed.greeting || ''),
        guidance: String(parsed.guidance || ''),
        practicalStep: String(parsed.practicalStep || ''),
        mantraReflection: String(parsed.mantraReflection || ''),
        suggestedQuestTitle: String(parsed.suggestedQuestTitle || ''),
        suggestedQuestCategory: category,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate counsel.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;

      return res.status(status).json({
        error:
          status === 403
            ? 'API key permission error. Please verify GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
              ? 'Service quota temporarily reached. Please wait a moment and try again.'
              : `Counsel service error: ${message}`,
      });
    }
  });

  app.post('/api/wisdom/localize-satsang', async (req, res) => {
    const lang = parseLang(req.body?.language);
    if (lang === 'en') {
      return res.json(req.body?.payload || {});
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: 'Gemini API key is not configured.' });
    }

    const meta = LANG_META[lang];
    const payload = req.body?.payload;
    if (!payload) {
      return res.status(400).json({ error: 'Missing dialogue payload.' });
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: `Translate this Vrindavan Satsang encounter faithfully and warmly into ${meta.name}. Keep the spiritual warmth of Premanand Ji Maharaj.\n\n${JSON.stringify(
          payload
        )}`,
        system_instruction: `${meta.nativeRule} Return ONLY valid JSON matching the schema with the exact same number of choices.`,
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: SATSANG_LOCALIZE_SCHEMA,
        },
        store: false,
      });

      const raw = interaction.output_text?.trim();
      if (!raw) return res.status(502).json({ error: 'Empty translation output.' });
      return res.json(JSON.parse(raw));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Translation failed.';
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/wisdom/katha', async (req, res) => {
    const rawTitle = req.body?.topicTitle ?? req.body?.theme;
    const rawFocus = req.body?.topicFocus ?? req.body?.focusPrompt;
    const topicTitle = typeof rawTitle === 'string' ? rawTitle.trim() : '';
    const topicFocus = typeof rawFocus === 'string' ? rawFocus.trim() : '';
    const lang = parseLang(req.body?.language);
    const meta = LANG_META[lang];

    if (!topicTitle) {
      return res.status(400).json({ error: 'Missing Katha topic.' });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Gemini API key is not configured. Please check Settings > Secrets.',
      });
    }

    const fallbackKathaByLang: Record<SupportedLang, string> = {
      hi: `श्री राधा वल्लभ श्री हरिवंश! प्यारे साधक, ${topicTitle} का सार यही है कि मन की चंचलता से घबराए बिना निरंतर राधा नाम का आश्रय लिया जाए। अपने कर्तव्य ईमानदारी से निभाते हुए हृदय को क्षमा, सेवा और विनम्रता से सँवारें—क्योंकि जब नाम हृदय में बसता है, तो जीवन का हर क्षण वृन्दावन बन जाता है।`,
      en: `Radha Vallabh Shri Harivansh! Dear child, the essence of ${topicTitle} is simple and radiant: never surrender your inner peace to fear or resentment. Fulfill your daily duty sincerely, guard your speech with kindness, and keep Radha Naam flowing softly in every breath.`,
      ne: `श्री राधा वल्लभ श्री हरिवंश! प्यारा साधक, ${topicTitle} को मूल सन्देश यही हो कि चिन्ता र क्रोध छोडी निरन्तर राधा नाम जपको शरण लिनुहोस्। आफ्नो कर्तव्य इमानदारीका साथ निभाउँदै हृदयमा क्षमा र सेवाको भाव राख्नुहोस्।`,
      ja: `ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！愛する魂よ、「${topicTitle}」の本質は、不安や怒りに心を渡さず、誠実な日々の務めの中で絶えずラーダーの御名を唱え続けることにあります。`,
      fr: `Radha Vallabh Shri Harivansh ! Cher enfant, l’essence de « ${topicTitle} » est de demeurer paisible, de servir avec droiture et de garder le chant sacré de Radha Naam vivant à chaque respiration.`,
    };

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: `Deliver a heartfelt, soulful Ekantik Vartalap / Vrindavan Satsang Katha discourse on: "${topicTitle}".
Focus theme: ${topicFocus || topicTitle}`,
        system_instruction: `You are delivering a live Vrindavan Satsang Katha (spoken spiritual discourse, like Shri Hit Premanand Ji Maharaj's famous Ekantik Vartalap talks) in ${meta.name}.

STRICT RULES:
1. ${meta.nativeRule}
2. Write ONLY the spoken discourse script (2 warm, deeply moving paragraphs, around 100-140 words total) with no bullet points, markdown, or stage directions.
3. Open warmly with Shri Radha Vallabh Shri Harivansh (written naturally in ${meta.name}) and address listeners lovingly.
4. Emphasize Radha Naam Jap, inner transformation, forgiveness, and Vrindavan devotion.`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const discourse = interaction.output_text?.trim() || fallbackKathaByLang[lang];
      return res.json({ discourse });
    } catch {
      return res.json({ discourse: fallbackKathaByLang[lang] });
    }
  });

  const ttsAudioCache = new Map<string, { audioBase64: string; mimeType: string }>();
  let ttsCooldownUntil = 0;

  const pcm24kToWavBase64 = (chunks: Buffer[]): string => {
    const pcm = Buffer.concat(chunks);
    const header = Buffer.alloc(44);
    const sampleRate = 24000;
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
    const blockAlign = (numChannels * bitsPerSample) / 8;

    header.write('RIFF', 0);
    header.writeUInt32LE(36 + pcm.length, 4);
    header.write('WAVE', 8);
    header.write('fmt ', 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(numChannels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);
    header.write('data', 36);
    header.writeUInt32LE(pcm.length, 40);

    return Buffer.concat([header, pcm]).toString('base64');
  };

  let liveTtsQueue: Promise<unknown> = Promise.resolve();

  const liveTtsSpeak = (
    textToRead: string,
    lang: SupportedLang,
    speakerRole: 'maharaj' | 'devotee_female' | 'devotee_male',
    timeoutMs = 18000
  ): Promise<{ audioBase64: string; mimeType: string }> => {
    const run = async () => {
      const meta = LANG_META[lang];
      const useIndicVoice = lang === 'hi' || lang === 'ne';
      const voiceName =
        speakerRole === 'devotee_female'
          ? useIndicVoice
            ? 'hi-in-assistant-5'
            : 'aoede'
          : speakerRole === 'devotee_male'
            ? useIndicVoice
              ? 'hi-in-concierge-10'
              : 'Puck'
            : useIndicVoice
              ? 'hi-in-assistant-11'
              : 'achird';

      const roleHint =
        speakerRole === 'devotee_female'
          ? 'a sincere Indian female devotee asking a question'
          : speakerRole === 'devotee_male'
            ? 'a sincere Indian male devotee asking a question'
            : 'Shri Premanand Ji Maharaj (a warm, affectionate, joyful North Indian Vrindavan saint)';

      const chunks: Buffer[] = [];
      await new Promise<void>((resolve, reject) => {
        let settled = false;
        let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
        const finish = (err?: unknown) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          try {
            session?.close();
          } catch {
            // ignore
          }
          if (err) reject(err);
          else resolve();
        };
        const timer = setTimeout(() => finish(new Error(`live-tts timed out after ${timeoutMs}ms`)), timeoutMs);

        liveAi.live
          .connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName } },
              },
              systemInstruction: `You are a text-to-speech voice acting as ${roleHint}. Read ONLY the user's exact text aloud verbatim in ${meta.name} at a natural, crisp, normal everyday human conversational speed (1.0x normal human pace—never slow, never sleepy, no long pauses). Output ONLY the exact spoken words verbatim with zero added commentary or greetings.`,
            },
            callbacks: {
              onmessage: (message: LiveServerMessage) => {
                for (const part of message.serverContent?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data) {
                    chunks.push(Buffer.from(part.inlineData.data, 'base64'));
                  }
                }
                if (message.serverContent?.turnComplete) {
                  finish();
                }
              },
              onerror: (e: unknown) => finish(e),
            },
          })
          .then((s) => {
            session = s;
            if (!settled) {
              s.sendClientContent({
                turns: [{ role: 'user', parts: [{ text: textToRead }] }],
                turnComplete: true,
              });
            }
          })
          .catch(finish);
      });

      const totalLen = chunks.reduce((acc, b) => acc + b.length, 0);
      if (totalLen < 64) {
        throw new Error('live-tts returned empty audio.');
      }
      return {
        audioBase64: pcm24kToWavBase64(chunks),
        mimeType: 'audio/wav',
      };
    };

    const next = liveTtsQueue.then(run, run);
    liveTtsQueue = next.catch(() => {});
    return next;
  };

  const withTimeout = <T,>(promise: Promise<T>, ms: number, label: string): Promise<T> =>
    Promise.race([
      promise,
      new Promise<T>((_resolve, reject) =>
        setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
      ),
    ]);

  app.post('/api/wisdom/speak', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const lang = parseLang(req.body?.language);
    const speakerRole =
      req.body?.speakerRole === 'devotee_female' || req.body?.speakerRole === 'devotee_male'
        ? req.body.speakerRole
        : 'maharaj';
    const meta = LANG_META[lang];

    if (!rawText || rawText.length < 2) {
      return res.status(400).json({ error: 'No speech text provided.' });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Gemini API key is not configured. Please check Settings > Secrets.',
      });
    }

    const speechText = rawText.slice(0, 2400);
    const cacheKey = `${speakerRole}:${lang}:${speechText}`;
    const cachedTts = ttsAudioCache.get(cacheKey);
    if (cachedTts) {
      return res.json(cachedTts);
    }

    try {
      const livePayload = await liveTtsSpeak(speechText, lang, speakerRole, 18000);
      if (ttsAudioCache.size > 60) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey) ttsAudioCache.delete(firstKey);
      }
      ttsAudioCache.set(cacheKey, livePayload);
      return res.json(livePayload);
    } catch {
      // Fall through to standard TTS models if available
    }

    if (Date.now() < ttsCooldownUntil) {
      return res.status(429).json({
        error: 'Voice quota temporarily reached. Using instant local voice.',
      });
    }

    const voiceProfile =
      speakerRole === 'devotee_female'
        ? {
            speakerName: 'Devotee',
            voice: 'Kore',
            style:
              'Humble, sincere young-to-middle-aged Indian female devotee standing in a Vrindavan satsang hall, speaking clearly at a natural normal human conversational speed.',
            liteStyle: 'Natural normal-speed Indian female devotee voice',
          }
        : speakerRole === 'devotee_male'
          ? {
              speakerName: 'Devotee',
              voice: 'Puck',
              style:
                'Humble, sincere Indian male devotee standing in a Vrindavan satsang hall, speaking clearly at a natural normal human conversational speed.',
              liteStyle: 'Natural normal-speed Indian male devotee voice',
            }
          : {
              speakerName: 'Maharaj Ji',
              voice: 'Charon',
              style:
                'Warm 60-year-old North Indian Braj/Kanpur Vaishnava saint (Shri Premanand Ji Maharaj vocal timbre): warm medium-pitch male voice with gentle natural vocal texture, natural everyday human conversational speaking speed (1.0x normal pace, never slow or dragged out), and serene spiritual joy.',
              liteStyle:
                'Warm North Indian Vrindavan saint speaking clearly at a natural normal human conversational speed',
            };

    const runDesignTts = async () => {
      return audioAi.interactions.create({
        model: 'gemini-3.8-flash-tts',
        input: [
          {
            type: 'text',
            text: `${voiceProfile.speakerName}: ${speechText}`,
            annotations: [
              {
                type: 'speech_metadata',
                speaker: voiceProfile.speakerName,
                style: voiceProfile.style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: {
            speakers: [
              {
                speaker: voiceProfile.speakerName,
                voice: voiceProfile.voice,
              },
            ],
          },
        },
        store: false,
      });
    };

    const runLiteTts = async (bcp47: string) => {
      return audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: speechText,
            annotations: [
              {
                type: 'speech_metadata',
                style: voiceProfile.liteStyle,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: bcp47,
              voice: voiceProfile.voice,
            },
          ],
        },
        store: false,
      });
    };

    try {
      let interaction;
      try {
        interaction = await withTimeout(runDesignTts(), 6500, 'design-tts');
      } catch (firstErr: unknown) {
        const firstMsg = firstErr instanceof Error ? firstErr.message : '';
        if (firstMsg.includes('429') || firstMsg.includes('RESOURCE_EXHAUSTED') || firstMsg.includes('Rate limit')) {
          throw firstErr;
        }
        try {
          interaction = await withTimeout(runLiteTts(meta.ttsLang), 5000, 'lite-tts');
        } catch (secondErr: unknown) {
          const msg = secondErr instanceof Error ? secondErr.message : '';
          if (meta.fallbackTtsLang && (msg.includes('400') || msg.includes('INVALID_ARGUMENT'))) {
            interaction = await withTimeout(runLiteTts(meta.fallbackTtsLang), 5000, 'lite-tts-fallback');
          } else {
            throw secondErr;
          }
        }
      }

      const audio = interaction.output_audio;
      if (!audio?.data) {
        return res.status(502).json({ error: 'No audio was generated for this response.' });
      }

      ttsCooldownUntil = 0;
      const payload = {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      };
      if (ttsAudioCache.size > 60) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey) ttsAudioCache.delete(firstKey);
      }
      ttsAudioCache.set(cacheKey, payload);

      return res.json(payload);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate voice audio.';
      const isQuotaOrTimeout =
        message.includes('429') ||
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('Rate limit') ||
        message.includes('timed out');
      if (isQuotaOrTimeout) {
        ttsCooldownUntil = Date.now() + 45000;
      }
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : isQuotaOrTimeout
            ? 429
            : 500;

      return res.status(status).json({
        error:
          status === 403
            ? 'API key permission error while generating voice audio.'
            : status === 429
              ? 'Voice quota temporarily reached. Please try again shortly.'
              : `Voice generation error: ${message}`,
      });
    }
  });

  // Cached sacred "राधा" Naam Jap audio in Premanand Ji Maharaj's voice
  let cachedRadhaVoice: { audioBase64: string; mimeType: string } | null = null;
  let pendingRadhaVoicePromise: Promise<{ audioBase64: string; mimeType: string }> | null = null;

  app.get('/api/wisdom/naam-jap-voice', async (_req, res) => {
    if (cachedRadhaVoice) {
      return res.json(cachedRadhaVoice);
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'Gemini API key is not configured.',
      });
    }

    if (!pendingRadhaVoicePromise) {
      pendingRadhaVoicePromise = (async () => {
        try {
          const liveRadha = await liveTtsSpeak('राधा!', 'hi', 'maharaj', 10000);
          cachedRadhaVoice = liveRadha;
          return liveRadha;
        } catch {
          // fallback to standard TTS models below
        }

        const chantPrompt = 'राधा!';
        let interaction;
        try {
          interaction = await withTimeout(
            audioAi.interactions.create({
              model: 'gemini-3.8-flash-tts',
              input: [
                {
                  type: 'text',
                  text: `Maharaj Ji: ${chantPrompt}`,
                  annotations: [
                    {
                      type: 'speech_metadata',
                      speaker: 'Maharaj Ji',
                      style:
                        'Authentic Vrindavan saint (Shri Premanand Ji Maharaj kirtan voice): warm medium-pitch male voice with gentle vocal texture chanting Radha crisply at a lively natural kirtan pace.',
                    },
                  ],
                },
              ],
              response_format: { type: 'audio' },
              generation_config: {
                speech_config: {
                  speakers: [
                    {
                      speaker: 'Maharaj Ji',
                      voice: 'Charon',
                    },
                  ],
                },
              },
              store: false,
            }),
            6500,
            'radha-design-tts'
          );
        } catch {
          interaction = await withTimeout(
            audioAi.interactions.create({
              model: 'gemini-3.8-flash-lite-tts',
              input: [
                {
                  type: 'text',
                  text: chantPrompt,
                  annotations: [
                    {
                      type: 'speech_metadata',
                      style:
                        'Warm Indian Vrindavan saint chanting Radha clearly at a lively normal pace',
                    },
                  ],
                },
              ],
              response_format: { type: 'audio' },
              generation_config: {
                speech_config: [{ language: 'hi-IN', voice: 'Charon' }],
              },
              store: false,
            }),
            5000,
            'radha-lite-tts'
          );
        }

        const audio = interaction.output_audio;
        if (!audio?.data) {
          throw new Error('Empty Naam Jap audio output.');
        }
        const result = {
          audioBase64: audio.data,
          mimeType: audio.mime_type || 'audio/wav',
        };
        cachedRadhaVoice = result;
        return result;
      })().finally(() => {
        pendingRadhaVoicePromise = null;
      });
    }

    try {
      const data = await pendingRadhaVoicePromise;
      return res.json(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to generate Radha chant audio.';
      return res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vrindavan Sadhana 3D server listening on port ${PORT}`);
  });
}

startServer();
