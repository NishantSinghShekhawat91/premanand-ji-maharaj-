import { LanguageCode, SeekerScenario, SevaSpot } from '../types/game';

export const ASSETS = {
  TITLE_HERO: '/src/assets/images/vrindavan_title_hero_1797517614145.jpg',
  MAHARAJ_PORTRAIT: '/src/assets/images/maharaj_ji_portrait_1797517614641.jpg',
  KELI_KUNJ: '/src/assets/images/satsang_keli_kunj_1797517613693.jpg',
  GAUSHALA: '/src/assets/images/gaushala_yamuna_seva_1797517614880.jpg',
  PILGRIM_WISDOM: '/src/assets/images/parikrama_pilgrim_wisdom_1797517615871.jpg',
} as const;

export const PLAYER_SPAWN_3D = { x: 9.5, z: -10 };

export const SEVA_SPOTS: SevaSpot[] = [
  {
    id: 'seva-yamuna-diya',
    type: 'DIYA',
    title: 'Yamuna Ghat Brass Diyas',
    actionLabel: 'Light Brass Diyas',
    description: 'Offer warm earthen lamps along the sacred Yamuna steps.',
    x: -13.5,
    z: -10,
    cooldownSec: 22,
    delta: { bhakti: 10, shanti: 6, prana: -3 },
  },
  {
    id: 'seva-charanamrit',
    type: 'CHARANAMRIT',
    title: 'Yamuna Resting Step & Tulsi Water',
    actionLabel: 'Rest & Sip Tulsi Water',
    description: 'Pause calmly, breathe in the dawn mist, and restore physical vitality.',
    x: -13.5,
    z: 10,
    cooldownSec: 18,
    delta: { prana: 24, shanti: 8 },
  },
  {
    id: 'seva-kadamba-flowers',
    type: 'FLOWERS',
    title: 'Kadamba Blossom Shrine',
    actionLabel: 'Offer Fallen Flowers',
    description: 'Gather fresh fallen jasmine and marigold petals for the shrine.',
    x: -2,
    z: -17,
    cooldownSec: 22,
    delta: { bhakti: 9, karuna: 5, prana: -2 },
  },
  {
    id: 'seva-prasadam',
    type: 'PRASADAM',
    title: 'Pilgrim Water & Prasadam',
    actionLabel: 'Serve Pilgrims',
    description: 'Serve clean drinking water and warm prasadam to weary travellers.',
    x: -3.5,
    z: 19,
    cooldownSec: 24,
    delta: { karuna: 14, shanti: 5, prana: -4 },
  },
  {
    id: 'seva-tulsi-altar',
    type: 'TULSI',
    title: 'Radha Keli Kunj Tulsi Altar',
    actionLabel: 'Water Sacred Tulsi',
    description: 'Pour cool water at the roots of Tulsi Devi inside Radha Keli Kunj.',
    x: 11.4,
    z: -14.2,
    cooldownSec: 22,
    delta: { bhakti: 12, shanti: 8, prana: -2 },
  },
  {
    id: 'seva-gaushala',
    type: 'GAUSHALA',
    title: 'Ashram Gaushala Seva',
    actionLabel: 'Feed Ashram Cows',
    description: 'Offer green fodder and fresh water to the gentle Gir cows.',
    x: 17,
    z: 14,
    cooldownSec: 24,
    delta: { karuna: 15, shanti: 6, prana: -4 },
  },
];

export const SEVA_LABELS_BY_LANG: Record<LanguageCode, Record<string, { title: string; action: string }>> = {
  en: {
    'seva-yamuna-diya': { title: 'Yamuna Ghat Brass Diyas', action: 'Light Brass Diyas' },
    'seva-charanamrit': { title: 'Yamuna Resting Step', action: 'Rest & Sip Tulsi Water' },
    'seva-kadamba-flowers': { title: 'Kadamba Blossom Shrine', action: 'Offer Fallen Flowers' },
    'seva-prasadam': { title: 'Pilgrim Prasadam Stall', action: 'Serve Pilgrims' },
    'seva-tulsi-altar': { title: 'Radha Keli Kunj Tulsi', action: 'Water Sacred Tulsi' },
    'seva-gaushala': { title: 'Ashram Gaushala Seva', action: 'Feed Ashram Cows' },
  },
  hi: {
    'seva-yamuna-diya': { title: 'यमुना घाट दीपदान', action: 'दीप प्रज्वलित करें' },
    'seva-charanamrit': { title: 'यमुना विश्राम व तुलसी जल', action: 'तुलसी जल ग्रहण करें' },
    'seva-kadamba-flowers': { title: 'कदम्ब पुष्प मंदिर', action: 'पुष्प अर्पित करें' },
    'seva-prasadam': { title: 'यात्री जल व प्रसाद सेवा', action: 'यात्रियों को प्रसाद दें' },
    'seva-tulsi-altar': { title: 'राधा केलि कुंज तुलसी', action: 'तुलसी जी को जल दें' },
    'seva-gaushala': { title: 'आश्रम गौशाला सेवा', action: 'गौ माता को चारा दें' },
  },
  ne: {
    'seva-yamuna-diya': { title: 'यमुना घाट दीपदान', action: 'दियो बाल्नुहोस्' },
    'seva-charanamrit': { title: 'यमुना विश्राम र तुलसी जल', action: 'तुलसी जल पिउनुहोस्' },
    'seva-kadamba-flowers': { title: 'कदम्ब पुष्प मन्दिर', action: 'फूल अर्पण गर्नुहोस्' },
    'seva-prasadam': { title: 'यात्री जल र प्रसाद सेवा', action: 'प्रसाद वितरण गर्नुहोस्' },
    'seva-tulsi-altar': { title: 'राधा केलि कुञ्ज तुलसी', action: 'तुलसीमा जल चढाउनुहोस्' },
    'seva-gaushala': { title: 'आश्रम गौशाला सेवा', action: 'गाईलाई घाँस खुवाउनुहोस्' },
  },
  ja: {
    'seva-yamuna-diya': { title: 'ヤムナー河岸の灯明', action: '灯明を捧げる' },
    'seva-charanamrit': { title: 'ヤムナーの休息と聖水', action: '聖水をいただく' },
    'seva-kadamba-flowers': { title: 'カダンバ花の祠', action: '花を捧げる' },
    'seva-prasadam': { title: '巡礼者へのプラサーダム', action: '巡礼者に奉仕する' },
    'seva-tulsi-altar': { title: 'ケリ・クンジのトゥラシー', action: 'トゥラシーに水を注ぐ' },
    'seva-gaushala': { title: 'アシュラム牛舎の奉仕', action: '牛に餌を捧げる' },
  },
  fr: {
    'seva-yamuna-diya': { title: 'Lampes de la Yamuna', action: 'Allumer les lampes' },
    'seva-charanamrit': { title: 'Repos & Eau de Tulsi', action: 'Se reposer et boire' },
    'seva-kadamba-flowers': { title: 'Autel des fleurs Kadamba', action: 'Offrir des fleurs' },
    'seva-prasadam': { title: 'Stand de Prasadam', action: 'Servir les pèlerins' },
    'seva-tulsi-altar': { title: 'Tulsi de Radha Keli Kunj', action: 'Arroser le Tulsi' },
    'seva-gaushala': { title: 'Service au Gaushala', action: 'Nourrir les vaches' },
  },
};

