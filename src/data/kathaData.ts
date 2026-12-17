import { LanguageCode } from '../types/game';

export interface KathaTrack {
  id: string;
  titles: Record<LanguageCode, string>;
  subtitles: Record<LanguageCode, string>;
  scripts: Record<LanguageCode, string>;
  focusPrompt: string;
}

export const KATHA_TRACKS: KathaTrack[] = [
  {
    id: 'katha-naam-mahima',
    titles: {
      hi: 'राधा नाम जप की अद्भुत महिमा',
      en: 'The Transformative Power of Radha Naam Jap',
      ne: 'राधा नाम जपको अद्भुत महिमा',
      ja: 'ラーダーの御名唱和がもたらす奇蹟の力',
      fr: 'La puissance transformatrice du chant de Radha',
    },
    subtitles: {
      hi: 'एकांतिक वार्तालाप · राधा केलि कुंज',
      en: 'Ekantik Vartalap · Why steady Naam Jap purifies every moment',
      ne: 'एकान्तिक वार्तालाप · नाम जपले हृदय कसरी शुद्ध पार्छ',
      ja: 'エーカーンティク対話 · 御名が心を清める理由',
      fr: 'Ekantik Vartalap · Comment le chant purifie chaque instant',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! अरे प्यारे, जो जीव निरंतर राधा नाम का जप करता है, उसके जन्म-जन्मांतर के मल और भय स्वतः धुल जाते हैं। नाम जप के लिए न किसी विशेष स्थान की प्रतीक्षा है न किसी बड़े आडंबर की—चलते, फिरते, काम करते समय भी मन से केवल राधा-राधा जपते रहो। जब नाम हृदय में उतरता है, तो क्रोध, चिंता और वासना के काँटे अपने आप जलकर प्रेम के पुष्प बन जाते हैं।',
      en: 'Radha Vallabh Shri Harivansh! Dear child, the soul that steadily chants Radha Naam gently washes away lifetimes of fear, heaviness, and restless habits. You do not need to leave your work or home to begin. While walking, working, or resting, anchor your inner breath to Radha Naam—for when the sacred Name enters the heart, every thorn of anxiety blooms into fearless peace.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! प्यारा साधक, जसले निरन्तर राधा नामको जप गर्दछ, उसका जन्म-जन्मान्तरका डर र मल स्वतः पखालिन्छन्। कामकाज गर्दै र हिँड्दै गर्दा पनि हृदयबाट राधा नाम स्मरण गरिरहनुहोस्। जब नाम हृदयमा बस्छ, क्रोध र चिन्ता स्वतः शान्ति र प्रेममा बदलिन्छन्।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！愛する魂よ、絶えずラーダーの御名を唱える者の心からは、長い年月積もった恐れや迷いが静かに洗い流されます。仕事を離れる必要はありません。歩きながらも働きながらも息に合わせて御名を唱えれば、不安の棘は恐れのない平安へと変わります。',
      fr: 'Radha Vallabh Shri Harivansh ! Cher enfant, l’âme qui chante avec constance le saint Nom de Radha purifie peu à peu ses peurs et son agitation. Nul besoin de fuir vos devoirs : en marchant ou en travaillant, reliez votre souffle à Radha Naam, et toute inquiétude se changera en paix lumineuse.',
    },
    focusPrompt:
      'Explain how continuous remembrance of Radha Naam gently washes away fear, restless habits, and inner impurity even amidst daily duties.',
  },
  {
    id: 'katha-dukh-sumiran',
    titles: {
      hi: 'कठिन समय और विपत्ति में प्रभु पर भरोसा',
      en: 'Faith & Inner Steadiness in Difficult Times',
      ne: 'कठिन समय र दुःखमा प्रभुप्रतिको भरोसा',
      ja: '苦難と試練の中での不動の信仰',
      fr: 'La foi et la sérénité dans les épreuves de la vie',
    },
    subtitles: {
      hi: 'सत्संग प्रवचन · दुख कैसे कृपा का द्वार बनता है',
      en: 'Vrindavan Satsang · Turning sorrow into deep spiritual strength',
      ne: 'वृन्दावन सत्संग · दुःख कसरी कृपाको द्वार बन्छ',
      ja: 'ヴリンダーヴァン講話 · 悲しみを霊的な力へ変える',
      fr: 'Satsang · Transformer la peine en force intérieure',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! सुनो भाई, संसार में सुख-दुख धूप और छाँव की तरह आते-जाते हैं। जब कठिन समय आए और कोई सहारा न दिखे, तब घबराकर मत भागो—जान लो कि प्रिया-प्रियतम तुम्हारा हाथ पकड़कर तुम्हें परिपक्व बना रहे हैं। विपत्ति में ही भजन की सच्ची परीक्षा होती है। धैर्य रखो, नाम जप मत छोड़ो, यही अंधकार एक दिन परम कृपा का सूर्योदय बन जाएगा।',
      en: 'Radha Vallabh Shri Harivansh! Listen lovingly—joys and hardships pass across life like sunlight and passing clouds. When difficult days arrive and nobody seems to understand, do not panic or lose heart. Trust that Priya-Priyatam is tempering your soul like pure gold. Hold fast to patience and Naam Jap; this very dark night will soon open into radiant dawn.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! सुन्नुहोस्, जीवनमा सुख र दुःख घामछाया जस्तै आउँछन् जान्छन्। कठिन समयमा कोही साथ नदिँदा पनि नआत्तिनुहोस्—प्रभुले तपाईंलाई भित्रबाट बलियो बनाउँदै हुनुहुन्छ। धैर्य र नाम जप नछोड्नुहोस्, यही अँध्यारो एक दिन कृपाको उज्यालो बिहानी बन्नेछ।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！喜びと苦しみは光と影のように巡ってきます。誰にも頼れない試練の時も慌てないでください。主があなたの魂を黄金のように鍛えておられるのです。忍耐と御名を手放さなければ、この深い夜も必ず恩寵の朝へと開かれます。',
      fr: 'Radha Vallabh Shri Harivansh ! Écoutez avec confiance : les épreuves traversent la vie comme des nuages passagers. Quand tout semble sombre, ne cédez pas au découragement ; sachez que le Divin forge votre force intérieure. Gardez patience et chantez le Nom, car cette nuit s’ouvrira bientôt sur une aube de grâce.',
    },
    focusPrompt:
      'Comfort those facing loss, failure, or loneliness, showing how tough seasons burn away illusion and draw the soul closer to Priya-Priyatam.',
  },
  {
    id: 'katha-krodh-kshama',
    titles: {
      hi: 'क्रोध पर विजय और क्षमा का आनंद',
      en: 'Conquering Anger & Finding Joy in Forgiveness',
      ne: 'क्रोधमाथि विजय र क्षमाको आनन्द',
      ja: '怒りを克服し、許しの中に安らぎを見出す',
      fr: 'Vaincre la colère et trouver la joie du pardon',
    },
    subtitles: {
      hi: 'प्रेम व करुणा · कटु वाणी से अपने हृदय की रक्षा कैसे करें',
      en: 'Ekantik Vartalap · Guarding your inner peace against harsh people',
      ne: 'एकान्तिक वार्तालाप · कटु वचनबाट मन कसरी जोगाउने',
      ja: '思いやり · 心ない言葉から内なる平和を守る',
      fr: 'Compassion · Protéger sa paix intérieure face aux paroles dures',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! अरे प्यारे, जब कोई कटु वचन कहे और भीतर क्रोध की आग भड़के, तब उसी क्षण तीन गहरी श्वास लेकर राधा नाम बोल दो। दूसरे की गलती पर क्रोध करके हम अपनी ही वर्षों की साधना और शांति जला बैठते हैं। क्षमा करने वाला छोटा नहीं होता—क्षमा ही साधक के हृदय को हल्का, कोमल और आनंद से भरपूर बना देती है।',
      en: 'Radha Vallabh Shri Harivansh! Dear soul, whenever someone speaks harshly and anger rises inside your chest, pause for three quiet breaths and chant Radha Naam first. Returning bitterness with bitterness only burns your own peace to ashes. Forgiveness never makes you weak—it empties poison from your heart and restores pure Vrindavan sweetness.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! प्यारा, जब कसैले कठोर वचन बोल्छ र भित्र क्रोध जाग्छ, त्यही क्षण तीन गहिरो सास फेरेर राधा नाम लिनुहोस्। अर्काको गल्तीमा रिसाएर हामी आफ्नै शान्ति जलाउँछौँ। क्षमा गर्ने व्यक्ति कहिल्यै सानो हुँदैन—क्षमा नै हृदयलाई शीतल र आनन्दमय बनाउने शक्ति हो।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！心ない言葉に怒りが湧き上がったなら、その瞬間に三度深く息をしてラーダーの御名を唱えてください。怒りに怒りで返せば、まず自分自身の平安が焼けてしまいます。許すことは弱さではなく、心を清らかな喜びに満たす最高の力です。',
      fr: 'Radha Vallabh Shri Harivansh ! Dès que des paroles dures allument la colère en vous, respirez profondément et murmurez Radha Naam. Répondre à l’amertume par la colère brûle d’abord votre propre paix. Pardonner n’est jamais une faiblesse : c’est la liberté qui rend au cœur toute sa douceur.',
    },
    focusPrompt:
      'Teach how forgiving others frees our own heart from burning, and how to remain gentle yet firm when provoked.',
  },
  {
    id: 'katha-yuva-sanyam',
    titles: {
      hi: 'युवा जीवन, संयम और चरित्र निर्माण',
      en: 'Youth, Self-Mastery & Rising After Mistakes',
      ne: 'युवा शक्ति, संयम र गल्तीपछि पुनः उठ्ने बल',
      ja: '若さ・克己心・過ちから立ち上がる力',
      fr: 'Jeunesse, maîtrise de soi et se relever sans désespoir',
    },
    subtitles: {
      hi: 'युवा मार्गदर्शन · आत्मग्लानि छोड़कर नया आरंभ करें',
      en: 'Youth Discourse · Overcoming distraction without self-hatred',
      ne: 'युवा मार्गदर्शन · आत्मग्लानि छोडी नयाँ सुरुवात गर्नुहोस्',
      ja: '若者への教え · 自己嫌悪を捨てて前へ進む',
      fr: 'Discours aux jeunes · Surmonter les distractions sans honte',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! मेरे युवा भाइयों और बहनों, यदि मन की चंचलता से कभी कोई भूल हो भी जाए, तो आत्मग्लानि में डूबकर हार मत मानो! बुरी संगत और व्यर्थ मोबाइल से नेत्रों की रक्षा करो, सवेरे जल्दी उठकर माता-पिता को प्रणाम करो और फिर उत्साह से नाम जप में लग जाओ। जवानी का संयम ही पूरे जीवन का तेज और निर्भय बल बनता है।',
      en: 'Radha Vallabh Shri Harivansh! To all dear youth listening—never fall into self-hatred if you stumble along the path! Stand right back up with courage, leave unhealthy company and midnight distractions behind, bow warmly to your parents every morning, and guard your eyes. Youthful self-discipline becomes fearless strength for your entire life.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! मेरा युवा भाइबहिनीहरू, यदि कहिल्यै मन चञ्चल भएर गल्ती भए पनि आत्मग्लानिमा नडुब्नुहोस्! खराब संगत र व्यर्थको मोबाइल त्याग्नुहोस्, बिहान आमाबुबालाई प्रणाम गर्नुहोस् र उत्साहका साथ नाम जप र अध्ययनमा लाग्नुहोस्। युवावस्थाको संयम नै जीवनभरको तेज र शक्ति बन्छ।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！若い皆さん、たとえ一度つまずいても決して自己嫌悪に陥らないでください。良くない交わりと夜の誘惑を離れ、毎朝ご両親に感謝し、清らかな習慣と御名唱和を続けましょう。若き日の克己心こそ一生を支える光となります。',
      fr: 'Radha Vallabh Shri Harivansh ! Chers jeunes, si vous trébuchez un jour, ne sombrez jamais dans la honte ! Relevez-vous aussitôt avec courage, éloignez les mauvaises compagnies, honorez vos parents chaque matin et reprenez le chant du Nom. La maîtrise de la jeunesse devient la force lumineuse de toute une vie.',
    },
    focusPrompt:
      'Inspire young seekers to protect their energy, keep noble company, and never fall into despair if they slip—just get right back up with Naam Jap.',
  },
  {
    id: 'katha-grihastha-bhakti',
    titles: {
      hi: 'गृहस्थ जीवन व नौकरी में सच्ची भक्ति',
      en: 'Living Devotion Inside Family & Honest Work',
      ne: 'गृहस्थ जीवन र कामकाजमा सच्चा भक्ति',
      ja: '家庭と誠実な仕事の中に生きる信仰',
      fr: 'Vivre la dévotion au cœur de la famille et du travail',
    },
    subtitles: {
      hi: 'परिवार व सेवा · कर्तव्य ही प्रभु पूजा कैसे बने',
      en: 'Householder Satsang · Serving family and working honestly as worship',
      ne: 'गृहस्थ सत्संग · कर्तव्यलाई नै प्रभु सेवा बनाउनुहोस्',
      ja: '家庭の教え · 日々の務めを神への奉仕にする',
      fr: 'Vie de famille · Offrir son devoir quotidien comme une prière',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! गृहस्थ भक्ति के लिए घर-परिवार छोड़ने की आवश्यकता नहीं है। अपनी आजीविका पूरी ईमानदारी से कमाओ—किसी का हक मत मारो—और घर में बुज़ुर्गों, जीवनसाथी व बच्चों की सेवा साक्षात् श्रीकृष्ण की सेवा समझकर करो। जब कर्तव्य बिना प्रशंसा की चाह और राधा नाम के साथ किया जाता है, तब घर ही वृन्दावन धाम बन जाता है।',
      en: 'Radha Vallabh Shri Harivansh! You do not need to leave your household to walk the highest path of bhakti. Earn your livelihood with spotless honesty, serve your parents and family lovingly without demanding applause, and keep Radha Naam alive between your daily chores. Honest duty done with love turns your own home into Vrindavan.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! सच्चा भक्तिको लागि घरपरिवार छोड्न आवश्यक छैन। आफ्नो कामकाज पूर्ण इमानदारीका साथ गर्नुहोस् र परिवार तथा वृद्धजनको सेवालाई प्रभुको सेवा सम्झेर निभाउनुहोस्। प्रशंसाको आशा नराखी नाम जपसँग गरिएको कर्तव्यले आफ्नै घरलाई वृन्दावन बनाउँछ।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！深い信仰のために家庭を捨てる必要はありません。誠実な仕事で生計を立て、見返りを求めず家族とご両親に仕え、日々の務めの合間にラーダーの御名を唱えましょう。愛と誠実さがあれば、ご家庭そのものがヴリンダーヴァンになります。',
      fr: 'Radha Vallabh Shri Harivansh ! Nul besoin de quitter votre foyer pour vivre une haute dévotion. Gagnez votre vie avec une droiture sans tache, servez vos proches avec tendresse sans attendre de louanges, et unissez chaque tâche au chant de Radha : votre foyer deviendra alors un véritable Vrindavan.',
    },
    focusPrompt:
      'Show householders that leaving home is not needed for God-realization; pure honesty at work and loving care without demanding applause turns home into Vrindavan.',
  },
  {
    id: 'katha-ahamkara-tyag',
    titles: {
      hi: 'विनम्रता का रस और अहंकार का त्याग',
      en: 'Sweetness of Humility & Surrendering Ego',
      ne: 'विनम्रताको रस र अहंकारको त्याग',
      ja: '謙虚さの甘露とエゴの手放し',
      fr: 'La douceur de l’humilité et le lâcher-prise de l’ego',
    },
    subtitles: {
      hi: 'भक्ति मार्ग · छोटा बनकर प्रभु की गोद में कैसे बैठें',
      en: 'Bhakti Marg · Why ego blocks grace and humility opens every door',
      ne: 'भक्ति मार्ग · विनम्रताले कसरी कृपाको ढोका खोल्छ',
      ja: 'バクティの道 · 謙虚さが恩寵の扉を開く',
      fr: 'Voie de la dévotion · Pourquoi l’humilité attire la grâce',
    },
    scripts: {
      hi: 'श्री राधा वल्लभ श्री हरिवंश! प्यारे, अहंकार एक ऐसी दीवार है जो हमें प्रभु की कृपा का अनुभव नहीं होने देती। जैसे वर्षा का जल ऊँचे पहाड़ पर नहीं ठहरता बल्कि नीचे की ओर बहता है, वैसे ही प्रभु की करुणा उसी विनम्र हृदय में भरती है जो सबका आदर करता है। स्वयं को सबसे छोटा सेवक मानकर नाम जप करो, देखो हृदय कैसे आनंद से नाच उठेगा।',
      en: 'Radha Vallabh Shri Harivansh! Dear child, pride is a hard wall that blocks the sweet rain of grace. Just as rainwater never gathers on rigid mountaintops but fills humble valleys below, divine mercy flows naturally into the heart that bows before every living being. Walk as a gentle servant, chant Radha Naam, and taste effortless joy.',
      ne: 'श्री राधा वल्लभ श्री हरिवंश! प्यारा, अहंकार त्यो पर्खाल हो जसले हामीलाई प्रभुको कृपा अनुभव गर्न दिँदैन। जसरी वर्षाको पानी अग्लो पहाडमा अडिँदैन तर होचो भूमिमा भरिन्छ, त्यसैगरी प्रभुको करुणा विनम्र हृदयमा मात्र बर्सन्छ। सबैको सम्मान गर्दै नाम जप गर्नुहोस्।',
      ja: 'ラーダー・ヴァッラブ・シュリー・ハリヴァンシュ！エゴは神の恩寵を遮る壁です。雨水が険しい山頂に留まらず低い谷を潤すように、神の慈悲はすべての存在を敬う謙虚な心に流れ込みます。誇りを手放し、柔和な心で御名を唱えれば、深い喜びが内側から湧き上がります。',
      fr: 'Radha Vallabh Shri Harivansh ! L’orgueil est un mur qui empêche le cœur de goûter la grâce. Comme l’eau de pluie ne s’arrête pas sur les sommets mais remplit les vallées humbles, la miséricorde divine coule vers celui qui s’incline avec respect devant chaque être et chante Radha Naam.',
    },
    focusPrompt:
      'Explain tenderly how pride dries up spiritual sweetness, while bowing softly before all beings fills the heart with effortless Vrindavan joy.',
  },
];
