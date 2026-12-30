export type Lang = 'en' | 'hi';

export interface DetailedStep {
  time: string;
  title: string;
  desc: string;
  crewOnly?: boolean;
}

export interface LocalizedEvent {
  id: string;
  badge: string;
  time: string;
  title: string;
  note: string;
  dressCode: string[];
  venue: string;
  address: string;
  mapsUrl: string;
  gcalUrl: string;
  icsStart: string;
  icsEnd: string;
  icsSummary: string;
  timeline: { time: string; sub: string; title: string; desc: string }[];
  detailedSchedule: DetailedStep[];
}

export interface LocalizedDay {
  id: string;
  tabLabel: string;
  pill: string;
  title: string;
  subtitle: string;
  events: LocalizedEvent[];
}

export const COPY = {
  en: {
    invocation: '|| श्री गणेशाय नमः ||',
    monogram: 'H & B',
    groomFull: 'Bhuvesh Singla',
    groomParents: 'Son of Smt. Neelam Rani & Sh. Vinod Kumar',
    brideFull: 'Harsha Aggarwal',
    brideParents: 'Daughter of Smt. Usha Devi & Sh. Banwari Lal',
    blessing: 'With the blessings of our families',
    inviteLine: 'Cordially invite you to join us in celebrating their wedding festivities',
    dateRange: '22 – 24 February 2027',
    city: 'New Delhi',
    welcomeSubtitle: 'Choose your invitation experience',
    modernTitle: '✨ Modern Interactive View',
    modernDesc: 'Intro video, silk tassel pull & foil scratch cards',
    classicTitle: '📜 Traditional Card View',
    classicDesc: 'Simple single-page booklet — best for elders',
    tabs: { cover: 'Cover' },
    floating: {
      modern: '✨ Modern',
      classic: '📜 Traditional',
      soundOn: 'Sound: ON',
      soundOff: 'Sound: OFF',
      whatsapp: 'WhatsApp',
    },
    video: {
      open: 'Open Invitation →',
      musicOn: '♪ Music: ON',
      musicTap: '♪ Tap for Music',
      skip: 'Skip Intro →',
      classic: '📜 Traditional View',
    },
    cover: {
      pullHint: '🎀 Drag & Pull Down to Reveal Date',
      releaseHint: '✨ Release Now to Reveal!',
      nudgeHint: '👇 Hold & Drag Down into the Gold Ring',
      saveTheDates: 'Save the Dates',
      days: 'Days',
      hours: 'Hours',
      mins: 'Mins',
      secs: 'Secs',
      itineraryBtn: 'View Wedding Itinerary →',
      groomRsvpLabel: "Groom's Side RSVP",
      brideRsvpLabel: "Bride's Side RSVP",
      whatsappShare: 'WhatsApp Share',
      copyInvite: 'Copy Invite',
      copied: 'Copied!',
      replayIntro: 'Replay Intro',
    },
    classic: {
      celebrationLabel: 'Wedding Celebrations',
      shareClassic: 'Share Classic Link',
      copyClassic: 'Copy Classic Link',
      linkCopied: 'Link Copied!',
      printPdf: 'Print / PDF',
      openMaps: 'Open Venue in Maps',
      addCalendar: 'Add to Calendar',
      regards: 'With Warm Regards & RSVP',
      callPrefix: 'Call',
    },
    event: {
      unveilTap: 'Tap to Unveil ✨',
      scratchTitle: '✨ Scratch Foil to Unveil ✨',
      scratchSub: 'Timings • Dress Code • Venue',
      dressCode: 'Dress Code',
      maps: 'Maps',
      gcal: 'Google Cal',
      ics: '.ics File',
      eveningGala: 'Evening Gala',
      detailedBtn: 'View Detailed Breakdown →',
      modalTitle: 'Detailed Schedule',
      crewToggleOn: 'Hide Family / Photo Run-Sheet',
      crewToggleOff: 'Show Family / Photo Run-Sheet',
      crewBadge: 'Family / Photo',
      closeModal: 'Close',
    },
  },
  hi: {
    invocation: '|| श्री गणेशाय नमः ||',
    monogram: 'H & B',
    groomFull: 'भुवेश सिंगला',
    groomParents: 'सुपुत्र श्रीमती नीलम रानी एवं श्री विनोद कुमार',
    brideFull: 'हर्षा अग्रवाल',
    brideParents: 'सुपुत्री श्रीमती उषा देवी एवं श्री बनवारी लाल',
    blessing: 'परिवारजनों के स्नेह एवं आशीर्वाद सहित',
    inviteLine: 'शुभ विवाह के मांगलिक अवसर पर सपरिवार पधारने का सादर निमंत्रण',
    dateRange: '22 – 24 फरवरी 2027',
    city: 'नई दिल्ली',
    welcomeSubtitle: 'अपनी पसंद का निमंत्रण चुनें',
    modernTitle: '✨ आधुनिक (इंटरैक्टिव) कार्ड',
    modernDesc: 'वीडियो प्रवेश, रेशमी टैसल एवं स्क्रैच कार्ड अनुभव',
    classicTitle: '📜 पारंपरिक निमंत्रण पत्र',
    classicDesc: 'सरल एवं स्पष्ट पठनीय रूप — बड़ों के लिए उपयुक्त',
    tabs: { cover: 'मुख्य पृष्ठ' },
    floating: {
      modern: '✨ आधुनिक',
      classic: '📜 पारंपरिक',
      soundOn: 'संगीत: चालू',
      soundOff: 'संगीत: बंद',
      whatsapp: 'व्हाट्सऐप',
    },
    video: {
      open: 'निमंत्रण खोलें →',
      musicOn: '♪ संगीत: चालू',
      musicTap: '♪ संगीत चलाएं',
      skip: 'आगे बढ़ें →',
      classic: '📜 पारंपरिक रूप',
    },
    cover: {
      pullHint: '🎀 तिथि देखने के लिए नीचे खींचें',
      releaseHint: '✨ अब छोड़ें!',
      nudgeHint: '👇 पकड़कर सुनहरे घेरे तक नीचे खींचें',
      saveTheDates: 'शुभ तिथियाँ',
      days: 'दिन',
      hours: 'घंटे',
      mins: 'मिनट',
      secs: 'सेकंड',
      itineraryBtn: 'विवाह कार्यक्रम देखें →',
      groomRsvpLabel: 'वर पक्ष संपर्क',
      brideRsvpLabel: 'वधू पक्ष संपर्क',
      whatsappShare: 'व्हाट्सऐप शेयर',
      copyInvite: 'लिंक कॉपी करें',
      copied: 'कॉपी हो गया!',
      replayIntro: 'वीडियो फिर देखें',
    },
    classic: {
      celebrationLabel: 'शुभ विवाह समारोह',
      shareClassic: 'पारंपरिक लिंक भेजें',
      copyClassic: 'लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हुआ!',
      printPdf: 'प्रिंट / पीडीएफ',
      openMaps: 'मैप्स में स्थान देखें',
      addCalendar: 'कैलेंडर में जोड़ें',
      regards: 'स्नेहाकांक्षी एवं संपर्क सूत्र',
      callPrefix: 'कॉल करें',
    },
    event: {
      unveilTap: 'यहाँ टैप कर देखें ✨',
      scratchTitle: '✨ विवरण देखने के लिए स्क्रैच करें ✨',
      scratchSub: 'समय • परिधान • विवाह स्थल',
      dressCode: 'परिधान (Dress Code)',
      maps: 'मैप्स',
      gcal: 'कैलेंडर',
      ics: '.ics फ़ाइल',
      eveningGala: 'संध्या समारोह',
      detailedBtn: 'पूरा समय-विवरण देखें →',
      modalTitle: 'संपूर्ण समय-विवरण',
      crewToggleOn: 'परिवार / फोटो रन-शीट छिपाएँ',
      crewToggleOff: 'परिवार / फोटो रन-शीट देखें',
      crewBadge: 'परिवार / फोटो',
      closeModal: 'बंद करें',
    },
  },
} as const;

