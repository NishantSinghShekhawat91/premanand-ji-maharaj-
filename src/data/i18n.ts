import { LanguageCode, TimePhase } from '../types/game';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  bcp47: string;
  greetingLine: string;
  subtitle: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    bcp47: 'hi-IN',
    greetingLine: 'श्री राधा वल्लभ श्री हरिवंश',
    subtitle: 'महाराज जी आपसे केवल हिन्दी में संवाद करेंगे',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    bcp47: 'en-US',
    greetingLine: 'Radha Vallabh Shri Harivansh',
    subtitle: 'Maharaj Ji will speak with you exclusively in English',
  },
  {
    code: 'ne',
    nativeName: 'नेपाली',
    englishName: 'Nepali',
    bcp47: 'ne-NP',
    greetingLine: 'श्री राधा वल्लभ श्री हरिवंश',
    subtitle: 'महाराजजीले तपाईंसँग नेपाली भाषामा मात्र बोल्नुहुनेछ',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    bcp47: 'ja-JP',
    greetingLine: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ',
    subtitle: 'マハラジ・ジは日本語のみで語りかけます',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    bcp47: 'fr-FR',
    greetingLine: 'Radha Vallabh Shri Harivansh',
    subtitle: 'Maharaj Ji vous parlera uniquement en français',
  },
];

