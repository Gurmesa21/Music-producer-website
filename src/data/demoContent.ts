import { Locale, LocalizedText, SiteContent } from '../types/content';
import { envConfig } from '../lib/env';

export const ASSETS = {
  controlRoom: '/assets/aistudio/studio-control-room_7684bee2.webp',
  producerPortrait: '/assets/aistudio/producer-portrait_ee45b03e.webp',
  vocalistSession: '/assets/aistudio/vocalist-session_9b24f78a.webp',
  krarFusion: '/assets/aistudio/krar-fusion-session_8bc6a34d.webp',
  audioAfterglow: '/assets/aistudio/addis-afterglow-demo_f13868dc.mp3',
  audioBlueNile: '/assets/aistudio/blue-nile-pulse-demo_902d4804.mp3',
  audioBoleLights: '/assets/aistudio/bole-lights-demo_58820074.mp3',
} as const;

export function t(value: LocalizedText | string | undefined, locale: Locale): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[locale] || value.en || '';
}

export const demoContent: SiteContent = {
  demoOnly: true,
  source: 'demo',
  brand: {
    name: envConfig.studioName,
    tagline: {
      en: 'Rooted in Ethiopian rhythm. Shaped for the world.',
      am: 'ከኢትዮጵያ ምት ሥር የተነሳ፤ ለዓለም የተቀረጸ ድምፅ።',
      om: 'Rit hii Itoophiyaa irraa kaanee, sagalee addunyaaf qopheessina.',
    },
    heroHeadline: {
      en: 'Your sound, shaped with intention.',
      am: 'ድምፅዎን በዓላማ እንቀርጻለን።',
      om: 'Sagalee keessan kaayyoo fi ogummaan bocna.',
    },
    heroBody: {
      en: 'A creative home for recording, production, mixing and mastering in Addis Ababa.',
      am: 'በአዲስ አበባ ለቀረጻ፣ ለሙዚቃ ፕሮዳክሽን፣ ለሚክሲንግ እና ለማስተሪንግ የተዘጋጀ የፈጠራ ቦታ።',
      om: 'Addis Ababa keessatti bakka waraabbii, oomisha muuziqaa, makiingii fi masteringii irratti xiyyeeffatu.',
    },
    location: {
      label: 'Bole area, Addis Ababa, Ethiopia',
      city: 'Addis Ababa',
      country: 'Ethiopia',
      timezone: 'Africa/Addis_Ababa',
    },
    contact: {
      email: envConfig.contactEmail,
      whatsappE164: envConfig.whatsappNumber,
      note: 'Demo contact details — update via Cloudflare Pages environment variables or Sanity CMS before launch.',
    },
    socials: {
      instagram: envConfig.socials.instagram,
      youtube: envConfig.socials.youtube,
      tiktok: envConfig.socials.tiktok,
      spotify: envConfig.socials.spotify,
      soundcloud: envConfig.socials.soundcloud,
    },
  },
  navigation: [
    { key: 'studio', en: 'Studio', am: 'ስቱዲዮ', om: 'Istuudiyoo' },
    { key: 'services', en: 'Services', am: 'አገልግሎቶች', om: 'Tajaajiloota' },
    { key: 'work', en: 'Work', am: 'ሥራዎች', om: 'Hojiiwwan' },
    { key: 'artists', en: 'Artists', am: 'አርቲስቶች', om: 'Artistoota' },
    { key: 'journal', en: 'Journal', am: 'ጽሑፎች', om: 'Barruulee' },
    { key: 'contact', en: 'Contact', am: 'ያግኙን', om: 'Nu Quunnamaa' },
  ],
  cta: {
    book: { en: 'Book a Session', am: 'ቀጠሮ ይያዙ', om: "Yeroo Galmaa'aa" },
    listen: {
      en: 'Listen to Selected Work',
      am: 'የተመረጡ ሥራዎችን ያዳምጡ',
      om: 'Hojii Filataman Dhaggeeffadhaa',
    },
    explore: { en: 'Explore Services', am: 'አገልግሎቶችን ይመልከቱ', om: 'Tajaajiloota Ilaalaa' },
  },
  services: [
    {
      slug: 'full-production',
      title: {
        en: 'Full Song Production',
        am: 'ሙሉ የዘፈን ፕሮዳክሽን',
        om: 'Oomisha Guutuu Sirbaa',
      },
      description: {
        en: 'From the first idea to the final master, shape a complete track with arrangement, sound selection and production direction.',
        am: 'ከመጀመሪያው ሀሳብ እስከ የመጨረሻ ማስተር ድረስ የዝግጅት፣ የድምፅ ምርጫ እና የፕሮዳክሽን አቅጣጫ ያካተተ ሥራ።',
        om: "Yaada jalqabaa irraa hanga master xumuraatti qindaa'ina, filannoo sagalee fi kallattii oomishaa wajjin sirba guutuu ijaaraa.",
      },
      deliverables: [
        {
          en: 'Pre-production consultation & sonic references',
          am: 'የቅድመ-ፕሮዳክሽን ምክክር እና የድምፅ ማጣቀሻዎች',
          om: 'Marii duraa fi fakkeenya sagalee',
        },
        {
          en: 'Custom arrangement, instrumentation & tracking',
          am: 'ብጁ ዝግጅት፣ የመሣሪያ ምርጫ እና ቀረጻ',
          om: "Qindaa'ina addaa, meeshaalee fi waraabbii",
        },
        {
          en: 'Two structured revision rounds before final delivery',
          am: 'ከመጨረሻው አቅርቦት በፊት ሁለት የማሻሻያ ዙሮች',
          om: 'Osoo hin xumuramin marsaa sirreeffamaa lama',
        },
      ],
      image: ASSETS.controlRoom,
      featured: true,
    },
    {
      slug: 'recording',
      title: {
        en: 'Vocal & Instrument Recording',
        am: 'የድምፅና የመሣሪያ ቀረጻ',
        om: 'Waraabbii Sagalee fi Meeshaalee',
      },
      description: {
        en: 'Focused recording sessions for lead vocals, harmonies, acoustic instruments and live performers.',
        am: 'ለዋና ድምፅ፣ ለሃርሞኒ፣ ለአኮስቲክ መሣሪያዎች እና ለቀጥታ ተዋናዮች የተዘጋጁ የቀረጻ ክፍለ ጊዜዎች።',
        om: 'Sagalee duraa, harmony, meeshaalee acoustic fi taphattoota kallattiif yeroo waraabbii xiyyeeffannoo qabu.',
      },
      deliverables: [
        {
          en: 'Acoustically treated vocal & live tracking space',
          am: 'ለድምፅ ቀረጻ የተስተካከለ ጸጥተኛ ክፍል',
          om: 'Bakka waraabbii sagalee fi meeshaalee qulqulluu',
        },
        {
          en: 'Guided take coaching, comping & timing cleanup',
          am: 'የአፈጻጸም መመሪያ፣ ምርጥ ቴክ ምርጫ እና ማስተካከያ',
          om: 'Qajeelfama yeroo waraabbii fi filannoo take gaarii',
        },
        {
          en: 'Organized 24-bit session stems ready for mixing',
          am: 'ለሚክሲንግ የተደራጁ 24-ቢት ስቴሞች',
          om: 'Faayila 24-bit qindaa’e kan makiingiif qophaa’e',
        },
      ],
      image: ASSETS.vocalistSession,
      featured: true,
    },
    {
      slug: 'beat-production',
      title: {
        en: 'Beat & Instrumental Production',
        am: 'ቢትና ኢንስትሩመንታል ፕሮዳክሽን',
        om: 'Oomisha Beat fi Instrumental',
      },
      description: {
        en: 'Custom rhythm, bass, melody and arrangement built around the artist’s voice and creative direction.',
        am: 'በአርቲስቱ ድምፅና የፈጠራ አቅጣጫ ላይ የተመሠረተ ብጁ ሪትም፣ ቤዝ፣ ሜሎዲ እና ዝግጅት።',
        om: "Sagalee fi kallattii kalaqaa artistii irratti hundaa'uun rhythm, bass, melody fi qindaa'ina addaa.",
      },
      deliverables: [
        {
          en: 'Original groove built for Afro-fusion, pop, hip-hop or soul',
          am: 'ለአፍሮ-ፊውዥን፣ ፖፕ፣ ሂፕ-ሆፕ ወይም ሶል ኦሪጅናል ሪትም',
          om: 'Rhythm haaraa Afro-fusion, pop, hip-hop yookaan soulif',
        },
        {
          en: 'Stereo playback mix plus optional tracked-out stems',
          am: 'ስቴሪዮ ሚክስ እና በፍላጎት የተከፋፈሉ ስቴሞች',
          om: 'Mix stereo fi yoo barbaachise stems adda bahaniin',
        },
        {
          en: 'Clear usage scope agreed in writing before release',
          am: 'ከመለቀቁ በፊት በጽሑፍ የተስማማ የአጠቃቀም ወሰን',
          om: 'Waliigaltee ifaa itti fayyadamaa barreeffamaan',
        },
      ],
      image: ASSETS.producerPortrait,
      featured: true,
    },
    {
      slug: 'mixing-mastering',
      title: {
        en: 'Mixing & Mastering',
        am: 'ሚክሲንግና ማስተሪንግ',
        om: 'Makiingii fi Masteringii',
      },
      description: {
        en: 'Bring clarity, balance, depth and release-ready consistency to your finished production.',
        am: 'ለተጠናቀቀ ፕሮዳክሽን ግልጽነት፣ ሚዛን፣ ጥልቀት እና ለማቅረብ የተዘጋጀ የድምፅ ቋሚነት ያምጡ።',
        om: "Oomisha keessaniif iftoomina, madaallii, gadi-fageenya fi qulqullina gadhiifamuuf qophaa'e kennaa.",
      },
      deliverables: [
        {
          en: 'Balanced tonal shaping, stereo width & dynamic control',
          am: 'የተመጣጠነ ቶን፣ ስቴሪዮ ስፋት እና ዳይናሚክ ቁጥጥር',
          om: 'Madaallii sagalee, bal’ina stereo fi too’annoo humnaa',
        },
        {
          en: 'Streaming, broadcast & performance-ready master files',
          am: 'ለስትሪሚንግ፣ ሬዲዮ እና መድረክ የተዘጋጁ ማስተር ፋይሎች',
          om: 'Faayiloota master streaming, raadiyoo fi waltajjiif qophaa’an',
        },
        {
          en: 'Instrumental, acapella & show-track versions on request',
          am: 'በጥያቄ ኢንስትሩመንታል፣ አካፔላ እና የመድረክ ቅጂዎች',
          om: 'Gaaffiidhaan instrumental, acapella fi version waltajjii',
        },
      ],
      image: ASSETS.controlRoom,
      featured: true,
    },
    {
      slug: 'composition-arrangement',
      title: {
        en: 'Composition & Arrangement',
        am: 'ዜማና የሙዚቃ ዝግጅት',
        om: 'Sirba Uumuu fi Qindeessuu',
      },
      description: {
        en: 'Develop melodies, harmony and instrumentation with space for contemporary and traditional sounds to meet.',
        am: 'ዘመናዊና ባህላዊ ድምፆች እንዲገናኙ ቦታ በመስጠት ዜማ፣ ሃርሞኒ እና የመሣሪያ ዝግጅትን ማዳበር።',
        om: 'Melody, harmony fi meeshaalee muuziqaa ammayyaa fi aadaa walitti fiduun guddisaa.',
      },
      deliverables: [
        {
          en: 'Integration of krar, masinko, percussion & contemporary keys',
          am: 'ክራር፣ ማሲንቆ፣ ከበሮ እና ዘመናዊ ኪቦርድ ውህደት',
          om: 'Walitti fidiinsa krar, masinko, kebero fi meeshaalee ammayyaa',
        },
        {
          en: 'Chord progressions, structure & live band charts',
          am: 'ኮርድ ፕሮግሬሽን፣ መዋቅር እና የባንድ ኖታዎች',
          om: 'Caasaa muuziqaa, chord fi qajeelfama bandii',
        },
        {
          en: 'Songwriting collaboration suited to Amharic, Oromo & English',
          am: 'ለአማርኛ፣ ኦሮምኛ እና እንግሊዝኛ የሚስማማ የዘፈን ጽሑፍ ትብብር',
          om: 'Waliin hojjechuu barreeffama Afaan Amaaraa, Oromoo fi Ingilizii',
        },
      ],
      image: ASSETS.krarFusion,
      featured: false,
    },
    {
      slug: 'audio-post',
      title: {
        en: 'Podcast & Audio Post',
        am: 'ፖድካስትና የድምፅ ፖስት ፕሮዳክሽን',
        om: 'Podcast fi Audio Post',
      },
      description: {
        en: 'Voice recording, clean-up, editing and delivery for podcasts, interviews, film and branded content.',
        am: 'ለፖድካስት፣ ቃለ መጠይቅ፣ ፊልም እና የብራንድ ይዘት የድምፅ ቀረጻ፣ ማጽዳት፣ ኤዲቲንግ እና ማቅረብ።',
        om: 'Podcast, interview, film fi qabiyyee brandiif waraabbii sagalee, qulqulleessuu, gulaaluu fi dhiyeessuu.',
      },
      deliverables: [
        {
          en: 'Clean multi-voice recording and noise reduction',
          am: 'ንጹህ የብዙ-ድምፅ ቀረጻ እና የድምፅ ጫጫታ ማጥፋት',
          om: 'Waraabbii sagalee qulqulluu fi hir’isa wacaa',
        },
        {
          en: 'Pacing edits, intro/outro beds & dialogue leveling',
          am: 'ፍጥነት ማስተካከል፣ መግቢያ/መውጫ ሙዚቃ እና የድምፅ ሚዛን',
          om: 'Gulaallii yeroo, muuziqaa seensaa fi madaallii haasaa',
        },
        {
          en: 'Loudness-consistent WAV & MP3 episode masters',
          am: 'የተመጣጠነ ድምፅ ያላቸው WAV እና MP3 ፋይሎች',
          om: 'Faayila WAV fi MP3 loudness madaalawaa qabu',
        },
      ],
      image: ASSETS.producerPortrait,
      featured: false,
    },
  ],
  projects: [
    {
      slug: 'addis-afterglow',
      title: 'Addis Afterglow',
      artist: 'Liya Nuru',
      artistSlug: 'liya-nuru',
      genre: 'Ethio-soul / Afro-fusion',
      year: 2026,
      services: ['Full Song Production', 'Mixing & Mastering'],
      credits: 'Production, arrangement, recording, mix — demo credits only',
      description: {
        en: 'A warm late-night blend of contemporary soul textures and Ethiopian melodic phrasing.',
        am: 'የዘመናዊ ሶል ድምፆችን ከኢትዮጵያዊ የዜማ አቀራረብ ጋር የሚያጣምር ምሳሌያዊ ፕሮጀክት።',
        om: 'Pirojektii fakkeenyaa kun sagalee soul ammayyaa fi akkaataa melody Itoophiyaa walitti makaa.',
      },
      brief: {
        en: 'Conceived as a late-evening studio study balancing intimate vocal presence with soft analog-inspired warmth and subtle rhythmic pulse. Replace this demo story with verified release notes in Sanity CMS.',
        am: 'ይህ ምሳሌያዊ ፕሮጀክት የቅርብ ድምፅን ከሞቀ የስቱዲዮ ድምፅ ጋር እንዴት ማዋሃድ እንደሚቻል ያሳያል።',
        om: 'Pirojektiin fakkeenyaa kun haala sagalee dhihoo fi rhythm laafaa walitti makuu agarsiisa.',
      },
      cover: ASSETS.controlRoom,
      audio: ASSETS.audioAfterglow,
      durationHint: '0:09',
      demo: true,
    },
    {
      slug: 'blue-nile-pulse',
      title: 'Blue Nile Pulse',
      artist: 'Mahi & The Strings',
      artistSlug: 'mahi-strings',
      genre: 'Acoustic fusion',
      year: 2026,
      services: ['Vocal & Instrument Recording', 'Composition & Arrangement'],
      credits: 'Arrangement, live tracking — demo credits only',
      description: {
        en: 'A small ensemble concept pairing acoustic string colours with an understated modern rhythm section.',
        am: 'የአኮስቲክ የሕብረቃላት ድምፆችን ከዘመናዊ ሪትም ጋር የሚያጣምር የቡድን ሙዚቃ ምሳሌ።',
        om: 'Fakkeenyi garee xiqqaa kun sagalee meeshaalee acoustic fi rhythm ammayyaa walitti fida.',
      },
      brief: {
        en: 'Built around organic plucked string resonance supported by understated percussion and wide room imaging. Demonstrates live acoustic tracking and arrangement capabilities.',
        am: 'የተፈጥሮ የገመድ መሣሪያ ድምፅን ከዘመናዊ ሪትም ጋር በማጣመር የቀጥታ ቀረጻ አቅምን ያሳያል።',
        om: 'Sagalee uumamaa meeshaalee string fi rhythm ammayyaa walitti fiduun dandeettii waraabbii kallattii agarsiisa.',
      },
      cover: ASSETS.krarFusion,
      audio: ASSETS.audioBlueNile,
      durationHint: '0:10',
      demo: true,
    },
    {
      slug: 'bole-lights',
      title: 'Bole Lights',
      artist: 'Tena Vibe',
      artistSlug: 'tena-vibe',
      genre: 'Afro-pop / dance',
      year: 2025,
      services: ['Beat & Instrumental Production', 'Mixing & Mastering'],
      credits: 'Beat production, mix — demo credits only',
      description: {
        en: 'A bright, club-ready production concept built for movement, melody and a strong low end.',
        am: 'ለዳንስ፣ ለዜማ እና ለጠንካራ ቤዝ የተዘጋጀ ደማቅ የዳንስ ፕሮዳክሽን ምሳሌ።',
        om: 'Fakkeenyi oomisha shubbisaa kun sochii, melody fi bass cimaa irratti xiyyeeffata.',
      },
      brief: {
        en: 'Structured around a tight low-end pocket, bright percussive accents and clear vocal headroom ready for contemporary dancefloors and streaming playlists.',
        am: 'ለዘመናዊ ዳንስ እና ስትሪሚንግ የተዘጋጀ ጠንካራ ቤዝ እና ግልጽ ድምፅ ያለው ፕሮዳክሽን ምሳሌ።',
        om: 'Bass cimaa fi iftoomina sagalee streaming fi waltajjii shubbisaaf qophaa’e agarsiisa.',
      },
      cover: ASSETS.vocalistSession,
      audio: ASSETS.audioBoleLights,
      durationHint: '0:09',
      demo: true,
    },
  ],
  artists: [
    {
      slug: 'liya-nuru',
      name: 'Liya Nuru',
      role: {
        en: 'Vocalist & songwriter',
        am: 'ድምፃዊት እና የዘፈን ጸሐፊ',
        om: 'Weellistuu fi barreessituu sirbaa',
      },
      genres: ['Ethio-soul', 'Afro-fusion'],
      portrait: ASSETS.vocalistSession,
      bio: {
        en: 'A fictional demo vocalist exploring intimate songwriting and contemporary Ethiopian soul.',
        am: 'የቅርብ የዘፈን ጽሑፍንና ዘመናዊ ኢትዮጵያዊ ሶልን የምትመረምር ምሳሌያዊ ድምፃዊት።',
        om: 'Fakkeenyaaf, weellistuu barreessituu sirbaa kan soul Itoophiyaa ammayyaa qorattu.',
      },
      releaseSlugs: ['addis-afterglow'],
      demo: true,
    },
    {
      slug: 'mahi-strings',
      name: 'Mahi & The Strings',
      role: {
        en: 'Acoustic ensemble',
        am: 'የአኮስቲክ ሙዚቃ ቡድን',
        om: 'Garee muuziqaa acoustic',
      },
      genres: ['Acoustic fusion', 'Traditional-modern'],
      portrait: ASSETS.krarFusion,
      bio: {
        en: 'A fictional ensemble concept connecting acoustic string instruments with modern production.',
        am: 'አኮስቲክ የገመድ መሣሪያዎችን ከዘመናዊ ፕሮዳክሽን ጋር የሚያገናኝ ምሳሌያዊ ቡድን።',
        om: 'Garee fakkeenyaa meeshaalee string acoustic fi oomisha ammayyaa walitti hidhu.',
      },
      releaseSlugs: ['blue-nile-pulse'],
      demo: true,
    },
    {
      slug: 'tena-vibe',
      name: 'Tena Vibe',
      role: {
        en: 'Producer & DJ',
        am: 'ፕሮዲዩሰር እና ዲጄ',
        om: 'Oomishtuu fi DJ',
      },
      genres: ['Afro-pop', 'Dance'],
      portrait: ASSETS.producerPortrait,
      bio: {
        en: 'A fictional producer persona focused on rhythm-led pop and club-ready arrangements.',
        am: 'በሪትም ላይ የተመሠረተ ፖፕና ለክለብ የተዘጋጀ ዝግጅት ላይ የሚያተኩር ምሳሌያዊ ፕሮዲዩሰር።',
        om: "Fakkeenya oomishtuu rhythm irratti hundaa'e pop fi qindaa'ina club irratti xiyyeeffatu.",
      },
      releaseSlugs: ['bole-lights'],
      demo: true,
    },
  ],
  testimonials: [
    {
      id: 'demo-a',
      name: 'Demo Artist A',
      role: 'Independent vocalist',
      quote: {
        en: 'The session felt focused, collaborative and clear from the first conversation.',
        am: 'ከመጀመሪያው ውይይት ጀምሮ ክፍለ ጊዜው ትኩረት ያለው፣ ተባባሪ እና ግልጽ ነበር።',
        om: 'Yeroon waraabbii jalqabaa irraa kaasee xiyyeeffannoo, waliin hojjechuu fi iftoomina qaba ture.',
      },
      verified: false,
      demo: true,
    },
    {
      id: 'demo-b',
      name: 'Demo Artist B',
      role: 'Songwriter',
      quote: {
        en: 'The production kept the identity of the song while making every element feel intentional.',
        am: 'ፕሮዳክሽኑ የዘፈኑን ማንነት ጠብቆ እያንዳንዱን ክፍል በዓላማ እንዲሰማ አድርጎታል።',
        om: 'Oomishni eenyummaa sirbaa eeguudhaan qaama hunda kaayyoo qabu taasise.',
      },
      verified: false,
      demo: true,
    },
  ],
  faqs: [
    {
      id: 'first-session',
      question: {
        en: 'What should I bring to my first session?',
        am: 'ለመጀመሪያ ቀጠሮዬ ምን ማምጣት አለብኝ?',
        om: 'Yeroo jalqabaa koo maal fiduu qaba?',
      },
      answer: {
        en: 'Bring a reference track, your lyrics or arrangement notes, and any demo recordings you already have. We will confirm any additional preparation after your enquiry.',
        am: 'የማጣቀሻ ዘፈን፣ ግጥሞችዎን ወይም የዝግጅት ማስታወሻዎችን እና ያሉዎትን ዴሞ ቀረጻዎች ይዘው ይምጡ። ተጨማሪ ዝግጅት ካስፈለገ ከጥያቄዎ በኋላ እናሳውቃለን።',
        om: 'Faaruu fakkeenyaa, barruu sirbaa yookaan yaada qindaa’inaa, fi waraabbii demo qabdan fidaa. Qophii dabalataa yoo barbaachise erga nu quunnamtanii booda isin beeksifna.',
      },
    },
    {
      id: 'own-beat',
      question: {
        en: 'Can I bring my own instrumental or beat?',
        am: 'የራሴን ኢንስትሩመንታል ወይም ቢት ማምጣት እችላለሁ?',
        om: "Instrumental yookaan beat mataa koo fiduu nan danda'aa?",
      },
      answer: {
        en: 'Yes. Share the file and its technical details before the session so the studio can prepare the correct setup.',
        am: 'አዎ። ስቱዲዮው ትክክለኛውን ዝግጅት እንዲያዘጋጅ ፋይሉንና ቴክኒካዊ ዝርዝሩን ከቀጠሮው በፊት ያጋሩ።',
        om: 'Eeyyee. Faayilaa fi ibsa teeknikaa isaa yeroo dura nuuf ergaa, akka qophii sirrii goonu.',
      },
    },
    {
      id: 'quote',
      question: {
        en: 'How do I receive a quote?',
        am: 'የዋጋ ጥቅስ እንዴት አገኛለሁ?',
        om: 'Tilmaama gatii akkamittan argadha?',
      },
      answer: {
        en: 'Send the project details through the enquiry form. The studio can then confirm the scope, availability and a tailored quote in ETB or USD.',
        am: 'የፕሮጀክቱን ዝርዝር በጥያቄ ቅጹ ይላኩ። ከዚያ ስቱዲዮው የሥራውን ወሰን፣ ተገኝነትና ተስማሚ የዋጋ ጥቅስ ያረጋግጣል።',
        om: 'Bal’ina hojii, yeroo duwwaa fi tilmaama gatii argachuuf ibsa pirojektii keessanii karaa formii ergaa.',
      },
    },
    {
      id: 'remote-collab',
      question: {
        en: 'Do you collaborate with diaspora or international artists?',
        am: 'ከዲያስፖራ ወይም ከዓለም አቀፍ አርቲስቶች ጋር ትሰራላችሁ?',
        om: 'Artistoota diaspora yookaan addunyaa wajjin ni hojjettuu?',
      },
      answer: {
        en: 'Yes. We can coordinate remote production, live traditional-instrument tracking, mixing and mastering using clear stem-exchange workflows in the Africa/Addis_Ababa timezone.',
        am: 'አዎ። የርቀት ፕሮዳክሽን፣ የባህላዊ መሣሪያ ቀረጻ፣ ሚክሲንግ እና ማስተሪንግ በግልጽ የፋይል ልውውጥ እንሰራለን።',
        om: 'Eeyyee. Oomisha fageenyaa, waraabbii meeshaalee aadaa, makiingii fi masteringii ergaa faayilaa ifa ta’een ni hojjenna.',
      },
    },
  ],
  journal: [
    {
      slug: 'preparing-for-a-recording-session',
      title: {
        en: 'Preparing for a focused recording session',
        am: 'ለትኩረት ያለው የቀረጻ ክፍለ ጊዜ መዘጋጀት',
        om: "Yeroo waraabbii xiyyeeffannoo qabuuf qophaa'uu",
      },
      excerpt: {
        en: 'A short checklist for bringing a strong idea into the studio.',
        am: 'ጥሩ ሀሳብን ወደ ስቱዲዮ ለማምጣት አጭር ዝርዝር።',
        om: 'Yaada gaarii gara istuudiyootti fiduuf tarree gabaabaa.',
      },
      body: [
        {
          en: 'Great sessions start before the red light turns on. Arrive knowing the emotional direction of the song, with finalized lyrics, key references and any scratch phone recordings that capture the original phrasing.',
          am: 'ጥሩ ቀረጻዎች የሚጀምሩት ከማይክሮፎን ፊት ከመቆምዎ በፊት ነው። የተጠናቀቁ ግጥሞች፣ የማጣቀሻ ዘፈኖች እና ቀደም ብለው የቀረጹትን ሀሳብ ይዘው ይምጡ።',
          om: 'Waraabbiin gaariin osoo maaykiin hin banamin dura jalqaba. Barruu xumurame, faaruu fakkeenyaa fi yaada jalqabaa qabadhaa kottaa.',
        },
        {
          en: 'Give your voice and instruments proper rest the night before. Hydrate well, confirm tempos or backing track formats ahead of time, and send stems at least 24 hours before the session.',
          am: 'ከቀረጻው በፊት ለድምፅዎ እና ለመሣሪያዎችዎ በቂ እረፍት ይስጡ። ፋይሎችንና ቴምፖዎችን ቀደም ብለው ይላኩ።',
          om: 'Halkan duraa sagalee fi meeshaalee keessaniif boqonnaa kennaa. Faayiloota fi tempo sa’aatii 24 dura ergaa.',
        },
        {
          en: 'Above all, leave room for experimentation. Some of the strongest moments happen when the arrangement breathes and a second take discovers a softer or bolder phrasing.',
          am: 'ከሁሉም በላይ ለሙከራ ቦታ ይስጡ። ምርጥ አፈጻጸሞች ብዙውን ጊዜ በሁለተኛ ወይም በሦስተኛ ቴክ ላይ ይገኛሉ።',
          om: 'Yaalii haaraaf bakka kennaa. Yeroo baay’ee momantii cimaan take lammaffaa irratti argama.',
        },
      ],
      category: 'Studio Notes',
      author: 'Zema Editorial Team',
      date: '2026-03-14',
      readMinutes: 3,
      cover: ASSETS.vocalistSession,
      demo: true,
    },
    {
      slug: 'arranging-traditional-and-modern-sounds',
      title: {
        en: 'Making space for traditional and modern sounds',
        am: 'ለባህላዊና ዘመናዊ ድምፆች ቦታ መፍጠር',
        om: 'Sagalee aadaa fi ammayyaaf bakka uumuu',
      },
      excerpt: {
        en: 'Thoughts on arrangement, performance and musical identity.',
        am: 'ስለ ዝግጅት፣ አፈጻጸም እና የሙዚቃ ማንነት ሀሳቦች።',
        om: "Yaada waa'ee qindaa'ina, taphannaa fi eenyummaa muuziqaa.",
      },
      body: [
        {
          en: 'Pairing acoustic Ethiopian instruments like krar with modern drums and sub-bass is never about stacking layers. It is about giving each timbre a distinct frequency pocket and rhythmic conversation.',
          am: 'እንደ ክራር ያሉ የኢትዮጵያ ባህላዊ መሣሪያዎችን ከዘመናዊ ቢት ጋር ማጣመር እያንዳንዱ ድምፅ የራሱን ቦታ እንዲያገኝ ማድረግ ነው።',
          om: 'Meeshaalee aadaa kan akka krar sagalee ammayyaa wajjin walitti fiduun tokkoon tokkoon sagalee bakka isaa akka argatu gochuudha.',
        },
        {
          en: 'When recording organic strings alongside electronic grooves, start with the live performance feel first. Micro-timing nuances carry cultural identity that rigid quantization easily erases.',
          am: 'አኮስቲክ መሣሪያዎችን ከኤሌክትሮኒክ ሪትም ጋር ሲቀርጹ መጀመሪያ ለቀጥታ ስሜቱ ቅድሚያ ይስጡ።',
          om: 'Yeroo meeshaalee uumamaa waraabdan miira taphannaa kallattiif dursa kennaa.',
        },
        {
          en: 'Restraint creates impact. Removing one competing synth line often lets both the vocal tone and traditional string resonance speak with effortless clarity.',
          am: 'አንድ አላስፈላጊ ድምፅ መቀነስ ዋናውን ድምፅና ባህላዊ መሣሪያውን በግልጽ እንዲሰሙ ያደርጋል።',
          om: 'Sagalee hin barbaachifne tokko hir’isuun sagalee duraa fi meeshaa aadaa ifa taasisa.',
        },
      ],
      category: 'Production',
      author: 'Zema Editorial Team',
      date: '2026-02-28',
      readMinutes: 4,
      cover: ASSETS.krarFusion,
      demo: true,
    },
  ],
  seo: {
    home: {
      title: {
        en: 'ZEMA SOUND LAB | Music Production in Addis Ababa',
        am: 'ZEMA SOUND LAB | በአዲስ አበባ የሙዚቃ ፕሮዳክሽን',
        om: 'ZEMA SOUND LAB | Oomisha Muuziqaa Addis Ababa',
      },
      description: {
        en: 'Recording, music production, mixing and mastering in Addis Ababa, Ethiopia. Discover selected work and enquire about your next session.',
        am: 'በአዲስ አበባ የድምፅ ቀረጻ፣ የሙዚቃ ፕሮዳክሽን፣ ሚክሲንግ እና ማስተሪንግ።',
        om: 'Waraabbii, oomisha muuziqaa, makiingii fi masteringii Addis Ababa, Itoophiyaa keessatti.',
      },
    },
  },
};