export const DAYS_HI: LocalizedDay[] = [
  {
    id: 'day1',
    tabLabel: 'पहला दिन',
    pill: 'दिन 01 • सोमवार, 22 फरवरी 2027',
    title: 'मेहंदी एवं संगीत',
    subtitle: 'मेहंदी, खेल, जागो, नृत्य एवं प्रीतिभोज की संध्या',
    events: [
      {
        id: 'mehendi',
        badge: 'संध्या उत्सव',
        time: 'शाम 4:00 बजे से',
        title: 'मेहंदी एवं संगीत',
        note: 'मेहंदी, खेल, जागो, प्रस्तुतियाँ एवं रात्रिभोज',
        dressCode: ['भारतीय परिधान (Indian Wear)'],
        venue: 'महाराजा अग्रसेन भवन',
        address: 'फ्रेंड्स टावर, A 2B ब्लॉक, पश्चिम विहार, नई दिल्ली – 110063',
        mapsUrl: 'https://maps.app.goo.gl/bi29x7G6b6qcRyJq9?g_st=ic',
        gcalUrl:
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Bhuvesh+%26+Harsha+%E2%80%94+Mehndi+%26+Sangeet&dates=20270222T103000Z/20270222T173000Z&location=Maharaja+Agrasen+Bhawan,+Paschim+Vihar,+New+Delhi+110063',
        icsStart: '20270222T103000Z',
        icsEnd: '20270222T173000Z',
        icsSummary: 'Bhuvesh & Harsha — Mehndi & Sangeet',
        timeline: [
          { time: '4:00 PM', sub: 'से आगे', title: 'मेहंदी एवं खेल', desc: 'मेहंदी तथा पारिवारिक खेल (5:30 PM)' },
          { time: '6:30 PM', sub: 'से आगे', title: 'जागो', desc: 'पारंपरिक उत्सव एवं ढोल' },
          { time: '7:30 PM', sub: 'से आगे', title: 'नृत्य एवं प्रीतिभोज', desc: 'प्रस्तुतियाँ एवं ओपन डांस (8:30 PM)' },
        ],
        detailedSchedule: [
          { time: '4:00 PM', title: 'मेहंदी प्रारंभ', desc: 'पूरी संध्या साथ-साथ निरंतर मेहंदी' },
          { time: '5:00 – 5:30 PM', title: 'युगल फोटोशूट', desc: 'विशेष युगल फ़ोटो सत्र', crewOnly: true },
          { time: '5:30 PM', title: 'पारिवारिक खेल', desc: 'रोचक मनोरंजक खेल' },
          { time: '6:30 PM', title: 'जागो', desc: 'पारंपरिक जागो एवं ढोल' },
          { time: '7:30 PM', title: 'मंच प्रस्तुतियाँ', desc: 'परिवार एवं मित्रों द्वारा नृत्य प्रस्तुति' },
          { time: '8:30 PM+', title: 'ओपन डांस एवं रात्रिभोज', desc: 'सभी के लिए नृत्य, फोटो एवं प्रीतिभोज' },
        ],
      },
    ],
  },
  {
    id: 'day2',
    tabLabel: 'दूसरा दिन',
    pill: 'दिन 02 • मंगलवार, 23 फरवरी 2027',
    title: 'हल्दी एवं सगाई समारोह',
    subtitle: 'प्रातः हल्दी रस्म एवं संध्या भव्य समारोह',
    events: [
      {
        id: 'haldi',
        badge: 'प्रातःकालीन रस्म',
        time: 'सुबह 10:00 – दोपहर 2:00 बजे',
        title: 'हल्दी एवं बन्ने',
        note: 'शुभ हल्दी, खेल, नृत्य एवं स्नेहभोज',
        dressCode: ['नीला (Blue)', 'गुलाबी (Pink)'],
        venue: 'महाराजा अग्रसेन भवन',
        address: 'फ्रेंड्स टावर, A 2B ब्लॉक, पश्चिम विहार, नई दिल्ली – 110063',
        mapsUrl: 'https://maps.app.goo.gl/bi29x7G6b6qcRyJq9?g_st=ic',
        gcalUrl:
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Bhuvesh+%26+Harsha+%E2%80%94+Haldi+%26+Banne&dates=20270223T043000Z/20270223T083000Z&location=Maharaja+Agrasen+Bhawan,+Paschim+Vihar,+New+Delhi+110063',
        icsStart: '20270223T043000Z',
        icsEnd: '20270223T083000Z',
        icsSummary: 'Bhuvesh & Harsha — Haldi & Banne',
        timeline: [
          { time: '10:30 AM', sub: 'से आगे', title: 'हल्दी एवं बन्ने', desc: 'शुभ हल्दी एवं मांगलिक गीत' },
          { time: '11:30 AM', sub: 'से आगे', title: 'खेल एवं ओपन डांस', desc: 'खेल, नृत्य (12:30 PM) एवं स्नेहभोज' },
        ],
        detailedSchedule: [
          { time: '9:30 – 10:00 AM', title: 'युगल फोटोशूट', desc: 'हल्दी पूर्व विशेष फ़ोटो', crewOnly: true },
          { time: '10:00 AM', title: 'हल्दी उत्सव प्रारंभ', desc: 'सुबह 10:00 बजे से दोपहर 2:00 बजे तक' },
          { time: '10:30 AM', title: 'हल्दी एवं बन्ने', desc: 'हल्दी लेप एवं पुष्प वर्षा' },
          { time: '11:30 AM', title: 'खेल', desc: 'पारिवारिक मनोरंजक खेल' },
          { time: '12:30 PM+', title: 'ओपन डांस, भोजन एवं फोटो', desc: 'नृत्य, दोपहर का भोजन एवं फोटो सत्र' },
        ],
      },
      {
        id: 'ring',
        badge: 'संध्या समारोह',
        time: 'शाम 6:00 – रात्रि 12:00 बजे',
        title: 'लग्न टीका, गोद भराई एवं रिंग सेरेमनी',
        note: 'मांगलिक रस्में, रिंग सेरेमनी एवं भव्य रात्रिभोज',
        dressCode: ['इंडो-वेस्टर्न (Indo-Western)'],
        venue: 'यूफोरिया बैंक्वेट',
        address: 'F-3, मेट्रो पिलर नं. 310 के सामने, उद्योग नगर, पीरागढ़ी, दिल्ली – 110041',
        mapsUrl: 'https://maps.app.goo.gl/zygEVgPTEAQtaSb59?g_st=ic',
        gcalUrl:
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Bhuvesh+%26+Harsha+%E2%80%94+Ring+Ceremony&dates=20270223T123000Z/20270223T183000Z&location=Euphoria+Banquet,+Peeragarhi,+Delhi+110041',
        icsStart: '20270223T123000Z',
        icsEnd: '20270223T183000Z',
        icsSummary: 'Bhuvesh & Harsha — Tikka, God Bharai & Ring Ceremony',
        timeline: [
          { time: '6:00 PM', sub: 'से 8:30', title: 'टीका एवं गोद भराई', desc: 'मांगलिक पारिवारिक रस्में' },
          { time: '8:30 PM', sub: 'से 9:00', title: 'रिंग सेरेमनी', desc: 'मुद्रिका परिवर्तन समारोह' },
          { time: '9:00 PM', sub: 'से आगे', title: 'ओपन डांस एवं रात्रिभोज', desc: 'मध्यरात्रि तक नृत्य एवं भोज' },
        ],
        detailedSchedule: [
          { time: '5:30 – 6:00 PM', title: 'तैयारी एवं युगल फोटो', desc: 'अतिथि आगमन से पूर्व युगल पोर्ट्रेट', crewOnly: true },
          { time: '6:00 – 8:30 PM', title: 'लग्न टीका एवं गोद भराई', desc: 'परिवारजनों संग शुभ रस्में' },
          { time: '8:30 – 9:00 PM', title: 'रिंग सेरेमनी', desc: 'मंच पर अंगूठी रस्म' },
          { time: '9:00 PM+', title: 'ओपन डांस, फोटो एवं भोज', desc: 'रात्रि 12 बजे तक उत्सव एवं प्रीतिभोज' },
        ],
      },
    ],
  },
  {
    id: 'day3',
    tabLabel: 'तीसरा दिन',
    pill: 'दिन 03 • बुधवार, 24 फरवरी 2027',
    title: 'शुभ विवाह — पाणिग्रहण संस्कार',
    subtitle: 'भात, सेहरा बंदी, बारात, वरमाला, फेरे एवं विदाई',
    events: [
      {
        id: 'shaadi',
        badge: 'शुभ विवाह',
        time: 'सुबह 10:00 बजे से',
        title: 'शुभ विवाह — पाणिग्रहण संस्कार',
        note: 'प्रातः रस्में: महाराजा अग्रसेन भवन • बारात एवं विवाह: JMD पैलेस',
        dressCode: ['पारंपरिक शाही परिधान (Royal Ethnic)'],
        venue: 'JMD पैलेस (JMD Palace)',
        address: 'जापानी पार्क, ट्रांसपोर्ट अथॉरिटी के सामने, सेक्टर 12, रोहिणी, दिल्ली – 110085',
        mapsUrl: 'https://maps.google.com/?q=JMD+Palace+Japani+Park+Sector+12+Rohini+Delhi+110085',
        gcalUrl:
          'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Bhuvesh+%26+Harsha+%E2%80%94+Shaadi&dates=20270224T043000Z/20270225T003000Z&location=JMD+Palace,+Sector+12,+Rohini,+Delhi+110085',
        icsStart: '20270224T043000Z',
        icsEnd: '20270225T003000Z',
        icsSummary: 'Bhuvesh & Harsha — Shaadi (The Wedding Day)',
        timeline: [
          { time: '10:00 AM', sub: 'से आगे', title: 'भात एवं सेहरा बंदी', desc: 'महाराजा अग्रसेन भवन (सेहरा 1:00 PM, घुड़चढ़ी 2:30 PM)' },
          { time: '6:00 PM', sub: 'से आगे', title: 'बारात, रथ एवं रिबन कटाई', desc: 'मिलनी (5:30 PM), बारात (6:00 PM), मंच आगमन (8:00 PM)' },
          { time: '9:00 PM', sub: 'से आगे', title: 'वरमाला, भोज एवं साजन कोट', desc: 'वरमाला (9:00 PM), नृत्य व भोज, साजन कोट (12:00 AM)' },
          { time: '2:30 AM', sub: 'मुहूर्त', title: 'फेरे एवं विदाई', desc: 'फेरे (2:30 AM), चाँद व थापा (4:30 AM), विदाई (5:30 AM)' },
        ],
        detailedSchedule: [
          { time: '10:00 AM', title: 'भात / साईं', desc: 'महाराजा अग्रसेन भवन' },
          { time: '12:00 PM', title: 'तैयारी', desc: 'वर एवं परिवार तैयारी', crewOnly: true },
          { time: '1:00 PM', title: 'सेहरा बंदी एवं हार', desc: 'महाराजा अग्रसेन भवन' },
          { time: '2:30 PM', title: 'घुड़चढ़ी एवं मंदिर दर्शन', desc: 'मंदिर में देव दर्शन एवं प्रस्थान' },
          { time: '4:00 – 5:00 PM', title: 'विवाह स्थल प्रस्थान', desc: 'रोहिणी के लिए प्रस्थान', crewOnly: true },
          { time: '5:30 – 6:00 PM', title: 'असेंबली स्वागत, गोहर की लग्न एवं मिलनी', desc: 'JMD पैलेस में बारात स्वागत' },
          { time: '6:00 – 7:30 PM', title: 'बारात एवं रथ', desc: 'शाही बारात एवं नृत्य' },
          { time: '7:30 – 8:00 PM', title: 'रिबन कटाई', desc: 'द्वार स्वागत रस्म' },
          { time: '8:00 – 9:00 PM', title: 'वर-वधू मंच आगमन', desc: 'भव्य मंच प्रवेश' },
          { time: '9:00 – 9:30 PM', title: 'वरमाला', desc: 'जयमाला समारोह' },
          { time: '9:30 – 11:00 PM', title: 'फोटो, ओपन डांस एवं प्रीतिभोज', desc: 'विवाह भोज एवं उत्सव' },
          { time: '11:00 – 12:00 AM', title: 'युगल फोटोशूट', desc: 'मंच एवं विशेष फोटो सत्र', crewOnly: true },
          { time: '12:00 AM', title: 'साजन कोट', desc: 'पारिवारिक रात्रि रस्म' },
          { time: '2:30 AM', title: 'पाणिग्रहण फेरे', desc: 'पवित्र अग्नि के सात फेरे' },
          { time: '4:30 AM', title: 'चाँद एवं थापा', desc: 'मांगलिक रस्में' },
          { time: '5:30 – 6:00 AM', title: 'विदाई', desc: 'स्नेहपूर्ण विदाई' },
          { time: '7:30 AM', title: 'गुड़गांव आगमन', desc: 'गृह प्रवेश एवं स्वागत', crewOnly: true },
        ],
      },
    ],
  },
];