export interface UIStrings {
  brandTitle: string;
  selectLanguageTitle: string;
  selectLanguageDesc: string;
  continueBtn: string;
  beginParikrama: string;
  askMaharajJi: string;
  dailyQuests: string;
  wisdomJournal: string;
  howToPlay: string;
  changeLanguage: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroBody: string;
  heroQuote: string;
  statNaamJap: string;
  statPoints: string;
  statQuests: string;
  statTeachings: string;
  chantRadha: string;
  completeDay: string;
  controlsHint: string;
  hideControls: string;
  showControls: string;
  cameraFollow: string;
  cameraDarbar: string;
  cameraOrbit: string;
  walkMode: string;
  runMode: string;
  sitAsan: string;
  standUp: string;
  answerDevotee: string;
  jumpLabel: string;
  naamJapShort: string;
  autoJap: string;
  autoJapOn: string;
  askModalTitle: string;
  askModalSub: string;
  askPlaceholder: string;
  askButton: string;
  listeningReflecting: string;
  autoVoiceOn: string;
  autoVoiceOff: string;
  listenVoice: string;
  pauseVoice: string;
  preparingVoice: string;
  addToQuests: string;
  addedToQuests: string;
  todayStep: string;
  speakWith: string;
  continueParikrama: string;
  markPracticed: string;
  completedLabel: string;
  playAgain: string;
  mainMenu: string;
  radhaKeliKunjHome: string;
  radhaMandirBanner: string;
  radhaMandirToast: string;
  listenKatha: string;
  changeKatha: string;
  kathaModalTitle: string;
  kathaVoiceOnlyHint: string;
  preparingKatha: string;
  sacredGreeting: string;
  devoteeStandingLabel: string;
  listenQuestion: string;
  phaseLabels: Record<TimePhase, { label: string; time: string }>;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: {
    brandTitle: 'Vrindavan Sadhana 3D',
    selectLanguageTitle: 'Choose Your Language for Ekantik Vartalap',
    selectLanguageDesc:
      'Shri Premanand Ji Maharaj will speak and answer all your questions exclusively in the language you select.',
    continueBtn: 'Enter Radha Keli Kunj',
    beginParikrama: 'Enter 3D Vrindavan',
    askMaharajJi: 'Ask Maharaj Ji',
    dailyQuests: 'Daily Quests',
    wisdomJournal: 'Wisdom Journal',
    howToPlay: 'Guide',
    changeLanguage: 'Language',
    heroEyebrow: '3D Vrindavan · Radha Keli Kunj Home · Ekantik Vartalap',
    heroHeadline: 'Walk the Living 3D Sanctuary of Devotion, Seva, and Stillness',
    heroBody:
      'Step inside a 3D Vrindavan where Radha Keli Kunj stands as the serene home of Premanand Ji Maharaj. Walk past real seekers, sandstone arches, the Yamuna Ghat, and the Ashram Gaushala, chant Radha Naam Jap, and ask Maharaj Ji any question in your chosen voice.',
    heroQuote: '“Naam Jap and humble Seva transform every breath into Vrindavan.”',
    statNaamJap: 'Lifetime Naam Jap',
    statPoints: 'Spiritual Points',
    statQuests: 'Today’s Quests',
    statTeachings: 'Satsang Teachings',
    chantRadha: 'Chant Radha (Space)',
    completeDay: 'Complete Day',
    controlsHint: 'WASD / Arrows / Click ground to walk · Drag right-mouse to look · Space: Chant Radha · E: Interact',
    hideControls: 'Hide Dock (H)',
    showControls: 'Show Dock (H)',
    cameraFollow: 'Walk Cam',
    cameraDarbar: 'Asan Darbar Cam',
    cameraOrbit: 'Keli Kunj Cam',
    walkMode: 'Walk',
    runMode: 'Run',
    sitAsan: 'Sit on Asan',
    standUp: 'Stand Up',
    answerDevotee: 'Answer Devotee',
    jumpLabel: 'Jump',
    naamJapShort: 'Radha',
    autoJap: 'Auto Jap',
    autoJapOn: 'Auto Jap ON',
    askModalTitle: 'Ask Premanand Ji Maharaj Any Question',
    askModalSub: 'Ekantik Vartalap · AI Counsel & Maharaj Ji Voice (English only)',
    askPlaceholder: 'Ask anything about life, family, devotion, anger, anxiety, or purpose...',
    askButton: 'Ask & Listen to Maharaj Ji',
    listeningReflecting: 'Listening & reflecting...',
    autoVoiceOn: 'Voice On',
    autoVoiceOff: 'Voice Off',
    listenVoice: 'Listen in Voice',
    pauseVoice: 'Pause Voice',
    preparingVoice: 'Preparing Voice...',
    addToQuests: 'Add to Daily Quests',
    addedToQuests: 'Added to Daily Quests',
    todayStep: 'Today’s Practical Step',
    speakWith: 'Speak with',
    continueParikrama: 'Continue Parikrama',
    markPracticed: 'Mark Practiced',
    completedLabel: 'Completed',
    playAgain: 'Play Again',
    mainMenu: 'Main Menu',
    radhaKeliKunjHome: 'Radha Keli Kunj · Home of Premanand Ji Maharaj',
    radhaMandirBanner: 'Shri Radha Rani Mandir · Pure Naam Jap Mode',
    radhaMandirToast: 'Entered Shri Radha Rani Mandir · Chanting Radha Naam',
    listenKatha: 'Listen to Katha',
    changeKatha: 'Change Katha',
    kathaModalTitle: 'Ekantik Katha · Maharaj Ji Voice Only',
    kathaVoiceOnlyHint: 'Listen to Premanand Ji Maharaj’s Vrindavan Katha discourses in audio-only voice mode. Switch topics anytime.',
    preparingKatha: 'Preparing Katha voice...',
    sacredGreeting: 'Radha Vallabh Shri Harivansh!',
    devoteeStandingLabel: 'Standing Devotee Asking Question',
    listenQuestion: 'Hear Question',
    phaseLabels: {
      BRAHMAMUHURTA: { label: 'Brahmamuhurta Parikrama', time: '3:30 AM' },
      PRATAH_SEVA: { label: 'Pratah Yamuna & Gaushala Seva', time: '6:00 AM' },
      SATSANG_SABHA: { label: 'Radha Keli Kunj Satsang', time: '9:00 AM' },
      SANDHYA_AARTI: { label: 'Sandhya Equanimity & Aarti', time: '6:15 PM' },
    },
  },
  hi: {
    brandTitle: 'वृन्दावन साधना 3D',
    selectLanguageTitle: 'अपनी भाषा चुनें · एकांतिक वार्तालाप',
    selectLanguageDesc:
      'श्री प्रेमानंद जी महाराज आपसे केवल आपके द्वारा चुनी गई भाषा में ही संवाद करेंगे और उत्तर बोलेंगे।',
    continueBtn: 'राधा केलि कुंज में प्रवेश करें',
    beginParikrama: '3D वृन्दावन में प्रवेश करें',
    askMaharajJi: 'महाराज जी से पूछें',
    dailyQuests: 'दैनिक साधना नियम',
    wisdomJournal: 'सत्संग डायरी',
    howToPlay: 'मार्गदर्शन',
    changeLanguage: 'भाषा',
    heroEyebrow: '3D वृन्दावन · श्री राधा केलि कुंज निवास · एकांतिक वार्तालाप',
    heroHeadline: 'भक्ति, सेवा और आंतरिक शांति के जीवंत 3D वृन्दावन का अनुभव करें',
    heroBody:
      'श्री प्रेमानंद जी महाराज के पावन निवास राधा केलि कुंज, यमुना घाट और गौशाला के 3D संसार में चलें। राधा नाम जप करें, गौ सेवा व दीपदान करें, साधकों की वास्तविक समस्याओं का समाधान दें और महाराज जी से अपनी भाषा में कोई भी प्रश्न पूछकर उनकी वाणी सुनें।',
    heroQuote: '“नाम जप और निष्काम सेवा से हर श्वास वृन्दावन बन जाती है।”',
    statNaamJap: 'कुल नाम जप',
    statPoints: 'साधना अंक',
    statQuests: 'आज के नियम',
    statTeachings: 'सत्संग वचन',
    chantRadha: 'राधा जपें (Space)',
    completeDay: 'दिन पूर्ण करें',
    controlsHint: 'WASD / तीर कुंजी या भूमि पर क्लिक से चलें · Space: राधा नाम जप · E: संवाद / सेवा',
    hideControls: 'पट्टी छिपाएं (H)',
    showControls: 'पट्टी दिखाएं (H)',
    cameraFollow: 'चलने का कैमरा',
    cameraDarbar: 'आसन दरबार कैमरा',
    cameraOrbit: 'केलि कुंज दृश्य',
    walkMode: 'चलें',
    runMode: 'दौड़ें',
    sitAsan: 'आसन पर बैठें',
    standUp: 'उठें',
    answerDevotee: 'भक्त का प्रश्न सुनें',
    jumpLabel: 'कूदें',
    naamJapShort: 'राधा',
    autoJap: 'स्वतः जप',
    autoJapOn: 'अखंड जप चालू',
    askModalTitle: 'प्रेमानंद जी महाराज से कोई भी प्रश्न पूछें',
    askModalSub: 'एकांतिक वार्तालाप · AI उत्तर एवं महाराज जी की वाणी (केवल हिन्दी)',
    askPlaceholder: 'जीवन, परिवार, क्रोध, चिंता, भक्ति या मन की शांति से जुड़ा कोई भी प्रश्न लिखें...',
    askButton: 'पूछें और वाणी सुनें',
    listeningReflecting: 'महाराज जी विचार कर रहे हैं...',
    autoVoiceOn: 'आवाज़ चालू',
    autoVoiceOff: 'आवाज़ बंद',
    listenVoice: 'वाणी सुनें',
    pauseVoice: 'रोकें',
    preparingVoice: 'वाणी तैयार हो रही है...',
    addToQuests: 'दैनिक नियम में जोड़ें',
    addedToQuests: 'दैनिक नियम में जुड़ गया',
    todayStep: 'आज का व्यावहारिक अभ्यास',
    speakWith: 'बात करें:',
    continueParikrama: 'परिक्रमा जारी रखें',
    markPracticed: 'अभ्यास पूर्ण चिह्नित करें',
    completedLabel: 'पूर्ण',
    playAgain: 'पुनः प्रारंभ करें',
    mainMenu: 'मुख्य पृष्ठ',
    radhaKeliKunjHome: 'राधा केलि कुंज · श्री प्रेमानंद जी महाराज का निवास',
    radhaMandirBanner: 'श्री राधा रानी मंदिर · महाराज जी अखंड नाम जप में लीन हैं',
    radhaMandirToast: 'श्री राधा रानी मंदिर में प्रवेश · केवल राधा नाम जप',
    listenKatha: 'कथा सुनें',
    changeKatha: 'कथा बदलें',
    kathaModalTitle: 'एकांतिक कथा · केवल महाराज जी की वाणी',
    kathaVoiceOnlyHint: 'यहाँ आप श्री प्रेमानंद जी महाराज की कथा केवल उनकी पावन वाणी (ऑडियो) में सुन सकते हैं और कभी भी कथा बदल सकते हैं।',
    preparingKatha: 'कथा वाणी तैयार हो रही है...',
    sacredGreeting: 'राधा वल्लभ श्री हरिवंश!',
    devoteeStandingLabel: 'भक्त खड़े होकर प्रश्न पूछ रहे हैं',
    listenQuestion: 'प्रश्न सुनें',
    phaseLabels: {
      BRAHMAMUHURTA: { label: 'ब्रह्ममुहूर्त परिक्रमा', time: '3:30 AM' },
      PRATAH_SEVA: { label: 'प्रातः यमुना व गौ सेवा', time: '6:00 AM' },
      SATSANG_SABHA: { label: 'राधा केलि कुंज सत्संग', time: '9:00 AM' },
      SANDHYA_AARTI: { label: 'संध्या आरती व समता', time: '6:15 PM' },
    },
  },
  ne: {
    brandTitle: 'वृन्दावन साधना 3D',
    selectLanguageTitle: 'आफ्नो भाषा छान्नुहोस् · एकान्तिक वार्तालाप',
    selectLanguageDesc:
      'श्री प्रेमानन्द जी महाराजले तपाईंसँग केवल तपाईंले छान्नुभएको भाषामा मात्र बोल्नुहुनेछ र उत्तर दिनुहुनेछ।',
    continueBtn: 'राधा केलि कुञ्जमा प्रवेश गर्नुहोस्',
    beginParikrama: '3D वृन्दावन सुरु गर्नुहोस्',
    askMaharajJi: 'महाराजजीलाई सोध्नुहोस्',
    dailyQuests: 'दैनिक साधना कार्य',
    wisdomJournal: 'सत्संग पुस्तिका',
    howToPlay: 'निर्देशिका',
    changeLanguage: 'भाषा',
    heroEyebrow: '3D वृन्दावन · श्री राधा केलि कुञ्ज निवास · एकान्तिक वार्तालाप',
    heroHeadline: 'भक्ति, सेवा र आन्तरिक शान्तिको जीवन्त 3D वृन्दावन यात्रा',
    heroBody:
      'श्री प्रेमानन्द जी महाराजको पावन निवास राधा केलि कुञ्ज, यमुना घाट र गौशालाको 3D संसारमा हिँड्नुहोस्। राधा नाम जप गर्नुहोस्, गौ सेवा र दीपदान गर्नुहोस्, अनि महाराजजीलाई कुनै पनि प्रश्न सोधेर नेपाली वाणीमा उत्तर सुन्नुहोस्।',
    heroQuote: '“नाम जप र निस्वार्थ सेवाले साधारण जीवनलाई पनि वृन्दावन बनाउँछ।”',
    statNaamJap: 'कुल नाम जप',
    statPoints: 'आध्यात्मिक अंक',
    statQuests: 'आजका कार्य',
    statTeachings: 'सत्संग वचन',
    chantRadha: 'राधा जप्नुहोस् (Space)',
    completeDay: 'दिन पूरा गर्नुहोस्',
    controlsHint: 'WASD / तीर वा जमिनमा क्लिक गरी हिँड्नुहोस् · Space: राधा जप · E: संवाद / सेवा',
    hideControls: 'पट्टी लुकाउनुहोस् (H)',
    showControls: 'पट्टी देखाउनुहोस् (H)',
    cameraFollow: 'हिँड्ने क्यामेरा',
    cameraDarbar: 'आसन दरबार दृश्य',
    cameraOrbit: 'केलि कुञ्ज दर्शन',
    walkMode: 'हिँड्नुहोस्',
    runMode: 'दौडनुहोस्',
    sitAsan: 'आसनमा बस्नुहोस्',
    standUp: 'उठ्नुहोस्',
    answerDevotee: 'भक्तको प्रश्न सुन्नुहोस्',
    jumpLabel: 'उफ्रनुहोस्',
    naamJapShort: 'राधा',
    autoJap: 'निरन्तर जप',
    autoJapOn: 'निरन्तर जप चालु',
    askModalTitle: 'प्रेमानन्द जी महाराजलाई कुनै पनि प्रश्न सोध्नुहोस्',
    askModalSub: 'एकान्तिक वार्तालाप · AI उत्तर र महाराजजीको वाणी (केवल नेपाली)',
    askPlaceholder: 'जीवन, परिवार, क्रोध, चिन्ता वा भक्ति सम्बन्धी कुनै पनि प्रश्न लेख्नुहोस्...',
    askButton: 'सोध्नुहोस् र वाणी सुन्नुहोस्',
    listeningReflecting: 'महाराजजीले विचार गर्दै हुनुहुन्छ...',
    autoVoiceOn: 'आवाज चालु',
    autoVoiceOff: 'आवाज बन्द',
    listenVoice: 'वाणी सुन्नुहोस्',
    pauseVoice: 'रोक्नुहोस्',
    preparingVoice: 'आवाज तयार हुँदैछ...',
    addToQuests: 'दैनिक कार्यमा थप्नुहोस्',
    addedToQuests: 'दैनिक कार्यमा थपियो',
    todayStep: 'आजको व्यावहारिक अभ्यास',
    speakWith: 'कुरा गर्नुहोस्:',
    continueParikrama: 'परिक्रमा जारी राख्नुहोस्',
    markPracticed: 'अभ्यास पूरा भयो',
    completedLabel: 'पूरा भयो',
    playAgain: 'फेरि सुरु गर्नुहोस्',
    mainMenu: 'मुख्य मेनु',
    radhaKeliKunjHome: 'राधा केलि कुञ्ज · श्री प्रेमानन्द जी महाराजको घर',
    radhaMandirBanner: 'श्री राधा रानी मन्दिर · अखण्ड नाम जप चालु छ',
    radhaMandirToast: 'श्री राधा रानी मन्दिर प्रवेश · केवल नाम जप',
    listenKatha: 'कथा सुन्नुहोस्',
    changeKatha: 'कथा बदल्नुहोस्',
    kathaModalTitle: 'एकान्तिक कथा · केवल महाराजजीको वाणी',
    kathaVoiceOnlyHint: 'प्रेमानन्द जी महाराजको पावन कथा केवल आवाजमा सुन्नुहोस् र जुनसुकै बेला अर्को कथा छान्नुहोस्।',
    preparingKatha: 'कथा वाणी तयार हुँदैछ...',
    sacredGreeting: 'राधा वल्लभ श्री हरिवंश!',
    devoteeStandingLabel: 'भक्त उभिएर प्रश्न सोध्दै हुनुहुन्छ',
    listenQuestion: 'प्रश्न सुन्नुहोस्',
    phaseLabels: {
      BRAHMAMUHURTA: { label: 'ब्रह्ममुहूर्त परिक्रमा', time: '3:30 AM' },
      PRATAH_SEVA: { label: 'प्रातः यमुना र गौ सेवा', time: '6:00 AM' },
      SATSANG_SABHA: { label: 'राधा केलि कुञ्ज सत्संग', time: '9:00 AM' },
      SANDHYA_AARTI: { label: 'सन्ध्या आरती र शान्ति', time: '6:15 PM' },
    },
  },
  ja: {
    brandTitle: 'ヴリンダーヴァン修行 3D',
    selectLanguageTitle: '言語を選択してください · エーカーンティク対話',
    selectLanguageDesc:
      'シュリー・プレーマーナンド・ジ・マハラジは、選択された言語のみでお話しし、ご質問にお答えします。',
    continueBtn: 'ラーダー・ケリ・クンジへ入る',
    beginParikrama: '3D ヴリンダーヴァンへ',
    askMaharajJi: 'マハラジに質問する',
    dailyQuests: '毎日の修行課題',
    wisdomJournal: '智慧の記録',
    howToPlay: '操作案内',
    changeLanguage: '言語',
    heroEyebrow: '3D ヴリンダーヴァン · ラーダー・ケリ・クンジ · 精神の旅',
    heroHeadline: '献身と奉仕、心の静寂が息づく3Dヴリンダーヴァンを歩む',
    heroBody:
      'プレーマーナンド・ジ・マハラジの住まいであるラーダー・ケリ・クンジ、ヤムナー河岸、牛舎が広がる3D世界を歩みましょう。ラーダーの御名を唱え、人々を導き、あらゆる人生の疑問を日本語で尋ねて音声で答えを聴くことができます。',
    heroQuote: '「御名の唱和と無私の奉仕が、日々の暮らしを聖地へと変えます。」',
    statNaamJap: '生涯の唱和数',
    statPoints: '修行ポイント',
    statQuests: '今日の課題',
    statTeachings: '授かった教え',
    chantRadha: 'ラーダーを唱える (Space)',
    completeDay: '一日を終える',
    controlsHint: 'WASD / 矢印 / 地面クリックで移動 · Space: 唱和 · E: 対話・奉仕',
    hideControls: 'パネルを隠す (H)',
    showControls: 'パネルを表示 (H)',
    cameraFollow: '巡礼カメラ',
    cameraDarbar: 'アーサナ視点',
    cameraOrbit: 'ケリ・クンジ全景',
    walkMode: '歩く',
    runMode: '走る',
    sitAsan: 'アーサナに座る',
    standUp: '立ち上がる',
    answerDevotee: '質問を聞く',
    jumpLabel: 'ジャンプ',
    naamJapShort: 'ラーダー',
    autoJap: '自動唱和',
    autoJapOn: '自動唱和 ON',
    askModalTitle: 'プレーマーナンド・ジ・マハラジに何でも質問する',
    askModalSub: 'エーカーンティク対話 · AIの教えと音声 (日本語のみ)',
    askPlaceholder: '人生の悩み、家族、怒り、不安、信仰について何でもお尋ねください...',
    askButton: '質問して音声を聴く',
    listeningReflecting: '静かに耳を傾けています...',
    autoVoiceOn: '音声自動再生 ON',
    autoVoiceOff: '音声自動再生 OFF',
    listenVoice: '音声を聴く',
    pauseVoice: '一時停止',
    preparingVoice: '音声を準備中...',
    addToQuests: '今日の課題に追加',
    addedToQuests: '今日の課題に追加済み',
    todayStep: '今日の実践ステップ',
    speakWith: '対話する:',
    continueParikrama: '巡礼を続ける',
    markPracticed: '実践済みにする',
    completedLabel: '完了',
    playAgain: 'もう一度プレイ',
    mainMenu: 'メインメニュー',
    radhaKeliKunjHome: 'ラーダー・ケリ・クンジ · マハラジの住まい',
    radhaMandirBanner: 'シュリー・ラーダー・ラニ寺院 · 専念ナーマ・ジャパ中',
    radhaMandirToast: 'ラーダー・ラニ寺院に入りました · 御名唱和のみ',
    listenKatha: '法話を聴く',
    changeKatha: '法話を変える',
    kathaModalTitle: 'エーカーンティク法話 · 音声のみ',
    kathaVoiceOnlyHint: 'プレーマーナンド・ジ・マハラジの法話を音声のみで聴き、いつでも別の法話へ切り替えられます。',
    preparingKatha: '法話の音声を準備中...',
    sacredGreeting: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！',
    devoteeStandingLabel: '信者が立って質問しています',
    listenQuestion: '質問を聴く',
    phaseLabels: {
      BRAHMAMUHURTA: { label: '夜明けのパリクラマ', time: '3:30 AM' },
      PRATAH_SEVA: { label: '朝のヤムナーと牛舎奉仕', time: '6:00 AM' },
      SATSANG_SABHA: { label: 'ケリ・クンジのサットサン', time: '9:00 AM' },
      SANDHYA_AARTI: { label: '夕暮れのアーラティ', time: '6:15 PM' },
    },
  },
  fr: {
    brandTitle: 'Vrindavan Sadhana 3D',
    selectLanguageTitle: 'Choisissez votre langue · Ekantik Vartalap',
    selectLanguageDesc:
      'Shri Premanand Ji Maharaj s’exprimera et répondra à toutes vos questions uniquement dans la langue choisie.',
    continueBtn: 'Entrer à Radha Keli Kunj',
    beginParikrama: 'Entrer dans Vrindavan 3D',
    askMaharajJi: 'Demander à Maharaj Ji',
    dailyQuests: 'Quêtes du jour',
    wisdomJournal: 'Journal de sagesse',
    howToPlay: 'Guide',
    changeLanguage: 'Langue',
    heroEyebrow: 'Vrindavan 3D · Demeure Radha Keli Kunj · Ekantik Vartalap',
    heroHeadline: 'Parcourez le sanctuaire 3D de dévotion, de service et de paix intérieure',
    heroBody:
      'Explorez un Vrindavan en 3D où se dresse Radha Keli Kunj, la demeure de Premanand Ji Maharaj. Marchez le long de la Yamuna, servez au Gaushala, chantez le saint Nom de Radha, et posez toute question pour entendre la réponse vocale en français.',
    heroQuote: '« Le chant du Nom et le service humble transforment chaque instant en paix. »',
    statNaamJap: 'Chants cumulés',
    statPoints: 'Points spirituels',
    statQuests: 'Quêtes du jour',
    statTeachings: 'Enseignements reçus',
    chantRadha: 'Chanter Radha (Espace)',
    completeDay: 'Terminer la journée',
    controlsHint: 'WASD / Flèches / Cliquer au sol pour marcher · Espace : Chanter · E : Interagir',
    hideControls: 'Masquer (H)',
    showControls: 'Afficher (H)',
    cameraFollow: 'Caméra marche',
    cameraDarbar: 'Caméra Asan',
    cameraOrbit: 'Vue Keli Kunj',
    walkMode: 'Marcher',
    runMode: 'Courir',
    sitAsan: 'Asseoir sur l’Asan',
    standUp: 'Se lever',
    answerDevotee: 'Écouter le dévot',
    jumpLabel: 'Sauter',
    naamJapShort: 'Radha',
    autoJap: 'Chant continu',
    autoJapOn: 'Chant continu ON',
    askModalTitle: 'Poser une question à Premanand Ji Maharaj',
    askModalSub: 'Ekantik Vartalap · Sagesse IA & Voix (Français uniquement)',
    askPlaceholder: 'Posez votre question sur la vie, la famille, la colère, le doute ou la foi...',
    askButton: 'Demander et écouter',
    listeningReflecting: 'Écoute et réflexion...',
    autoVoiceOn: 'Voix auto activée',
    autoVoiceOff: 'Voix auto coupée',
    listenVoice: 'Écouter la voix',
    pauseVoice: 'Pause',
    preparingVoice: 'Préparation vocale...',
    addToQuests: 'Ajouter aux quêtes',
    addedToQuests: 'Ajouté aux quêtes',
    todayStep: 'Pratique concrète du jour',
    speakWith: 'Parler avec',
    continueParikrama: 'Continuer la Parikrama',
    markPracticed: 'Marquer pratiqué',
    completedLabel: 'Terminé',
    playAgain: 'Rejouer',
    mainMenu: 'Menu principal',
    radhaKeliKunjHome: 'Radha Keli Kunj · Demeure de Premanand Ji Maharaj',
    radhaMandirBanner: 'Temple Shri Radha Rani · Chant continu du saint Nom',
    radhaMandirToast: 'Entrée au Temple Radha Rani · Naam Jap pur actif',
    listenKatha: 'Écouter la Katha',
    changeKatha: 'Changer de Katha',
    kathaModalTitle: 'Katha Ekantik · Voix seule de Maharaj Ji',
    kathaVoiceOnlyHint: 'Écoutez les discours spirituels de Premanand Ji Maharaj en audio uniquement et changez de Katha à tout moment.',
    preparingKatha: 'Préparation de la voix...',
    sacredGreeting: 'Radha Vallabh Shri Harivansh !',
    devoteeStandingLabel: 'Le dévot se lève pour poser sa question',
    listenQuestion: 'Écouter la question',
    phaseLabels: {
      BRAHMAMUHURTA: { label: 'Parikrama de l’aube', time: '3:30 AM' },
      PRATAH_SEVA: { label: 'Service Yamuna & Gaushala', time: '6:00 AM' },
      SATSANG_SABHA: { label: 'Satsang à Radha Keli Kunj', time: '9:00 AM' },
      SANDHYA_AARTI: { label: 'Sérénité & Aarti du soir', time: '6:15 PM' },
    },
  },
};