export const SEEKER_SCENARIOS: SeekerScenario[] = [
  {
    id: 'seeker-raghav',
    name: 'Raghav',
    role: 'Overworked Software Engineer',
    locationLabel: 'Radha Keli Kunj Courtyard',
    x: 11,
    z: -6,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Raghav stands anxiously near the courtyard arches of Radha Keli Kunj, checking his phone. His shoulders are tense from endless deadlines.',
    question:
      'Maharaj Ji, my mind never stops racing. Even when I try to pray, office worries and anger at unfair colleagues ruin my sleep. Should I quit my job to find peace?',
    choices: [
      {
        id: 'raghav-a',
        label: 'Offer disciplined duty as worship while guarding your inner stillness with Naam Jap.',
        tone: 'Wisdom',
        maharajReply:
          'Running away from responsibility will not quiet a restless mind—the mind travels wherever you go. Perform your work honestly as seva, refuse to carry office bitterness into your pillow, and anchor every break with Radha Naam Jap.',
        teachingTitle: 'Duty Without Inner Turmoil',
        teachingQuote:
          'Do your worldly work with full sincerity, but never surrender the seat of your heart to anxiety.',
        delta: { shanti: 12, bhakti: 10, karuna: 6 },
        isOptimal: true,
      },
      {
        id: 'raghav-b',
        label: 'Leave all worldly work immediately—only renunciation brings peace.',
        tone: 'Firm Truth',
        maharajReply:
          'External renunciation without internal maturity only trades one restlessness for another. First learn patience and contentment inside your present duty.',
        teachingTitle: 'Patience Before Renunciation',
        teachingQuote:
          'Peace is born from mastering your reactions, not from abandoning your responsibilities.',
        delta: { shanti: 4, bhakti: 4 },
        isOptimal: false,
      },
      {
        id: 'raghav-c',
        label: 'Speak harshly back to unfair colleagues so they stop taking advantage of you.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Protect your boundaries firmly, yes—but returning venom with venom only burns your own heart twice. Firmness needs clarity, never anger.',
        teachingTitle: 'Boundaries Without Bitterness',
        teachingQuote:
          'Be firm in righteous action, yet refuse to let another person’s conduct pollute your peace.',
        delta: { shanti: 2, karuna: 2 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-meera',
    name: 'Meera',
    role: 'Young Homemaker & Mother',
    locationLabel: 'Radha Keli Kunj Veranda',
    x: 13.5,
    z: -3,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Meera speaks softly near the woven mats of Radha Keli Kunj. She feels unseen at home despite serving her family from dawn till midnight.',
    question:
      'Maharaj Ji, I cook, care for elders, and raise my children, yet everyone criticizes small mistakes. My heart is growing bitter. How do I keep loving them?',
    choices: [
      {
        id: 'meera-a',
        label: 'Serve your household as Lord Krishna’s own family, without demanding applause.',
        tone: 'Wisdom',
        maharajReply:
          'When we expect praise from human beings, disappointment is certain. Offer every meal and kind word silently to Radha-Krishna inside them. Speak respectfully when hurt, yet keep your heart free of resentment.',
        teachingTitle: 'Seva Beyond Praise',
        teachingQuote:
          'When household care is offered to God rather than to human ego, exhaustion transforms into grace.',
        delta: { karuna: 14, shanti: 10, bhakti: 8 },
        isOptimal: true,
      },
      {
        id: 'meera-b',
        label: 'Stop serving them altogether until they apologize and recognize your worth.',
        tone: 'Firm Truth',
        maharajReply:
          'Withholding care out of wounded pride hardens the heart. Gentle, honest conversation is good—silent punishment only deepens distance.',
        teachingTitle: 'Honesty Over Silent Resentment',
        teachingQuote:
          'True dignity speaks calmly when needed, without turning cold toward those who depend on us.',
        delta: { karuna: 3, shanti: 3 },
        isOptimal: false,
      },
      {
        id: 'meera-c',
        label: 'Accept all mistreatment silently without ever expressing your feelings.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Patience is sacred, yet suppressing every sorrow until the heart breaks is not wisdom. Communicate gently with love, and draw strength from daily satsang.',
        teachingTitle: 'Strength in Gentle Truth',
        teachingQuote:
          'Compassion includes caring wisely for your own spiritual steadiness as well.',
        delta: { karuna: 5, shanti: 4 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-arjun',
    name: 'Arjun',
    role: 'University Student',
    locationLabel: 'Parikrama Marg',
    x: -4,
    z: -8,
    imageUrl: ASSETS.PILGRIM_WISDOM,
    context:
      'Arjun waits quietly beside a Kadamba tree. He wants to live cleanly and focus on his studies, yet late-night habits pull him down.',
    question:
      'Maharaj Ji, I vow every night to wake up early, study hard, and stay pure—but by evening I waste hours on my phone and feel worthless.',
    choices: [
      {
        id: 'arjun-a',
        label: 'Do not hate yourself; replace bad company and idle screens with morning discipline and Naam Jap.',
        tone: 'Wisdom',
        maharajReply:
          'Self-hatred is the enemy’s cleverest trap! If you slip, stand up immediately without despair. Guard your eyes, sleep on time, keep good company, and chant whenever temptation knocks. Slowly, light replaces darkness.',
        teachingTitle: 'Rising Without Despair',
        teachingQuote:
          'Never let yesterday’s slip convince you to give up today’s sincere effort. Rise again with Naam.',
        delta: { bhakti: 12, shanti: 10, prana: 5 },
        isOptimal: true,
      },
      {
        id: 'arjun-b',
        label: 'Fast harshly for three days whenever you make a mistake to punish the mind.',
        tone: 'Firm Truth',
        maharajReply:
          'Harsh self-punishment weakens the body and feeds pride or frustration. Steady daily routine is far stronger than extreme penance.',
        teachingTitle: 'Steady Discipline Over Extremes',
        teachingQuote:
          'A calm, sustainable habit practiced every morning conquers what sudden anger at oneself cannot.',
        delta: { shanti: 3, bhakti: 4 },
        isOptimal: false,
      },
      {
        id: 'arjun-c',
        label: 'Wait until college ends; youth is meant for indulgence anyway.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Youth is the very foundation of character! Building clean habits now gives you strength and fearlessness for an entire lifetime.',
        teachingTitle: 'The Treasure of Youthful Discipline',
        teachingQuote:
          'What you sow in your youth—restraint or carelessness—becomes the shelter or storm of your later years.',
        delta: { shanti: 1, bhakti: 2 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-govinddas',
    name: 'Seth Govinddas',
    role: 'Grain & Cloth Merchant',
    locationLabel: 'Parikrama Crossroads',
    x: 1.5,
    z: 5.5,
    imageUrl: ASSETS.PILGRIM_WISDOM,
    context:
      'Govinddas wears fine silk but looks troubled. Competitors in the bazaar cut corners and dilute goods for higher profit.',
    question:
      'Maharaj Ji, I donate generously to temples every month. If I slightly mislabel goods like everyone else to stay competitive, will charity balance it out?',
    choices: [
      {
        id: 'govind-a',
        label: 'Never! Honest livelihood is the foundation of devotion; charity from deceit brings no peace.',
        tone: 'Firm Truth',
        maharajReply:
          'Can a drop of nectar purify a pot of poison? God does not need coins earned by cheating another family. Earn less if you must, sleep fearlessly, and let your honest bread nourish your devotion.',
        teachingTitle: 'Purity of Livelihood',
        teachingQuote:
          'Wealth earned through deceit agitates the home; a simple, honest crust of bread brings deep sleep.',
        delta: { shanti: 12, karuna: 10, bhakti: 8 },
        isOptimal: true,
      },
      {
        id: 'govind-b',
        label: 'Business has its own rules—just double your temple donations to offset it.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Do not bargain with Dharma as if it were a ledger! Cleanse your trade first; then even a single rupee given in love becomes sacred.',
        teachingTitle: 'Dharma Is Not a Bargain',
        teachingQuote:
          'Charity cannot wash away ongoing dishonesty; integrity itself is the highest offering.',
        delta: { shanti: 2, bhakti: 2 },
        isOptimal: false,
      },
      {
        id: 'govind-c',
        label: 'Close your shop entirely and live on alms so you never face temptation.',
        tone: 'Wisdom',
        maharajReply:
          'A householder’s strength is to remain honest inside the marketplace. Stand firm in truth right where God has placed you.',
        teachingTitle: 'Courage in the Marketplace',
        teachingQuote: 'Staying truthful amid worldly temptation is itself a noble sadhana.',
        delta: { shanti: 5, karuna: 4 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-kaveri',
    name: 'Kaveri Devi',
    role: 'Elderly Widow & Pilgrim',
    locationLabel: 'Yamuna Ghat',
    x: -10.5,
    z: 0,
    imageUrl: ASSETS.PILGRIM_WISDOM,
    context:
      'Kaveri Devi gazes quietly at the Yamuna waters. After losing her spouse and seeing her children move abroad, silence feels heavy.',
    question:
      'Maharaj Ji, everyone I leaned on has moved far away or passed on. As my body grows frail, loneliness frightens me. Who walks with me now?',
    choices: [
      {
        id: 'kaveri-a',
        label: 'You are never alone—make Radha-Krishna your closest companion and turn solitude into sacred stillness.',
        tone: 'Wisdom',
        maharajReply:
          'Worldly companions walk with us only partway, yet the Beloved within never leaves for a single breath. Speak to Him as your own, repeat His sweet Name lovingly, and share warmth with fellow pilgrims at the ghat.',
        teachingTitle: 'Solitude Filled With Presence',
        teachingQuote:
          'When loneliness turns toward the Divine within, empty silence becomes tender companionship.',
        delta: { shanti: 14, bhakti: 12, karuna: 6 },
        isOptimal: true,
      },
      {
        id: 'kaveri-b',
        label: 'Demand that your children leave their jobs and return immediately to care for you.',
        tone: 'Firm Truth',
        maharajReply:
          'Attachment born of fear often brings friction rather than comfort. Bless your children lovingly, stay connected warmly, and anchor your heart in God.',
        teachingTitle: 'Blessing Without Clinging',
        teachingQuote:
          'True love wishes well for our loved ones while rooting our own peace in the Eternal.',
        delta: { shanti: 3, karuna: 3 },
        isOptimal: false,
      },
      {
        id: 'kaveri-c',
        label: 'Try to distract yourself constantly with television and gossip so you do not think.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Distraction numbs the heart for an hour, only for ache to return louder. Gentle satsang, temple seva, and Naam Jap heal the root of sorrow.',
        teachingTitle: 'Healing Beyond Distraction',
        teachingQuote:
          'Numbing sorrow never cures it; remembrance of the Divine transforms ache into peace.',
        delta: { shanti: 2, bhakti: 3 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-vikram',
    name: 'Pandit Vikram',
    role: 'Scholar of Scriptures',
    locationLabel: 'Radha Keli Kunj Hall',
    x: 15.0,
    z: -14.2,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Vikram carries thick volumes and speaks fluently, yet looks irritated whenever someone simple offers a heartfelt question.',
    question:
      'Maharaj Ji, I have memorized hundreds of verses and defeated many in debate—yet I still feel dry inside and irritated by ignorant people. Why?',
    choices: [
      {
        id: 'vikram-a',
        label: 'Knowledge without humility inflates ego; bow down to the Divine in every humble heart.',
        tone: 'Firm Truth',
        maharajReply:
          'If scripture makes you look down on others, you have read the ink and missed the essence! Real wisdom bends the head like a fruit-laden branch. Serve the simplest devotee with respect, and sweetness will return.',
        teachingTitle: 'Humility Is the Fruit of Wisdom',
        teachingQuote:
          'Learning without humility is merely weight; true knowledge makes one gentler toward every living being.',
        delta: { shanti: 10, karuna: 12, bhakti: 10 },
        isOptimal: true,
      },
      {
        id: 'vikram-b',
        label: 'Debate even harder—people simply need to respect your scholarship more.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Chasing respect is chasing wind! As long as we crave applause, inner dryness only deepens.',
        teachingTitle: 'Freedom From Applause',
        teachingQuote:
          'He who seeks honor from every room carries an empty beggar’s bowl inside.',
        delta: { shanti: 2, karuna: 2 },
        isOptimal: false,
      },
      {
        id: 'vikram-c',
        label: 'Throw away all books; reading scriptures is useless for devotion.',
        tone: 'Wisdom',
        maharajReply:
          'Scriptures are sacred lamps—do not discard the lamp, simply stop using it to blind others. Let verses soften your own conduct first.',
        teachingTitle: 'Living the Verse',
        teachingQuote:
          'One verse lived with humility shines brighter than a thousand verses argued in pride.',
        delta: { shanti: 6, bhakti: 5 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-suresh',
    name: 'Suresh',
    role: 'Unemployed Graduate',
    locationLabel: 'Banyan Grove',
    x: 5,
    z: -15,
    imageUrl: ASSETS.PILGRIM_WISDOM,
    context:
      'Suresh sits beneath a Kadamba tree, worn out from rejection emails and relatives comparing him unfavorably to his cousins.',
    question:
      'Maharaj Ji, I have worked hard for two years and still failed my exams. Everyone mocks me. Does God even see my effort?',
    choices: [
      {
        id: 'suresh-a',
        label: 'Keep your dignity, refine your daily effort steadily, and trust God’s timing over people’s chatter.',
        tone: 'Wisdom',
        maharajReply:
          'Gold is tested in fire before it shines, beta. People speak according to today’s result, never seeing tomorrow’s grace. Protect your mind from despair, work diligently each day, and chant Naam for steady courage.',
        teachingTitle: 'Courage Through Slow Seasons',
        teachingQuote:
          'When effort is honest and faith is steady, apparent delays often prepare a stronger foundation.',
        delta: { shanti: 12, karuna: 8, bhakti: 10 },
        isOptimal: true,
      },
      {
        id: 'suresh-b',
        label: 'Stop trying for jobs altogether; if it is in your destiny, money will appear.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Destiny never excuses laziness! Surrender means giving your absolute best effort while leaving the timing in God’s hands.',
        teachingTitle: 'Effort and Surrender Together',
        teachingQuote:
          'True faith works with full diligence and rests without anxiety.',
        delta: { shanti: 3, bhakti: 3 },
        isOptimal: false,
      },
      {
        id: 'suresh-c',
        label: 'Cut off all relatives and nurse anger until you prove them wrong.',
        tone: 'Firm Truth',
        maharajReply:
          'Let your steady character answer in due time, not bitterness. Anger consumes the energy you need to build your future.',
        teachingTitle: 'Calmness Under Criticism',
        teachingQuote:
          'Do not waste your fire answering taunts; pour it quietly into your own growth.',
        delta: { shanti: 4, karuna: 3 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-lakshmi',
    name: 'Lakshmi',
    role: 'Daily Temple Visitor',
    locationLabel: 'Gaushala Gate',
    x: 11,
    z: 12,
    imageUrl: ASSETS.GAUSHALA,
    context:
      'Lakshmi brings flowers every morning, yet admits she loses her temper easily with household helpers and neighbors.',
    question:
      'Maharaj Ji, I never miss morning puja or temple visits—so why does my anger still flare up over tiny inconveniences?',
    choices: [
      {
        id: 'lakshmi-a',
        label: 'Let your morning puja enter your speech and patience; see the same Beloved in every creature.',
        tone: 'Wisdom',
        maharajReply:
          'If devotion stays inside the prayer room and locks the door behind it, it has not yet awakened! Watch your tongue like a gatekeeper, speak gently to those who serve you, and remember Radha before reacting.',
        teachingTitle: 'Devotion in Everyday Speech',
        teachingQuote:
          'The true measure of morning prayer is how kindly you speak when something goes wrong at noon.',
        delta: { karuna: 12, shanti: 12, bhakti: 8 },
        isOptimal: true,
      },
      {
        id: 'lakshmi-b',
        label: 'Increase your ritual offerings—eventually anger will disappear on its own.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Rituals awaken longing, yet character changes only when we actively practice restraint and kindness in the moment of provocation.',
        teachingTitle: 'Awareness in the Moment',
        teachingQuote:
          'Watchfulness over our own reactions turns ritual into living transformation.',
        delta: { bhakti: 4, shanti: 3 },
        isOptimal: false,
      },
      {
        id: 'lakshmi-c',
        label: 'Avoid people completely so nobody can ever trigger your temper.',
        tone: 'Firm Truth',
        maharajReply:
          'A calm pond looks clear only until stirred. Everyday interactions reveal where our patience still needs gentle cultivation.',
        teachingTitle: 'Testing Patience in Life',
        teachingQuote:
          'People do not create our anger; they merely reveal where stillness is yet to grow.',
        delta: { shanti: 5, karuna: 4 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-nishant',
    name: 'Nishant',
    role: 'Working Family Man',
    locationLabel: 'Radha Keli Kunj Courtyard',
    x: 9.2,
    z: -12.6,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Nishant stands respectfully inside Radha Keli Kunj courtyard with folded hands. Balancing household bills, parents’ health, and workplace pressure leaves him exhausted.',
    question:
      'Maharaj Ji, I work honestly every day to support my family, yet comparison with wealthier relatives steals my sleep and makes me irritable. How does a family man stay peaceful and devoted?',
    choices: [
      {
        id: 'nishant-a',
        label: 'Walk out of the comparison trap; measure wealth by peace at home, honest bread, and daily Naam Jap.',
        tone: 'Wisdom',
        maharajReply:
          'Peace never lives in someone else’s bank balance, Nishant! Serve your elders with tender care, earn cleanly without envy, and chant Radha Naam while commuting or resting. Contentment turns a modest home into Golok.',
        teachingTitle: 'Contentment in Family Life',
        teachingQuote:
          'Envy makes even a palace feel small; contentment fills a simple household with divine sweetness.',
        delta: { shanti: 14, karuna: 10, bhakti: 10 },
        isOptimal: true,
      },
      {
        id: 'nishant-b',
        label: 'Work double shifts non-stop until you outshine every relative financially.',
        tone: 'Firm Truth',
        maharajReply:
          'Chasing pride to silence others’ opinions costs your health and your family’s warmth. Provide sincerely without selling your inner peace to jealousy.',
        teachingTitle: 'Freedom From Comparison',
        teachingQuote:
          'When you run only to look bigger than others, exhaustion arrives before joy ever can.',
        delta: { shanti: 3, karuna: 2 },
        isOptimal: false,
      },
      {
        id: 'nishant-c',
        label: 'Withdraw emotionally from family responsibilities so worldly worries stop bothering you.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Neglecting those entrusted to your care is not detachment—true bhakti fulfills every duty gently with a smiling, unshaken heart.',
        teachingTitle: 'Cheerful Responsibility',
        teachingQuote:
          'True detachment removes anxiety from your duty, never kindness from your family.',
        delta: { shanti: 4, bhakti: 4 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-pratibha',
    name: 'Pratibha',
    role: 'Young College Student',
    locationLabel: 'Radha Keli Kunj Veranda',
    x: 11.8,
    z: -13.0,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Pratibha stands near the Tulsi courtyard of Radha Keli Kunj. Constant fear about exams, career uncertainty, and family expectations weighs heavily on her mind.',
    question:
      'Maharaj Ji, whenever I think about my future, career, or marriage expectations, fear grips my chest and I cannot focus on studying or chanting. How do I steady my heart?',
    choices: [
      {
        id: 'pratibha-a',
        label: 'Give today’s sincere effort without carrying tomorrow’s fear; entrust your future to Priya-Priyatam.',
        tone: 'Wisdom',
        maharajReply:
          'Anxiety never fixed a single tomorrow, beti—it only steals today’s clarity! Do your studies with wholehearted focus, honor your parents gently, and whisper Radha Naam whenever fear rises. Your Lord walks ahead of you.',
        teachingTitle: 'Fearless Trust & Focus',
        teachingQuote:
          'Give full sincerity to today’s step; leave tomorrow’s unfolded page calmly in God’s hands.',
        delta: { shanti: 13, bhakti: 12, prana: 5 },
        isOptimal: true,
      },
      {
        id: 'pratibha-b',
        label: 'Stop planning for your career altogether—planning itself shows a lack of faith.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Wisdom plans calmly and works diligently; only anxious clinging hurts us. Faith empowers intelligent effort.',
        teachingTitle: 'Balanced Wisdom',
        teachingQuote:
          'Calm preparation paired with surrender brings strength without panic.',
        delta: { shanti: 4, bhakti: 3 },
        isOptimal: false,
      },
      {
        id: 'pratibha-c',
        label: 'Compare your progress hourly with classmates so fear pushes you harder.',
        tone: 'Firm Truth',
        maharajReply:
          'Fear drains memory and joy! Study peacefully out of love for learning and duty, never out of panic.',
        teachingTitle: 'Studying Without Fear',
        teachingQuote:
          'A serene mind remembers clearly and grows steadily; a fearful mind stumbles.',
        delta: { shanti: 2, prana: 2 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-shushant',
    name: 'Shushant',
    role: 'Restless Young Boy',
    locationLabel: 'Radha Keli Kunj Gate',
    x: 8.2,
    z: -7.2,
    imageUrl: ASSETS.PILGRIM_WISDOM,
    context:
      'Shushant has just walked through the gate of Radha Keli Kunj. He admits falling into bad friendships and snapping angrily whenever his parents correct him.',
    question:
      'Maharaj Ji, I get angry very fast with my mother and father and end up back with bad friends who pull me into wrong habits. I want to change—how do I start today?',
    choices: [
      {
        id: 'shushant-a',
        label: 'Bow to your parents every morning, cut off toxic company courageously, and take shelter in Naam Jap.',
        tone: 'Firm Truth',
        maharajReply:
          'Look closely at who shapes your habits, beta! Leave harmful company cleanly today, touch your parents’ feet each morning even when corrected, and catch yourself with three deep breaths and Radha Naam whenever anger rises.',
        teachingTitle: 'Courageous Change & Respect',
        teachingQuote:
          'Change your company and honor your parents’ love—half your inner battle is already won.',
        delta: { shanti: 12, karuna: 10, bhakti: 12 },
        isOptimal: true,
      },
      {
        id: 'shushant-b',
        label: 'Wait for your friends to change along with you before changing your habits.',
        tone: 'Gentle Empathy',
        maharajReply:
          'If you wait in muddy water hoping it turns clear, both stay stained. Step onto clean ground first, and true well-wishers will meet you there.',
        teachingTitle: 'Guarding Your Company',
        teachingQuote:
          'Noble company lifts a wandering heart like wind lifts a kite.',
        delta: { shanti: 3, bhakti: 3 },
        isOptimal: false,
      },
      {
        id: 'shushant-c',
        label: 'Leave home without telling anyone whenever parents scold you.',
        tone: 'Firm Truth',
        maharajReply:
          'Running away from loving correction breaks your parents’ hearts and exposes you to greater harm. Learn humility right at home.',
        teachingTitle: 'Humility at Home',
        teachingQuote:
          'A mother and father’s firm words often shield us from pitfalls we cannot yet see.',
        delta: { shanti: 2, karuna: 2 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-jayshree',
    name: 'Jayshree',
    role: 'Artisan & Singer',
    locationLabel: 'Radha Keli Kunj Courtyard',
    x: 13.6,
    z: -6.8,
    imageUrl: ASSETS.KELI_KUNJ,
    context:
      'Jayshree holds back tears inside Radha Keli Kunj after facing betrayal and harsh gossip from a close friend she trusted deeply.',
    question:
      'Maharaj Ji, someone I loved and trusted like a sister spoke lies behind my back and broke my trust. When I sit to chant, her betrayal replays in my head. How do I forgive?',
    choices: [
      {
        id: 'jayshree-a',
        label: 'Keep wise boundaries, forgive in your heart so poison leaves you, and pray for everyone’s welfare.',
        tone: 'Wisdom',
        maharajReply:
          'You do not have to step back into harm, Jayshree—be wise in trust—yet do not carry hatred inside your sacred heart! Offer that hurt at Shri Radha’s lotus feet, wish peace for their soul, and let Naam Jap wash your memory clean.',
        teachingTitle: 'Forgiveness With Wise Boundaries',
        teachingQuote:
          'Forgiveness frees your own heart from yesterday’s wound while wisdom chooses tomorrow’s trust.',
        delta: { karuna: 14, shanti: 12, bhakti: 10 },
        isOptimal: true,
      },
      {
        id: 'jayshree-b',
        label: 'Expose all their secrets publicly so they feel the exact same pain.',
        tone: 'Firm Truth',
        maharajReply:
          'Revenge only ties two souls together in darkness! Let dignity and devotion remain untouched by another’s deceit.',
        teachingTitle: 'Dignity Above Revenge',
        teachingQuote:
          'An eye for an eye leaves your own temple of peace in ashes.',
        delta: { shanti: 2, karuna: 2 },
        isOptimal: false,
      },
      {
        id: 'jayshree-c',
        label: 'Never trust or speak warmly to anyone in the world again.',
        tone: 'Gentle Empathy',
        maharajReply:
          'Closing your heart against all people because one person stumbled starves your own compassion. Walk carefully, not coldly.',
        teachingTitle: 'Careful Yet Tender Heart',
        teachingQuote:
          'Protect your heart with discernment, never with bitterness.',
        delta: { karuna: 4, shanti: 4 },
        isOptimal: false,
      },
    ],
  },
  {
    id: 'seeker-anand',
    name: 'Anand',
    role: 'Morning Pilgrim & Commuter',
    locationLabel: 'Shri Radha Rani Mandir Approach',
    x: 4.0,
    z: 8.8,
    imageUrl: ASSETS.GAUSHALA,
    context:
      'Anand pauses joyfully outside Shri Radha Rani Mandir on his way to work, eager to keep his heart connected to Naam Jap all day.',
    question:
      'Maharaj Ji, in the quiet morning temple my heart chants effortlessly, yet during noisy train rides and busy daytime chores I forget Radha Naam completely. How do I sustain remembrance?',
    choices: [
      {
        id: 'anand-a',
        label: 'Tie Naam Jap to every breath, footstep, and pause between daily tasks—even silently in traffic.',
        tone: 'Wisdom',
        maharajReply:
          'The mouth may speak business, Anand, yet the quiet inner breath belongs wholly to Radha! Keep two minutes of morning Naam firm, chant between red lights and footsteps, and every street becomes Vrindavan.',
        teachingTitle: 'Constant Breath-Linked Remembrance',
        teachingQuote:
          'Even amidst crowded streets, one silent breath steeped in Radha Naam becomes an invisible temple.',
        delta: { bhakti: 14, shanti: 10, prana: 4 },
        isOptimal: true,
      },
      {
        id: 'anand-b',
        label: 'Only chant on weekends when you can sit undisturbed for two hours.',
        tone: 'Gentle Empathy',
        maharajReply:
          'We eat food every day, not just on Sundays! Small drops of remembrance throughout busy weekdays keep the heart fresh.',
        teachingTitle: 'Daily Continuity',
        teachingQuote:
          'Five sincere minutes every morning nourish more than a rushed marathon once a week.',
        delta: { bhakti: 5, shanti: 4 },
        isOptimal: false,
      },
      {
        id: 'anand-c',
        label: 'Wait until retirement to practice serious Naam Jap.',
        tone: 'Firm Truth',
        maharajReply:
          'Do not postpone the soul’s treasure to an uncertain tomorrow! Begin gently right in this breath.',
        teachingTitle: 'Today Is the Hour of Bhakti',
        teachingQuote:
          'Only this present breath is truly ours—offer it joyfully to the Beloved.',
        delta: { bhakti: 4, shanti: 3 },
        isOptimal: false,
      },
    ],
  },
];

interface SeekerHiOverride {
  name: string;
  role: string;
  locationLabel: string;
  context: string;
  question: string;
  choices: {
    label: string;
    maharajReply: string;
    teachingTitle: string;
    teachingQuote: string;
  }[];
}

export const SEEKER_HI_MAP: Record<string, SeekerHiOverride> = {
  'seeker-raghav': {
    name: 'राघव',
    role: 'व्यस्त सॉफ़्टवेयर इंजीनियर',
    locationLabel: 'राधा केलि कुंज प्रांगण',
    context:
      'राघव राधा केलि कुंज के प्रांगण में चिंतित खड़ा है और बार-बार अपना फ़ोन देख रहा है। काम के दबाव से वह बेहद तनाव में है।',
    question:
      'महाराज जी, मेरा मन कभी शांत नहीं रहता। पूजा करते समय भी ऑफिस की चिंता और सहकर्मियों का अनुचित व्यवहार नींद छीन लेता है। क्या मुझे शांति पाने के लिए नौकरी छोड़ देनी चाहिए?',
    choices: [
      {
        label: 'अपने कर्तव्य को प्रभु की सेवा मानकर ईमानदारी से करें और नाम जप से मन को शांत रखें।',
        maharajReply:
          'जिम्मेदारी से भागने से अशांत मन शांत नहीं होता—मन तो जहाँ जाओगे, साथ जाएगा। अपने कार्य को प्रभु की सेवा मानकर निभाओ, ऑफिस की कड़वाहट घर मत लाओ और हर अवकाश में राधा नाम जप करो।',
        teachingTitle: 'बिना अशांति के कर्तव्य पालन',
        teachingQuote:
          'संसार का कार्य पूरी निष्ठा से करें, परंतु अपने हृदय का सिंहासन चिंता को न सौंपें।',
      },
      {
        label: 'सारा सांसारिक कार्य तुरंत छोड़ दें—केवल वैराग्य से ही शांति मिलती है।',
        maharajReply:
          'भीतरी परिपक्वता के बिना बाहरी त्याग केवल एक अशांति को दूसरी अशांति से बदलता है। पहले वर्तमान कर्तव्य में रहकर धैर्य और संतोष का अभ्यास करें।',
        teachingTitle: 'त्याग से पहले धैर्य',
        teachingQuote:
          'शांति परिस्थितियों से भागने से नहीं, अपनी प्रतिक्रियाओं को संभालने से जन्म लेती है।',
      },
      {
        label: 'गलत सहकर्मियों को उन्हीं की कठोर भाषा में जवाब दें ताकि वे लाभ न उठाएँ।',
        maharajReply:
          'अपनी मर्यादा की रक्षा दृढ़ता से अवश्य करें, पर विष का उत्तर विष से देने पर सबसे पहले आपका ही हृदय जलता है। दृढ़ता के लिए स्पष्टता चाहिए, क्रोध नहीं।',
        teachingTitle: 'बिना कटुता के मर्यादा',
        teachingQuote:
          'सत्य और नियम में दृढ़ रहें, पर किसी दूसरे के आचरण से अपनी शांति भंग न होने दें।',
      },
    ],
  },
  'seeker-meera': {
    name: 'मीरा',
    role: 'गृहिणी व माता',
    locationLabel: 'राधा केलि कुंज बरामदा',
    context:
      'मीरा राधा केलि कुंज के बरामदे में नम आँखों से खड़ी हैं। सुबह से रात तक परिवार की सेवा करने पर भी उन्हें उपेक्षा और ताने सुनने को मिलते हैं।',
    question:
      'महाराज जी, मैं बुज़ुर्गों और बच्चों की सेवा रात-दिन करती हूँ, फिर भी छोटी-छोटी बातों पर ताने सुनने पड़ते हैं। अब हृदय में कटुता भरती जा रही है। मैं प्रेम कैसे बनाए रखूँ?',
    choices: [
      {
        label: 'प्रशंसा की चाह छोड़कर घर की सेवा श्रीकृष्ण के परिवार की सेवा मानकर करें।',
        maharajReply:
          'मनुष्यों से प्रशंसा की अपेक्षा रखने पर निराशा निश्चित है। हर सेवा और भोजन को उनके भीतर विराजमान राधा-कृष्ण को अर्पित मानो। जहाँ आवश्यक हो वहाँ विनम्रता से बात रखो, पर मन में द्वेष मत रखो।',
        teachingTitle: 'प्रशंसा से परे निष्काम सेवा',
        teachingQuote:
          'जब घर की सेवा अहंकार की जगह भगवान को समर्पित होती है, तब थकान भी कृपा बन जाती है।',
      },
      {
        label: 'जब तक वे क्षमा न माँगें और आपका सम्मान न करें, सेवा बंद कर दें।',
        maharajReply:
          'आहत अभिमान से सेवा रोक देने पर हृदय कठोर हो जाता है। शांत और स्पष्ट संवाद उत्तम है, पर मौन दंड केवल दूरी बढ़ाता है।',
        teachingTitle: 'मौन क्रोध से श्रेष्ठ सरल संवाद',
        teachingQuote:
          'सच्चा आत्मसम्मान आवश्यकता पड़ने पर शांति से बोलता है, अपनों के प्रति कठोर नहीं होता।',
      },
      {
        label: 'अपनी भावनाएँ कभी न कहें और सारा दुख चुपचाप सहती रहें।',
        maharajReply:
          'सहनशीलता उत्तम है, पर हर पीड़ा को दबाकर हृदय को तोड़ लेना ज्ञान नहीं। प्रेमपूर्वक अपनी बात कहें और नित्य सत्संग-नाम जप से बल पाएँ।',
        teachingTitle: 'प्रेममय सत्य का बल',
        teachingQuote:
          'करुणा में अपनी आंतरिक स्थिरता और स्वास्थ्य की बुद्धिमानी से रक्षा भी शामिल है।',
      },
    ],
  },
  'seeker-arjun': {
    name: 'अर्जुन',
    role: 'विश्वविद्यालय का छात्र',
    locationLabel: 'परिक्रमा मार्ग',
    context:
      'अर्जुन कदम्ब वृक्ष के नीचे बैठा है। वह पवित्र जीवन जीकर पढ़ाई पर ध्यान देना चाहता है, पर देर रात मोबाइल की आदतें उसे तोड़ देती हैं।',
    question:
      'महाराज जी, मैं हर रात संकल्प लेता हूँ कि सवेरे उठकर पढ़ाई और नियम करूँगा, पर शाम होते-होते फ़ोन में समय गँवा देता हूँ और खुद से घृणा होने लगती है।',
    choices: [
      {
        label: 'आत्मग्लानि न करें; बुरी संगत व मोबाइल छोड़कर प्रातः नियम और नाम जप से जुड़ें।',
        maharajReply:
          'आत्मग्लानि और स्वयं से घृणा मन का सबसे बड़ा छल है! यदि कभी फिसल जाओ, तो निराश हुए बिना तुरंत उठ खड़े हो। नेत्रों व समय की रक्षा करो, अच्छी संगत रखो और प्रलोभन आते ही नाम जप करो।',
        teachingTitle: 'बिना निराशा के पुनः उठना',
        teachingQuote:
          'कल की एक भूल को आज के सच्चे प्रयास को रोकने न दें। नाम के सहारे फिर उठें।',
      },
      {
        label: 'जब भी गलती हो, स्वयं को दंड देने के लिए तीन दिन कठोर उपवास रखें।',
        maharajReply:
          'अतिशय आत्म-दंड शरीर को दुर्बल और मन को चिड़चिड़ा बनाता है। किसी कठिन तात्कालिक दंड से नित्य की शांत दिनचर्या कहीं अधिक बलवान है।',
        teachingTitle: 'अति से श्रेष्ठ नित्य नियम',
        teachingQuote:
          'प्रतिदिन प्रातः किया गया शांत अभ्यास क्रोध में लिए गए कठोर प्रण से अधिक प्रभावी है।',
      },
      {
        label: 'कॉलेज समाप्त होने तक प्रतीक्षा करें; जवानी तो मौज-मस्ती के लिए ही है।',
        maharajReply:
          'युवावस्था ही पूरे जीवन के चरित्र की नींव है! अभी बने हुए शुद्ध संस्कार जीवन भर निर्भयता और तेज देते हैं।',
        teachingTitle: 'युवा संयम की निधि',
        teachingQuote:
          'युवावस्था में जो संयम या लापरवाही बोई जाती है, वही भविष्य की छाया या आँधी बनती है।',
      },
    ],
  },
  'seeker-govinddas': {
    name: 'सेठ गोविन्ददास',
    role: 'वस्त्र व अनाज व्यापारी',
    locationLabel: 'परिक्रमा चौराहा',
    context:
      'सेठ गोविन्ददास चिंतित दिख रहे हैं। बाज़ार के अन्य व्यापारी मुनाफे के लिए मिलावट और गलत माप का सहारा लेते हैं।',
    question:
      'महाराज जी, मैं हर महीने मंदिरों में अच्छा दान करता हूँ। यदि बाज़ार में टिके रहने के लिए बाकी लोगों की तरह थोड़ा मुनाफा गलत ढंग से कमा लूँ, तो क्या दान से वह पाप कट जाएगा?',
    choices: [
      {
        label: 'कदापि नहीं! ईमानदारी की कमाई ही भक्ति की नींव है; बेईमानी के दान से शांति नहीं मिलती।',
        maharajReply:
          'क्या अमृत की एक बूंद विष के घड़े को शुद्ध कर सकती है? किसी परिवार को ठगकर कमाया धन प्रभु को नहीं चाहिए। चाहे कम कमाओ, पर ईमानदारी की रूखी-सूखी रोटी से निर्भय नींद और सच्ची भक्ति मिलती है।',
        teachingTitle: 'आजीविका की पवित्रता',
        teachingQuote:
          'छल से कमाया धन घर में अशांति लाता है; ईमानदारी की सादी रोटी गहरी शांति देती है।',
      },
      {
        label: 'व्यापार के अपने नियम हैं—बस दान दोगुना कर दें तो हिसाब बराबर हो जाएगा।',
        maharajReply:
          'धर्म के साथ बहीखाते जैसा सौदा मत करो! पहले अपना व्यापार शुद्ध करो, फिर प्रेम से दिया गया एक रुपया भी पवित्र बन जाता है।',
        teachingTitle: 'धर्म सौदेबाज़ी नहीं',
        teachingQuote:
          'निरंतर चल रही बेईमानी को दान नहीं धो सकता; सत्यनिष्ठा ही सबसे बड़ी भेंट है।',
      },
      {
        label: 'दुकान पूरी तरह बंद कर दें और भिक्षा माँगकर रहें ताकि प्रलोभन ही न रहे।',
        maharajReply:
          'गृहस्थ का बल बाज़ार के बीच रहकर भी ईमानदार बने रहने में है। भगवान ने जहाँ रखा है, वहीं सत्य पर अडिग रहें।',
        teachingTitle: 'बाज़ार के बीच सत्य का साहस',
        teachingQuote: 'प्रलोभनों के मध्य भी सत्य पर टिके रहना स्वयं एक महान साधना है।',
      },
    ],
  },
  'seeker-kaveri': {
    name: 'कावेरी देवी',
    role: 'वृद्धा एवं तीर्थयात्री',
    locationLabel: 'यमुना घाट',
    context:
      'कावेरी देवी यमुना जल को शांत भाव से निहार रही हैं। जीवनसाथी के जाने और बच्चों के दूर रहने से उन्हें अकेलापन सताता है।',
    question:
      'महाराज जी, जिनका सहारा था वे सब दूर चले गए या संसार से विदा हो गए। अब शरीर कमजोर हो रहा है और अकेलापन डराता है। मेरा साथ कौन देगा?',
    choices: [
      {
        label: 'आप कभी अकेली नहीं हैं—राधा-कृष्ण को अपना सखा बना लें और एकांत को भजन में बदल दें।',
        maharajReply:
          'संसार के साथी तो केवल कुछ दूर तक चलते हैं, पर भीतर बैठे प्रियतम एक श्वास के लिए भी साथ नहीं छोड़ते। उनसे अपनेपन से बात करो, प्रेम से नाम जपो और घाट पर सत्संगियों से स्नेह बाँटो।',
        teachingTitle: 'प्रभु सान्निध्य से भरा एकांत',
        teachingQuote:
          'जब अकेलापन भीतर के प्रभु की ओर मुड़ता है, तब सूनापन मधुर मिलन बन जाता है।',
      },
      {
        label: 'बच्चों पर दबाव डालें कि वे तुरंत नौकरी छोड़कर आपकी सेवा में लौट आएँ।',
        maharajReply:
          'भय से उपजा मोह सुख की जगह टकराव लाता है। बच्चों को स्नेह व आशीर्वाद दें और अपने हृदय का आधार नित्य प्रभु को बनाएँ।',
        teachingTitle: 'बिना आसक्ति का आशीर्वाद',
        teachingQuote:
          'सच्चा प्रेम अपनों का भला चाहता है और अपनी शांति शाश्वत प्रभु में खोजता है।',
      },
      {
        label: 'मन बहलाने के लिए दिन भर टीवी और गपशप में व्यस्त रहें ताकि विचार न आएँ।',
        maharajReply:
          'मन बहलाव केवल एक घंटे के लिए पीड़ा को ढकता है, फिर खालीपन लौट आता है। सत्संग, सेवा और नाम जप ही दुख को जड़ से मिटाते हैं।',
        teachingTitle: 'भटकाव से परे सच्चा उपचार',
        teachingQuote:
          'दुख को भुलाने की कोशिश उसे ठीक नहीं करती; हरि स्मरण पीड़ा को शांति में बदल देता है।',
      },
    ],
  },
  'seeker-vikram': {
    name: 'पंडित विक्रम',
    role: 'शास्त्रों के विद्वान',
    locationLabel: 'राधा केलि कुंज भवन',
    context:
      'विक्रम बड़े ग्रंथ लिए विद्वता से बोलते हैं, पर जब कोई सरल भक्त प्रश्न पूछता है तो वे चिढ़ जाते हैं।',
    question:
      'महाराज जी, मैंने सैकड़ों श्लोक कंठस्थ कर लिए और शास्त्रार्थ में कई लोगों को हराया है—फिर भी भीतर सूखापन है और अज्ञानी लोगों पर क्रोध आता है। ऐसा क्यों?',
    choices: [
      {
        label: 'विनम्रता के बिना ज्ञान अहंकार बढ़ाता है; हर सरल हृदय में विराजमान प्रभु को प्रणाम करें।',
        maharajReply:
          'यदि शास्त्र पढ़ने से दूसरे तुच्छ लगने लगें, तो आपने केवल स्याही पढ़ी है, सार नहीं पाया! सच्चा ज्ञान फलों से लदी डाली की तरह सिर झुका देता है। सबसे सरल भक्त का आदर करो, हृदय में रस लौट आएगा।',
        teachingTitle: 'विनम्रता ही ज्ञान का फल है',
        teachingQuote:
          'विनम्रता के बिना पांडित्य केवल बोझ है; सच्चा ज्ञान प्राणीमात्र के प्रति कोमल बनाता है।',
      },
      {
        label: 'और कड़ा शास्त्रार्थ करें—लोगों को आपकी विद्वत्ता का अधिक सम्मान करना चाहिए।',
        maharajReply:
          'सम्मान की दौड़ हवा को मुट्ठी में बंद करने जैसी है! जब तक वाहवाही की भूख रहेगी, भीतर का सूखापन बढ़ता ही जाएगा।',
        teachingTitle: 'प्रशंसा की चाह से मुक्ति',
        teachingQuote:
          'जो हर सभा से मान चाहता है, वह भीतर से सदा रिक्त भिखारी बना रहता है।',
      },
      {
        label: 'सभी पुस्तकें त्याग दें; भक्ति के लिए शास्त्र पढ़ना व्यर्थ है।',
        maharajReply:
          'शास्त्र तो पवित्र दीपक हैं—दीपक मत फेंको, बस उससे दूसरों की आँखें चौंधियाना बंद करो। पहले श्लोकों को अपने आचरण में उतारो।',
        teachingTitle: 'श्लोक को जीवन में जीना',
        teachingQuote:
          'विनम्रता से जिया गया एक श्लोक अभिमान में बोले गए हज़ार श्लोकों से श्रेष्ठ है।',
      },
    ],
  },
  'seeker-suresh': {
    name: 'सुरेश',
    role: 'नौकरी की तलाश में युवक',
    locationLabel: 'वट वृक्ष कुंज',
    context:
      'सुरेश कदम्ब के नीचे थका बैठा है। बार-बार असफलता और रिश्तेदारों के तानों से उसका मन टूट चुका है।',
    question:
      'महाराज जी, मैंने दो साल पूरी मेहनत की फिर भी परीक्षा में सफल न हो सका। सब मज़ाक उड़ाते हैं। क्या भगवान मेरा परिश्रम देखते भी हैं?',
    choices: [
      {
        label: 'अपना स्वाभिमान व नित्य परिश्रम बनाए रखें, और लोगों की बातों से अधिक प्रभु के समय पर भरोसा करें।',
        maharajReply:
          'चमकने से पहले सोने को भी अग्नि में तपना पड़ता है, बेटा। लोग आज का परिणाम देखकर बोलते हैं, कल की कृपा नहीं जानते। मन को निराशा से बचाओ, प्रतिदिन ईमानदारी से श्रम करो और साहस के लिए नाम जप करो।',
        teachingTitle: 'धीमे समय में भी साहस',
        teachingQuote:
          'जब प्रयास सच्चा और विश्वास अटल हो, तो देरी भी एक मजबूत नींव तैयार करती है।',
      },
      {
        label: 'प्रयास करना ही छोड़ दें; यदि भाग्य में होगा तो धन अपने आप मिल जाएगा।',
        maharajReply:
          'प्रारब्ध कभी आलस्य का बहाना नहीं बनता! समर्पण का अर्थ है अपनी ओर से शत-प्रतिशत परिश्रम करना और फल प्रभु पर छोड़ देना।',
        teachingTitle: 'पुरुषार्थ और समर्पण का संगम',
        teachingQuote:
          'सच्चा विश्वास पूरी लगन से कर्म करता है और बिना चिंता के विश्राम पाता है।',
      },
      {
        label: 'सभी रिश्तेदारों से नाता तोड़ लें और क्रोध पालकर उन्हें गलत साबित करने में लग जाएँ।',
        maharajReply:
          'कटुता नहीं, आपका शांत चरित्र और परिश्रम समय आने पर स्वयं उत्तर देगा। क्रोध उस ऊर्जा को नष्ट कर देता है जिससे आपका भविष्य बनना है।',
        teachingTitle: 'आलोचना में भी शांति',
        teachingQuote:
          'तानों का उत्तर देने में अपनी अग्नि व्यर्थ न करें; उसे अपने निर्माण में लगाएँ।',
      },
    ],
  },
  'seeker-lakshmi': {
    name: 'लक्ष्मी',
    role: 'नित्य मंदिर आने वाली भक्ता',
    locationLabel: 'गौशाला द्वार',
    context:
      'लक्ष्मी रोज़ मंदिर फूल लाती हैं, पर स्वीकार करती हैं कि घर के सहायकों व पड़ोसियों पर उन्हें तुरंत क्रोध आ जाता है।',
    question:
      'महाराज जी, मैं कभी सुबह की पूजा और मंदिर दर्शन नहीं छोड़ती—फिर भी छोटी-छोटी बातों पर मेरा क्रोध क्यों फूट पड़ता है?',
    choices: [
      {
        label: 'सुबह की पूजा को अपनी वाणी व धैर्य में उतारें; हर व्यक्ति में अपने इष्ट को देखें।',
        maharajReply:
          'यदि भक्ति केवल पूजाघर के भीतर रह जाए और बाहर आते ही दरवाज़ा बंद हो जाए, तो वह अभी जागी नहीं है! अपनी वाणी पर पहरा रखो, सेवा करने वालों से मधुर बोलो और प्रतिक्रिया देने से पहले राधा नाम स्मरण करो।',
        teachingTitle: 'दैनिक व्यवहार में भक्ति',
        teachingQuote:
          'प्रातः की पूजा की सच्ची कसौटी यह है कि दोपहर की परेशानी में आपकी वाणी कितनी मधुर रहती है।',
      },
      {
        label: 'पूजा की सामग्री और नियम और बढ़ा दें—धीरे-धीरे क्रोध अपने आप मिट जाएगा।',
        maharajReply:
          'कर्मकांड से भाव जागता है, पर स्वभाव तभी बदलता है जब हम क्रोध आने के क्षण में सजग होकर स्वयं को रोकते हैं।',
        teachingTitle: 'क्षण-क्षण की सजगता',
        teachingQuote:
          'अपनी प्रतिक्रियाओं के प्रति जागरूकता ही पूजा को जीवंत परिवर्तन बनाती है।',
      },
      {
        label: 'लोगों से मिलना-जुलना बिल्कुल बंद कर दें ताकि कोई क्रोध न दिला सके।',
        maharajReply:
          'शांत तालाब तब तक ही निर्मल दिखता है जब तक कोई पत्थर न गिरे। व्यवहार के बीच ही पता चलता है कि अभी धैर्य को और कितना सींचना बाकी है।',
        teachingTitle: 'जीवन के बीच धैर्य की परीक्षा',
        teachingQuote:
          'लोग हमारा क्रोध पैदा नहीं करते; वे तो बस यह दिखाते हैं कि भीतर शांति अभी अधूरी है।',
      },
    ],
  },
  'seeker-nishant': {
    name: 'निशांत',
    role: 'गृहस्थ व नौकरीपेशा व्यक्ति',
    locationLabel: 'राधा केलि कुंज प्रांगण',
    context:
      'निशांत राधा केलि कुंज के प्रांगण में हाथ जोड़कर खड़ा है। घर के खर्च, माता-पिता के स्वास्थ्य और दूसरों से तुलना के कारण उसका मन अशांत रहता है।',
    question:
      'महाराज जी, मैं ईमानदारी से परिवार के लिए दिन-रात मेहनत करता हूँ, पर अमीर रिश्तेदारों से तुलना मेरी नींद छीन लेती है और मैं चिड़चिड़ा हो जाता हूँ। गृहस्थ शांति और भक्ति में कैसे टिके?',
    choices: [
      {
        label: 'तुलना की दौड़ छोड़ें; घर की शांति, ईमानदारी की रोटी और नित्य नाम जप को ही सच्चा धन मानें।',
        maharajReply:
          'शांति किसी दूसरे के बैंक बैलेंस में नहीं मिलती, निशांत! माता-पिता की प्रेम से सेवा करो, बिना ईर्ष्या के शुद्ध आजीविका कमाओ और आते-जाते हर अवसर पर राधा नाम जप करो। संतोष साधारण घर को भी गोलोक बना देता है।',
        teachingTitle: 'गृहस्थ जीवन में संतोष',
        teachingQuote:
          'ईर्ष्या महल को भी छोटा बना देती है; संतोष सादे घर को भी प्रभु-रस से भर देता है।',
      },
      {
        label: 'दोगुनी मेहनत करके सभी रिश्तेदारों से अधिक धन कमाने की होड़ में लग जाएँ।',
        maharajReply:
          'दूसरों को दिखाने की होड़ स्वास्थ्य और परिवार का प्रेम दोनों छीन लेती है। मन में जलन पालकर नहीं, शांत निष्ठा से कर्तव्य निभाएँ।',
        teachingTitle: 'तुलना से स्वतंत्रता',
        teachingQuote:
          'जब दौड़ केवल दूसरों से बड़ा दिखने की हो, तो सुख से पहले थकान पहुँचती है।',
      },
      {
        label: 'परिवार की जिम्मेदारियों से मन समेट लें ताकि चिंता ही न सताए।',
        maharajReply:
          'अपनों के कर्तव्य से मुँह मोड़ना वैराग्य नहीं—सच्ची भक्ति मुस्कुराते हुए शांत हृदय से हर कर्तव्य निभाती है।',
        teachingTitle: 'प्रसन्नता से कर्तव्य निर्वाह',
        teachingQuote:
          'सच्चा वैराग्य कर्तव्य से चिंता हटाता है, अपनों से करुणा नहीं।',
      },
    ],
  },
  'seeker-pratibha': {
    name: 'प्रतिभा',
    role: 'छात्रा एवं युवती',
    locationLabel: 'राधा केलि कुंज बरामदा',
    context:
      'प्रतिभा राधा केलि कुंज के तुलसी आँगन के पास खड़ी हैं। परीक्षा, भविष्य, करियर और परिवार की अपेक्षाओं के डर से उनका मन घबराता रहता है।',
    question:
      'महाराज जी, जब भी मैं अपने भविष्य, करियर या विवाह की अपेक्षाओं के बारे में सोचती हूँ तो मन में डर बैठ जाता है और न पढ़ाई में ध्यान लगता है न भजन में। मन को स्थिर कैसे करूँ?',
    choices: [
      {
        label: 'कल के भय को छोड़कर आज का सच्चा परिश्रम करें और भविष्य प्रिया-प्रियतम के चरणों में सौंप दें।',
        maharajReply:
          'चिंता ने आज तक किसी का कल नहीं सँवारा, बेटी—यह केवल आज की शांति चुराती है! पूरे मन से पढ़ाई करो, माता-पिता का सम्मान करो और जब भी घबराहट हो तो राधा नाम का सहारा लो। ठाकुर जी तुम्हारा हाथ थामे हैं।',
        teachingTitle: 'निर्भय विश्वास व एकाग्रता',
        teachingQuote:
          'आज के कदम में पूरी निष्ठा रखो; कल का पन्ना शांति से प्रभु के हाथों पर छोड़ दो।',
      },
      {
        label: 'भविष्य की कोई योजना ही न बनाएँ—योजना बनाना विश्वास की कमी है।',
        maharajReply:
          'विवेक से योजना बनाना उत्तम है, केवल भयभीत होकर चिपकना दुख देता है। विश्वास पुरुषार्थ को बल देता है।',
        teachingTitle: 'विवेक और विश्वास',
        teachingQuote:
          'समर्पण के साथ शांत तैयारी बिना घबराहट के बल देती है।',
      },
      {
        label: 'हर घंटे अपनी तुलना सहपाठियों से करें ताकि डर से अधिक पढ़ाई हो।',
        maharajReply:
          'भय स्मरण शक्ति और आनंद दोनों सोख लेता है! ज्ञान व कर्तव्य के प्रेम से पढ़ें, घबराहट से नहीं।',
        teachingTitle: 'भयमुक्त अध्ययन',
        teachingQuote:
          'शांत मन स्पष्ट याद रखता है और स्थिर गति से बढ़ता है; डरा हुआ मन भटकता है।',
      },
    ],
  },
  'seeker-shushant': {
    name: 'सुशांत',
    role: 'चंचल युवा साधक',
    locationLabel: 'राधा केलि कुंज द्वार',
    context:
      'सुशांत अभी राधा केलि कुंज के द्वार से भीतर आया है। बुरी संगत में फँसने और माता-पिता की डाँट पर तुरंत क्रोधित होने से वह परेशान है।',
    question:
      'महाराज जी, मुझे माता-पिता की बातों पर बहुत जल्दी गुस्सा आ जाता है और फिर मैं गलत दोस्तों की संगत में गलत आदतों में पड़ जाता हूँ। मैं सुधरना चाहता हूँ—आज से शुरुआत कैसे करूँ?',
    choices: [
      {
        label: 'प्रतिदिन माता-पिता को प्रणाम करें, बुरी संगत का साहस से त्याग करें और नाम जप की शरण लें।',
        maharajReply:
          'बेटा, देखो कि तुम्हारी आदतें कौन बना रहा है! आज ही बुरी संगत से दूरी बनाओ, डाँट मिलने पर भी सवेरे माता-पिता के चरण स्पर्श करो और क्रोध आते ही तीन गहरी श्वास लेकर राधा नाम जपो। चरित्र तुरंत निखरने लगेगा।',
        teachingTitle: 'साहसिक परिवर्तन व सम्मान',
        teachingQuote:
          'अपनी संगत बदल लो और माता-पिता के प्रेम का आदर करो—आधा जीवन यहीं सँवर जाता है।',
      },
      {
        label: 'प्रतीक्षा करें कि जब आपके दोस्त सुधरेंगे तभी आप भी आदतें बदलेंगे।',
        maharajReply:
          'कीचड़ में खड़े रहकर पानी के साफ होने की प्रतीक्षा करोगे तो स्वयं भी मैले रहोगे। पहले स्वयं स्वच्छ भूमि पर आओ।',
        teachingTitle: 'सत्संग और संगत की रक्षा',
        teachingQuote:
          'सच्ची संगत भटके हुए मन को वैसे ही ऊपर उठाती है जैसे पवन पतंग को उठाती है।',
      },
      {
        label: 'जब भी घर में डाँट पड़े तो बिना बताए घर छोड़कर चले जाएँ।',
        maharajReply:
          'हितैषी डाँट से भागना माता-पिता के हृदय को तोड़ता है और बड़ी विपत्ति लाता है। घर में ही विनम्रता सीखो।',
        teachingTitle: 'घर में विनम्रता का अभ्यास',
        teachingQuote:
          'माता-पिता की कठोर वाणी भी कई बार हमें उन गड्ढों से बचाती है जो हमें दिखाई नहीं देते।',
      },
    ],
  },
  'seeker-jayshree': {
    name: 'जयश्री',
    role: 'कलाकार व भजन गायिका',
    locationLabel: 'राधा केलि कुंज प्रांगण',
    context:
      'जयश्री राधा केलि कुंज में अश्रुपूर्ण नेत्रों से खड़ी हैं। जिसे उन्होंने बहन मानकर भरोसा किया, उसी मित्र ने झूठ बोलकर उनका विश्वास तोड़ दिया।',
    question:
      'महाराज जी, जिस पर मैंने अपनों से भी बढ़कर भरोसा किया, उसी ने पीठ पीछे झूठ बोलकर मेरा दिल तोड़ दिया। अब भजन में बैठती हूँ तो बार-बार वही धोखा याद आता है। मैं क्षमा कैसे करूँ?',
    choices: [
      {
        label: 'आगे के लिए विवेक से मर्यादा रखें, पर हृदय से क्षमा कर दें और नाम जप से मन को स्वच्छ रखें।',
        maharajReply:
          'जयश्री, दोबारा चोट खाने के लिए आँख मूँदकर भरोसा करना ज़रूरी नहीं—विवेक से दूरी रखो—पर अपने पवित्र हृदय में घृणा मत पालो! इस पीड़ा को श्री राधा के चरणों में रख दो, सबके कल्याण की प्रार्थना करो और नाम जप से स्मृति निर्मल कर लो।',
        teachingTitle: 'विवेकपूर्ण मर्यादा के साथ क्षमा',
        teachingQuote:
          'क्षमा आपके हृदय को कल के घाव से मुक्त करती है और विवेक कल के विश्वास की रक्षा करता है।',
      },
      {
        label: 'उनके सारे रहस्य सबके सामने खोल दें ताकि उन्हें भी वैसी ही पीड़ा हो।',
        maharajReply:
          'बदला दो हृदयों को और गहरे अंधकार में बाँध देता है! किसी के छल से अपनी मर्यादा और भक्ति मैली न होने दें।',
        teachingTitle: 'प्रतिशोध से ऊपर मर्यादा',
        teachingQuote:
          'बदले की आग सबसे पहले हमारे ही शांति-मंदिर को जलाकर राख कर देती है।',
      },
      {
        label: 'संसार में फिर कभी किसी से स्नेह या विश्वास न करें।',
        maharajReply:
          'एक व्यक्ति के भटकने से पूरे संसार के प्रति कठोर हो जाना आपकी ही करुणा को सुखा देगा। सावधान चलें, पर हृदय को पत्थर न बनाएँ।',
        teachingTitle: 'सजग किंतु कोमल हृदय',
        teachingQuote:
          'अपने मन की रक्षा विवेक से करें, कटुता से नहीं।',
      },
    ],
  },
  'seeker-anand': {
    name: 'आनंद',
    role: 'दैनिक यात्री व भक्त',
    locationLabel: 'श्री राधा रानी मंदिर मार्ग',
    context:
      'आनंद काम पर जाने से पहले श्री राधा रानी मंदिर के बाहर प्रसन्न मन से खड़े हैं और दिन भर नाम जप से जुड़े रहने का उपाय पूछना चाहते हैं।',
    question:
      'महाराज जी, सुबह मंदिर की शांति में तो नाम जप सहज चलता है, पर दिन में भीड़, यात्रा और कामकाज के शोर में राधा नाम छूट जाता है। दिन भर स्मरण कैसे बना रहे?',
    choices: [
      {
        label: 'हर श्वास, कदम और दो कामों के बीच के क्षण को मौन राधा नाम से जोड़ लें।',
        maharajReply:
          'वाणी भले संसार का काम करे, आनंद, पर भीतर की श्वास तो पूरी तरह श्री राधा की ही है! प्रातः का नियम पक्का रखो और यात्रा, ट्रैफिक व प्रतीक्षा के क्षणों में मन ही मन राधा नाम गुनगुनाओ—हर मार्ग वृन्दावन बन जाएगा।',
        teachingTitle: 'श्वास-श्वास में अखंड स्मरण',
        teachingQuote:
          'भीड़भाड़ भरी सड़क पर भी राधा नाम से भीगी एक मौन श्वास अदृश्य मंदिर बन जाती है।',
      },
      {
        label: 'सप्ताह के दिनों में भूल जाएँ और केवल रविवार को दो घंटे बैठकर जप करें।',
        maharajReply:
          'भोजन हम प्रतिदिन करते हैं, केवल रविवार को नहीं! व्यस्त दिनों के छोटे-छोटे स्मरण भी हृदय को हरा-भरा रखते हैं।',
        teachingTitle: 'दैनिक निरंतरता',
        teachingQuote:
          'प्रतिदिन के सच्चे पाँच मिनट सप्ताह में एक बार के दिखावे से कहीं अधिक पोषण देते हैं।',
      },
      {
        label: 'रिटायरमेंट तक प्रतीक्षा करें, तब आराम से नाम जप प्रारंभ करेंगे।',
        maharajReply:
          'अनिश्चित कल के लिए आत्मा के खजाने को न टालो! इसी श्वास से प्रेमपूर्वक प्रारंभ कर दो।',
        teachingTitle: 'आज ही भक्ति का शुभ क्षण',
        teachingQuote:
          'केवल यही वर्तमान श्वास हमारा है—इसे आनंद से प्रियतम को अर्पित करें।',
      },
    ],
  },
};

export function getLocalizedSeekerSync(
  seeker: SeekerScenario,
  lang: LanguageCode
): SeekerScenario {
  if (lang !== 'hi') return seeker;
  const ov = SEEKER_HI_MAP[seeker.id];
  if (!ov) return seeker;
  return {
    ...seeker,
    name: ov.name,
    role: ov.role,
    locationLabel: ov.locationLabel,
    context: ov.context,
    question: ov.question,
    choices: seeker.choices.map((c, idx) => ({
      ...c,
      label: ov.choices[idx]?.label || c.label,
      maharajReply: ov.choices[idx]?.maharajReply || c.maharajReply,
      teachingTitle: ov.choices[idx]?.teachingTitle || c.teachingTitle,
      teachingQuote: ov.choices[idx]?.teachingQuote || c.teachingQuote,
    })),
  };
}

