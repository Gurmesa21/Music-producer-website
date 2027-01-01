import { Locale, LocalizedText, SiteContent } from '../types/content';
import { envConfig } from '../lib/env';

export const ASSETS = {
  logo: '/assets/novel/novel-logo.webp',
  controlRoom: '/assets/novel/studio-facility-2.webp',
  studioDeskVertical: '/assets/novel/studio-facility-1.webp',
  studioControlAngle: '/assets/novel/studio-facility-3.webp',
  studioLounge: '/assets/novel/studio-facility-lounge.webp',
  studioVocalBooth: '/assets/novel/studio-facility-vocal-booth.webp',
  studioProductionDesk: '/assets/novel/studio-facility-production-desk.webp',
  studioMixingSetup: '/assets/novel/studio-facility-mixing-setup.webp',
  studioRemote: '/assets/novel/studio-facility-remote.webp',
  producerPortrait: '/assets/novel/producer-samuel-melaku.webp',
  audioMashup: '/assets/novel/track-1-mashup-preview.mp3',
  audioHagerAlegn: '/assets/novel/track-2-hager-alegn-preview.mp3',
  audioAfrobeat: '/assets/novel/track-3-henok-rex-preview.mp3',
  service1Production: '/assets/novel/service-1-production.webp',
  service2Arrangement: '/assets/novel/service-2-arrangement.webp',
  service3MixingMastering: '/assets/novel/service-3-mixing-mastering.webp',
  service4CoversRemixes: '/assets/novel/service-4-covers-remixes.webp',
  service5Recording: '/assets/novel/service-5-recording.webp',
  service6AudioPost: '/assets/novel/service-6-audio-post.webp',
  journalVocalPrep: '/assets/novel/journal-vocal-prep.webp',
  journalAcousticMix: '/assets/novel/journal-acoustic-modern-mix.webp',
  journalMasteringMeters: '/assets/novel/journal-mastering-meters.webp',
} as const;

export function t(value: LocalizedText | string | undefined, locale: Locale): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[locale] || value.en || '';
}

export const demoContent: SiteContent = {
  demoOnly: false,
  source: 'demo',
  brand: {
    name: envConfig.studioName,
    tagline: {
      en: 'Traditional Ethiopian roots meets modern global sound.',
      am: 'ከባህላዊ ሙዚቃ ሥር እስከ ዘመናዊ ድምፅ — በአዳማ የሚገኝ የፈጠራ ስቱዲዮ።',
      om: 'Muuziqaa aadaa Itoophiyaa irraa hanga sagalee ammayyaatti — istuudiyoo kalaqaa Adaamaa.',
    },
    heroHeadline: {
      en: 'Your sound, shaped with craft and clarity.',
      am: 'ድምፅዎን በጥበብና በዘመናዊ ጥራት እንቀርጻለን።',
      om: 'Sagalee keessan ogummaa fi qulqullina ammayyaatiin bocna.',
    },
    heroBody: {
      en: 'Recording, arrangement, vocal coaching, mixing, mastering, covers, remixes, nesheed, podcasts and film scoring in Adama, Ethiopia.',
      am: 'በአዳማ 01 ገንደሀራ የሙዚቃ ቅንብር፣ ቀረጻ፣ ነፃ የድምፅ ስልጠና፣ ሚክሲንግና ማስተሪንግ፣ ካቨር፣ ሪሚክስ፣ ነሺዳ፣ ፖድካስት እና የፊልም ሳውንድትራክ።',
      om: 'Adaamaa, 01 Gandahaaraatti qindaa’ina muuziqaa, waraabbii, leenjii sagalee bilisaa, makiingii, masteringii, cover, remix, nashidaa, podcast fi sagalee fiilmii.',
    },
    location: {
      label: 'Adama, 01 Gendahara, Ethiopia',
      city: 'Adama',
      country: 'Ethiopia',
      timezone: 'Africa/Addis_Ababa',
    },
    contact: {
      email: envConfig.contactEmail,
      whatsappE164: envConfig.whatsappNumber,
      note: 'Reach Samuel Melaku directly via email, phone (+251 968 721 333) or WhatsApp.',
      hours: {
        en: 'Monday – Saturday, 8:00 AM – 8:00 PM',
        am: 'ከሰኞ–ቅዳሜ፣ ከጠዋቱ 2:00 – ከምሽቱ 2:00',
        om: 'Wiixata–Sanbata, ganama 2:00 – galgala 2:00',
      },
    },
    socials: {
      facebook: envConfig.socials.facebook,
      telegram: envConfig.socials.telegram,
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
        en: 'Traditional & Modern Music Production',
        am: 'ባህላዊ እና ዘመናዊ ሙሉ ሙዚቃ ፕሮዳክሽን',
        om: 'Oomisha Muuziqaa Aadaa fi Ammayyaa Guutuu',
      },
      description: {
        en: 'End-to-end production spanning traditional Ethiopian and Afaan Oromoo arrangements to modern Afrobeat and pop — complete with free vocal guidance and a clear delivery date.',
        am: 'ከባህላዊ ሙዚቃ ቅንብር እስከ ዘመናዊ ፕሮዳክሽን ከነፃ የድምፅ መመሪያ እና ስልጠና ጋር፤ የሚያልቅበት ቀን በግልጽ ተይዞ መስተጓጎል የሌለው ሙሉ ሥራ።',
        om: 'Qindaa’ina muuziqaa aadaa irraa hanga Afrobeat fi pop ammayyaatti deeggarsa sagalee bilisaa fi guyyaa xumuraa ifa ta’een hojii guutuu.',
      },
      deliverables: [
        {
          en: 'Pre-recording vocal and melody exercises included free of charge',
          am: 'ከቀረጻ በፊት የሚሰጥ ነፃ የድምፅ እና የዜማ ልምምድ',
          om: 'Shaakala sagalee fi yeedaloo waraabbii duraa bilisaan',
        },
        {
          en: 'Full arrangement combining traditional character with modern tools',
          am: 'ባህላዊ ውበትን ከዘመናዊ የሙዚቃ ቅንብር ጋር ማዋሃድ',
          om: 'Miidhagina aadaa meeshaalee ammayyaa wajjin walitti fiduu',
        },
        {
          en: 'Confirmed completion date with consistent, interruption-free delivery',
          am: 'የሚያልቅበት ቀን አስቀድሞ በመታወቁ መስተጓጎል የሌለው ርክክብ',
          om: 'Guyyaa xumuraa dursee beekamuun dhiyeessii yeroo isaa eeggate',
        },
      ],
      image: ASSETS.service1Production,
      featured: true,
    },
    {
      slug: 'composition-arrangement',
      title: {
        en: 'Songwriting, Melody & Full Arrangement',
        am: 'የዜማ፣ የግጥም እና የሙዚቃ ቅንብር ፓኬጅ',
        om: 'Barreessaa Yeedaloo, Walaloo fi Qindaa’ina',
      },
      description: {
        en: 'For artists seeking lyrics and melody alongside arrangement, we bundle songwriting, composition and full music production into one cohesive finished release.',
        am: 'ዜማ እና ግጥም ለሚፈልጉ አርቲስቶች ከሙዚቃ ቅንብሩ ጋር አካተን አንድ ላይ ሙሉ ያለቀ ሥራ እናቀርባለን።',
        om: 'Artistoota yeedaloo fi walaloo barbaadaniif qindaa’ina muuziqaa wajjin hojii tokko ta’ee xumurame qopheessina.',
      },
      deliverables: [
        {
          en: 'Original melody composition and lyric direction tailored to your voice',
          am: 'ለድምፅዎ የተስማማ ኦሪጅናል ዜማ እና የግጥም ድርሰት',
          om: 'Yeedaloo haaraa fi walaloo sagalee keessaniif mijatu',
        },
        {
          en: 'Song structure, rhythm programming and musical arrangement',
          am: 'የዘፈን መዋቅር፣ ሪትም እና ሙሉ የመሣሪያ ቅንብር',
          om: 'Caasaa sirbaa, rhythm fi qindaa’ina guutuu',
        },
        {
          en: 'Guided rehearsal coaching before recording begins',
          am: 'ቀረጻ ከመጀመሩ በፊት የሚሰጥ የዜማ ልምምድ',
          om: 'Qajeelfama shaakalaa osoo waraabbiin hin jalqabin',
        },
      ],
      image: ASSETS.service2Arrangement,
      featured: true,
    },
    {
      slug: 'mixing-mastering',
      title: {
        en: 'Mixing & Mastering',
        am: 'ዘመናዊ ሚክሲንግ እና ማስተሪንግ',
        om: 'Makiingii fi Masteringii Ammayyaa',
      },
      description: {
        en: 'Engineered by Samuel Melaku using up-to-date mixing and mastering tools to deliver clarity, depth, loudness balance and streaming-ready masters.',
        am: 'ዘመናዊ የMixing እና Mastering መሳሪያዎችን በመጠቀም ግልጽነት፣ ጥልቀት እና ለማሰራጫ የተዘጋጀ ድምፅ እናቀርባለን።',
        om: 'Meeshaalee makiingii fi masteringii ammayyaa fayyadamuun qulqullina, madaallii fi sagalee gadhiifamuuf qophaa’e kennina.',
      },
      deliverables: [
        {
          en: 'Precision EQ, compression, vocal tuning and stereo depth',
          am: 'ትክክለኛ የድምፅ ሚዛን፣ የቮካል ማስተካከያ እና ስቴሪዮ ስፋት',
          om: 'Madaallii sagalee, qulqullina vocal fi bal’ina stereo',
        },
        {
          en: 'Consistent release masters for YouTube, Spotify and broadcast',
          am: 'ለዩቲዩብ፣ ስፖቲፋይ እና ሬዲዮ የተዘጋጁ ማስተር ፋይሎች',
          om: 'Faayila master YouTube, Spotify fi raadiyoof qophaa’e',
        },
        {
          en: 'Show-track and instrumental versions provided on request',
          am: 'በጥያቄ ኢንስትሩመንታል እና የመድረክ ቅጂዎች',
          om: 'Gaaffiidhaan instrumental fi version waltajjii',
        },
      ],
      image: ASSETS.service3MixingMastering,
      featured: true,
    },
    {
      slug: 'covers-remixes-mashups',
      title: {
        en: 'Cover Songs, Remixes & Mashups',
        am: 'የካቨር ዘፈኖች፣ ሪሚክስ እና ማሽአፕ',
        om: 'Sirboota Cover, Remix fi Mashup',
      },
      description: {
        en: 'Advanced vocal covers, re-imagined remixes and seamless mashups crafted with modern arrangement quality for YouTube, TikTok and live performers.',
        am: 'ለአርቲስቶች እና ለዲጂታል መድረኮች በከፍተኛ ጥራት የሚሰሩ Advanced Cover፣ Remix እና Mashup ሥራዎች።',
        om: 'Cover qulqullina olaanaa qaban, remix haaraa fi mashup addaa YouTube, TikTok fi waltajjiif hojjetaman.',
      },
      deliverables: [
        {
          en: 'Key matching, custom backing arrangement and clean vocal tracking',
          am: 'ከድምፅዎ ጋር የሚስማማ ኪ፣ አዲስ ቅንብር እና ንጹህ ቀረጻ',
          om: 'Key sirrii, qindaa’ina haaraa fi waraabbii qulqulluu',
        },
        {
          en: 'Seamless tempo transitions and harmonic blending for mashups',
          am: 'ለማሽአፕ እና ሪሚክስ ለስላሳ የቴምፖ እና የዜማ ውህደት',
          om: 'Walitti makaminsa tempo fi yeedaloo mashupif',
        },
        {
          en: 'Final mixed & mastered stereo audio ready to upload',
          am: 'ለመጫን የተዘጋጀ ሚክስና ማስተር የተደረገ ድምፅ',
          om: 'Sagalee mix fi master taasifame kan gadhiisuuf qophaa’e',
        },
      ],
      image: ASSETS.service4CoversRemixes,
      featured: true,
    },
    {
      slug: 'recording',
      title: {
        en: 'Vocal & Instrument Recording',
        am: 'የድምፅ እና የመሣሪያ ቀረጻ',
        om: 'Waraabbii Sagalee fi Meeshaalee',
      },
      description: {
        en: 'Comfortable, unhurried recording sessions supported by pre-session vocal and melody warm-up exercises so every performance shines naturally.',
        am: 'ከሪከርድ በፊት በቂ የቮካል እና የዜማ ልምምድ በመስጠት ድምፅዎን በተፈጥሮ እና በጥራት የምንቀርጽበት ክፍለ ጊዜ።',
        om: 'Osoo waraabbiin hin jalqabin shaakala sagalee fi yeedaloo kennuun waraabbii qulqulluu fi mijataa.',
      },
      deliverables: [
        {
          en: 'Complimentary warm-up and vocal delivery coaching before recording',
          am: 'ከቀረጻ በፊት ነፃ የድምፅ ማሞቂያ እና የአፈጻጸም መመሪያ',
          om: 'Shaakala duraa fi qajeelfama dhiyeessii sagalee',
        },
        {
          en: 'Lead vocals, harmonies and clean acoustic instrument tracking',
          am: 'ዋና ድምፅ፣ ሃርሞኒ እና ንጹህ የመሣሪያ ቀረጻ',
          om: 'Sagalee duraa, harmony fi waraabbii meeshaalee',
        },
        {
          en: 'Organized session files ready for mixing and editing',
          am: 'ለሚክሲንግ እና ኤዲቲንግ የተደራጁ ፋይሎች',
          om: 'Faayiloota makiingiif qindaa’an',
        },
      ],
      image: ASSETS.service5Recording,
      featured: false,
    },
    {
      slug: 'audio-post',
      title: {
        en: 'Nesheed, Podcast & Film Sound Scoring',
        am: 'ነሺዳ፣ ፖድካስት እና የፊልም ሳውንድ ኮር',
        om: 'Nashidaa, Podcast fi Sagalee Fiilmii',
      },
      description: {
        en: 'Dedicated vocal recording and production for Nesheed releases, crisp podcast episodes and original sound scoring for film and visual storytelling.',
        am: 'የነሺዳ ሥራ፣ ለፖድካስት የሚሆን የድምፅ ቀረጻ እና ሙሉ የፊልም Sound Score ፕሮዳክሽን በጥራት እንሰራለን።',
        om: 'Oomisha nashidaa, waraabbii sagalee podcast qulqulluu fi sagalee fiilmii (sound score) guutuu.',
      },
      deliverables: [
        {
          en: 'Clean multi-track vocal layering for Nesheed without distractions',
          am: 'ለነሺዳ ሥራ ንጹህና ጥራት ያለው የድምፅ ዝግጅት',
          om: 'Qindaa’ina sagalee nashidaa qulqulluu',
        },
        {
          en: 'Podcast dialogue recording, noise cleanup and loudness leveling',
          am: 'የፖድካስት ድምፅ ቀረጻ፣ ጫጫታ ማጥፋት እና ሚዛን ማስተካከል',
          om: 'Waraabbii podcast, hir’isa wacaa fi madaallii sagalee',
        },
        {
          en: 'Custom emotional soundbeds and full film sound scoring',
          am: 'ለፊልም እና ዶክመንተሪ ብጁ የድምፅ ኮር ሥራ',
          om: 'Sagalee fiilmii fi seenaaf qophaa’e guutuu',
        },
      ],
      image: ASSETS.service6AudioPost,
      featured: false,
    },
  ],
  projects: [
    {
      slug: 'andualem-gosa-hachalu-mashup',
      title: 'Andualem Gosa ft. Hachalu Hundessa — Mashup',
      artist: 'Andualem Gosa & Hachalu Hundessa (Mashup)',
      genre: 'Afaan Oromoo Mashup',
      year: 2026,
      services: ['Cover Songs, Remixes & Mashups', 'Mixing & Mastering'],
      credits: 'Mashup arrangement, tempo alignment, mixing & mastering — Novel Music Studio',
      description: {
        en: 'An expressive Afaan Oromoo mashup uniting two iconic vocal performances with smooth modern arrangement and clean mix balance.',
        am: 'ሁለት ተወዳጅ የኦሮምኛ ድምፆችን በዘመናዊ ቅንብርና ለስላሳ ሽግግር የሚያዋህድ የማሽአፕ ሥራ።',
        om: 'Mashup Afaan Oromoo muuziqaa beekamoo lama haala ammayyaa fi walitti makaminsa qulqulluun walitti fidu.',
      },
      brief: {
        en: 'Produced at Novel Music Studio in Adama to demonstrate seamless vocal blending, modern percussive groove and broadcast-ready loudness. Note: release year is placeholder metadata pending confirmation.',
        am: 'በኖቬል Music Studio የተሰራ የማሽአፕ ፕሮጀክት ሲሆን ለስላሳ የድምፅ ውህደትና ዘመናዊ ሚክሲንግ ጥራትን ያሳያል።',
        om: 'Novel Music Studio Adaamaatti qophaa’ee, walitti makaminsa sagalee fi qulqullina makiingii ammayyaa agarsiisa.',
      },
      cover: '/assets/aistudio/Andualem_Gosa_Ft._Hachalu_Hundessa___Mashup_a70454d5.jpg',
      audio: ASSETS.audioMashup,
      durationHint: '0:30',
      demo: false,
    },
    {
      slug: 'hager-alegn-cover',
      title: 'Hager Alegn (Studio Cover)',
      artist: 'Novel Music Studio Session',
      genre: 'Ethiopian Cover / Vocal',
      year: 2026,
      services: ['Cover Songs, Remixes & Mashups', 'Vocal & Instrument Recording'],
      credits: 'Backing arrangement, vocal coaching, recording, mix & master — Samuel Melaku',
      description: {
        en: 'A heartfelt studio cover of “Hager Alegn” featuring warm vocal presence, refined arrangement and balanced modern mastering.',
        am: 'ሞቅ ያለ የድምፅ ቀረጻ እና ዘመናዊ ቅንብር የታከለበት የ«ሀገር አለኝ» የስቱዲዮ ካቨር ሥራ።',
        om: 'Cover istuudiyoo “Hager Alegn” kan waraabbii sagalee qulqulluu fi qindaa’ina ammayyaatiin hojjetame.',
      },
      brief: {
        en: 'Recorded with Novel Music Studio’s pre-session vocal warm-up approach to preserve emotional phrasing while sitting cleanly in a contemporary stereo mix. Confirm exact vocalist name before final launch.',
        am: 'ከቀረጻ በፊት በሚሰጥ የድምፅ ልምምድ ታግዞ የተቀረጸ ሲሆን የስሜቱን ጥልቀት ጠብቆ በዘመናዊ ሚክስ የተጠናቀቀ ሥራ ነው።',
        om: 'Shaakala sagalee waraabbii duraatiin deeggaramee waraabame, miira isaa osoo hin dhabin makiingii ammayyaatiin xumurame.',
      },
      cover: '/assets/aistudio/Hager_Alegn_3b2d915b.jpg',
      audio: ASSETS.audioHagerAlegn,
      durationHint: '0:30',
      demo: false,
    },
    {
      slug: 'henok-ft-rex-afrobeat',
      title: 'Afrobeat Release',
      artist: 'Henok ft. Rex',
      artistSlug: 'henok-rex',
      genre: 'Afrobeat',
      year: 2026,
      services: ['Traditional & Modern Music Production', 'Mixing & Mastering'],
      credits: 'Music production, rhythm programming, mixing & mastering — Samuel Melaku',
      description: {
        en: 'An energetic contemporary Afrobeat collaboration with punchy low-end groove, crisp percussion and streaming-ready vocal polish.',
        am: 'ጠንካራ ሪትም፣ ጥራት ያለው ቤዝ እና ግልጽ የድምፅ ሚዛን ያለው የሄኖክ እና ሬክስ የAfrobeat ሥራ።',
        om: 'Hojii Afrobeat ammayyaa kan Henok fi Rex — rhythm cimaa, bass qulqulluu fi makiingii streamingif qophaa’e.',
      },
      brief: {
        en: 'Built around rhythmic bounce and clean vocal headroom ready for streaming playlists, radio rotation and club sound systems. Confirm official song title and release cover artwork in Sanity CMS.',
        am: 'ለስትሪሚንግ፣ ሬዲዮ እና መድረክ የተዘጋጀ ዘመናዊ የAfrobeat ፕሮዳክሽን ነው።',
        om: 'Streaming, raadiyoo fi waltajjiif qophaa’ee oomishame.',
      },
      cover: ASSETS.studioControlAngle,
      audio: ASSETS.audioAfrobeat,
      durationHint: '0:30',
      demo: false,
    },
  ],
  artists: [
    {
      slug: 'henok-rex',
      name: 'Henok ft. Rex',
      role: {
        en: 'Afrobeat Collaborators',
        am: 'የAfrobeat አርቲስቶች',
        om: 'Artistoota Afrobeat',
      },
      genres: ['Afrobeat', 'Contemporary Pop'],
      portrait: ASSETS.logo,
      bio: {
        en: 'Featured collaborators on Novel Music Studio’s energetic Afrobeat release. Replace with official artist portrait and biography when supplied.',
        am: 'ከኖቬል Music Studio ጋር በAfrobeat ፕሮጀክት ላይ የሰሩ አርቲስቶች። እውነተኛ ፎቶና ታሪክ ሲመጣ ይቀየራል።',
        om: 'Artistoota pirojektii Afrobeat irratti Novel Music Studio wajjin hojjetan.',
      },
      releaseSlugs: ['henok-ft-rex-afrobeat'],
      demo: false,
    },
    {
      slug: 'johnny',
      name: 'Johnny',
      role: {
        en: 'Afrobeat Recording Artist',
        am: 'የAfrobeat ድምፃዊ',
        om: 'Weellistaa Afrobeat',
      },
      genres: ['Afrobeat'],
      portrait: ASSETS.logo,
      bio: {
        en: 'Collaborated closely with Samuel Melaku at Novel Music Studio on Afrobeat recording and production.',
        am: 'ከሳሙኤል መላኩ ጋር በኖቬል Music Studio የAfrobeat ሥራውን የሰራ አርቲስት።',
        om: 'Saamu’eel Malaakuu wajjin Novel Music Studiodhaan hojii Afrobeat hojjete.',
      },
      releaseSlugs: [],
      demo: false,
    },
    {
      slug: 'eyob',
      name: 'Eyob',
      role: {
        en: 'Afaan Oromoo Vocalist',
        am: 'የኦሮምኛ ሙዚቃ አርቲስት',
        om: 'Weellistaa Afaan Oromoo',
      },
      genres: ['Afaan Oromoo', 'Modern Fusion'],
      portrait: ASSETS.logo,
      bio: {
        en: 'Partnered remotely from Addis Ababa with Novel Music Studio to produce a modern Afaan Oromoo single now progressing to music video.',
        am: 'ከአዲስ አበባ በርቀት ከኖቬል Music Studio ጋር በመስራት ዘመናዊ የኦሮምኛ ዘፈኑን አጠናቆ ወደ ቪዲዮ ሥራ የተሸጋገረ አርቲስት።',
        om: 'Addis Ababa irraa fageenyaan Novel Music Studio wajjin hojjechuun sirba Afaan Oromoo ammayyaa xumure.',
      },
      releaseSlugs: [],
      demo: false,
    },
  ],
  testimonials: [
    {
      id: 'johnny',
      name: 'Johnny',
      role: 'Afrobeat Artist',
      quote: {
        en: 'Working with Samuel on my Afrobeat project has been a great experience — welcoming energy, clear direction, and real studio focus from start to finish.',
        am: 'ከቅርብ ጊዜ ጀምሮ ከሳሚ ጋር የAfrobeat ሥራዬን ለመስራት በሄድኩበት ጊዜ በጣም ጥሩ ልምድ እና ውጤታማ የስቱዲዮ ቆይታ አግኝቻለሁ።',
        om: 'Erga Saamu’eel wajjin hojii Afrobeat koo hojjechuu jalqabee, muuxannoo gaarii fi yeroo istuudiyoo bu’a qabeessa argadheera.',
      },
      verified: true,
      demo: false,
    },
    {
      id: 'maki',
      name: 'Maki',
      role: 'Recording Artist',
      quote: {
        en: 'I tried several studios before, but since working with Novel Music Studio I get generous studio time and the support needed to finish my songs exactly the way I envision them.',
        am: 'ቀደም ሲል በብዙ ቦታዎች ለመስራት ሞክሬ ነበር፤ ከኖቬል Music Studio ጋር መስራት ከጀመርኩ ጀምሮ ግን ሰፊ የስቱዲዮ ቆይታ በማግኘት ዘፈኔን በምፈልገው መንገድ ማጠናቀቅ ችያለሁ።',
        om: 'Kanaan dura bakka hedduutti hojjechuuf yaaleera; garuu erga Novel Music Studio wajjin hojjechuu jalqabee, yeroo gahaa fi deeggarsa sirba koo akka fedha kootti xumuruuf na gargaaru argadheera.',
      },
      verified: true,
      demo: false,
    },
    {
      id: 'eyob',
      name: 'Eyob',
      role: 'Afaan Oromoo Artist (Addis Ababa)',
      quote: {
        en: 'I connected remotely from Addis Ababa by phone, and my Afaan Oromoo track was produced with a crisp modern sound — I have already moved on to filming the music video.',
        am: 'ከአዲስ አበባ በስልክ ነበር የመስራት ዕድል ያገኘሁት፤ የኦሮምኛ ሥራዬ በዘመናዊ መንገድ ተሰርቶልኛል፤ አሁን የሙዚቃ ቪዲዮ ሥራዬንም መጀመር ችያለሁ።',
        om: 'Addis Ababa irraa bilbilaan wal arginee, sirbi Afaan Oromoo koo haala ammayyaatiin qindaa’ee xumurameera; amma hojii viidiyoo muuziqaa koos jalqabeera.',
      },
      verified: true,
      demo: false,
    },
  ],
  faqs: [
    {
      id: 'vocal-guidance',
      question: {
        en: 'Do you provide vocal coaching before recording?',
        am: 'ከቀረጻ በፊት የድምፅ መመሪያ እና ልምምድ ይሰጣል?',
        om: 'Osoo waraabbiin hin jalqabin leenjiin sagalee ni kennamaa?',
      },
      answer: {
        en: 'Yes. Every session includes complimentary vocal and melody warm-up exercises before recording starts so you feel confident and prepared on the mic.',
        am: 'አዎ። ቀረጻ ከመጀመሩ በፊት በቂ የቮካል እና የዜማ ልምምድ በነፃ እንሰጣለን።',
        om: 'Eeyyee. Osoo waraabbiin hin jalqabin shaakala sagalee fi yeedaloo gahaa bilisaan kennina.',
      },
    },
    {
      id: 'timelines',
      question: {
        en: 'How do you handle project deadlines?',
        am: 'የሥራ ማጠናቀቂያ ጊዜን እንዴት ታስተዳድራላችሁ?',
        om: 'Yeroo xumura pirojektii akkamitti to’attu?',
      },
      answer: {
        en: 'Before starting your project, we agree on a clear completion date and keep the schedule moving smoothly without unnecessary interruptions.',
        am: 'ሥራው ከመጀመሩ በፊት ሙዚቃው የሚያልቅበትን ቀን በግልጽ በማሳወቅ መስተጓጎል የሌለው ሥራ እናቀርባለን።',
        om: 'Hojichi osoo hin jalqabin guyyaa xumuraa ifatti beeksisuun hojii addaan hin cinne dhiyeessina.',
      },
    },
    {
      id: 'remote-collab',
      question: {
        en: 'Can I work with Novel Music Studio remotely from Addis Ababa or abroad?',
        am: 'ከአዲስ አበባ ወይም ከውጭ ሀገር በርቀት መስራት እችላለሁ?',
        om: 'Addis Ababa yookaan biyya alaa irraa fageenyaan hojjechuu nan danda’aa?',
      },
      answer: {
        en: 'Yes. Artists regularly coordinate projects with Samuel Melaku by phone, WhatsApp and stem transfer — from full Afaan Oromoo and Amharic productions to mixing and mastering.',
        am: 'አዎ። በስልክ እና በዋትስአፕ በመገናኘት ከአዲስ አበባም ሆነ ከውጭ ሀገር በርቀት መስራት ይችላሉ።',
        om: 'Eeyyee. Bilbila fi WhatsAppiin quunnamuun Addis Ababa yookaan biyya alaa irraa hojjechuu dandeessu.',
      },
    },
    {
      id: 'services-scope',
      question: {
        en: 'Do you also produce covers, remixes, mashups, nesheed and film scores?',
        am: 'ካቨር፣ ሪሚክስ፣ ማሽአፕ፣ ነሺዳ እና የፊልም ሳውንድ ኮር ትሰራላችሁ?',
        om: 'Cover, remix, mashup, nashidaa fi sagalee fiilmii ni hojjettuu?',
      },
      answer: {
        en: 'Yes — alongside full song production, Novel Music Studio handles advanced covers, remixes, mashups, Nesheed vocals, podcasts and full original film scoring.',
        am: 'አዎ። ከሙሉ ዘፈን ፕሮዳክሽን በተጨማሪ Advanced Cover፣ Remix፣ Mashup፣ ነሺዳ፣ ፖድካስት እና ሙሉ የፊልም ሳውንድ ኮር እንሰራለን።',
        om: 'Eeyyee. Oomisha sirbaa guutuutti dabalee cover, remix, mashup, nashidaa, podcast fi sagalee fiilmii guutuu ni hojjenna.',
      },
    },
  ],
  journal: [
    {
      slug: 'preparing-for-a-recording-session',
      title: {
        en: 'How vocal hydration and warm-ups measurably improve a take',
        am: 'የውሃ አወሳሰድ እና የድምፅ ማሞቂያ የቀረጻ ጥራትን እንዴት ያሻሽላሉ',
        om: 'Bishaan dhuguu fi shaakalli sagalee qulqullina waraabbii akkamitti fooyyessa',
      },
      excerpt: {
        en: 'Practical vocal science and prep habits that help singers record cleaner, steadier performances in fewer takes.',
        am: 'ድምፃውያን በአነስተኛ ሙከራ ንጹህ እና ጠንካራ ቀረጻ እንዲያገኙ የሚረዱ ተጨባጭ የዝግጅት ልምዶች።',
        om: 'Amala qophii fi saayinsii sagalee kan weellistootaaf waraabbii qulqulluu argamsiisu.',
      },
      body: [
        {
          en: 'Your vocal folds do not absorb water the moment you take a sip between choruses. Systemic hydration happens through the bloodstream over two to four hours, so drinking room-temperature water throughout the day before a session keeps vocal cords pliable and reduces clicking and pitch fatigue.',
          am: 'ውሃ በቀረጻ መካከል ስንጠጣ ወዲያውኑ ወደ ድምፅ አውታሮች አይደርስም። የሰውነት እርጥበት በደም ዝውውር ወደ ድምፅ አውታሮች ለመድረስ ከሁለት እስከ አራት ሰዓት ይፈጃል፤ ስለዚህ ከቀረጻ በፊት ሙሉ ቀን ለብ ያለ ውሃ መጠጣት የድምፅ መድከምን ይቀንሳል።',
          om: 'Bishaan yeroo waraabbii qofa dhuguun hatattamaan lafee sagalee hin jiisu. Jidduu sa’aatii 2 hanga 4 waan fudhatuuf, guyyicha guutuu bishaan ho’aa/giddu-galeessa dhuguun dadhabbii sagalee ni hir’isa.',
        },
        {
          en: 'Semi-occluded vocal tract exercises—such as five minutes of gentle lip trills, humming on an “m” or “n”, or phonating through a straw—balance air pressure above and below the vocal folds. Research in voice pedagogy shows this lowers vocal effort and warms the voice smoothly before singing high or powerful notes.',
          am: 'ለአምስት ደቂቃ ያህል ቀለል ያሉ የድምፅ ማሞቂያዎች — ለምሳሌ የከንፈር ትሪል (lip trills) ወይም በቀስታ ማጉረምረም — በድምፅ አውታሮች ላይ ያለውን የአየር ግፊት ያመጣጥናሉ። ይህም ከፍተኛ ኖታዎችን በቀላሉ እና ያለ ጭንቀት ለመዝፈን ያግዛል።',
          om: 'Daqiiqaa shaniif shaakala salphaa kan akka lip trill yookaan suuta “m” / “n” jechuun dhiibbaa qilleensaa sagalee irratti jiru madaala. Kunis osoo sirba cimaa hin jalqabin sagalee qulqullinaan ho’isa.',
        },
        {
          en: 'Finally, finalize lyrics, key, and tempo references before arriving at the studio. Cognitive energy spent reading unfinished lines pulls focus away from phrasing and emotion—and a single unhurried, emotionally grounded take is almost always stronger than stitching together dozens of corrections.',
          am: 'በመጨረሻም ግጥም፣ ኪ እና የቴምፖ ማጣቀሻዎችን ከቀረጻ በፊት አጠናቅቀው ይምጡ። ያልተጠናቀቀ ግጥም እያነበቡ መዘፈን ከስሜት እና ከጥሩ አፈጻጸም ትኩረትን ይወስዳል።',
          om: 'Dhumarrattis walaloo, key fi tempo osoo gara istuudiyoo hin dhufin xumuraa. Xiyyeeffannoon miira fi dhiyeessii sirbaa irratti yoo ta’e, waraabbiin qulqulluun ni argama.',
        },
      ],
      category: 'Studio Notes',
      author: 'Samuel Melaku',
      date: '2026-12-18',
      readMinutes: 4,
      cover: ASSETS.journalVocalPrep,
      demo: false,
    },
    {
      slug: 'arranging-traditional-and-modern-sounds',
      title: {
        en: 'Mixing traditional acoustic instruments with modern low-end',
        am: 'ባህላዊ የሙዚቃ መሣሪያዎችን ከዘመናዊ ቤዝ ጋር ማጣመር',
        om: 'Meeshaalee aadaa fi bass ammayyaa akkamitti walitti fiduun danda’ama',
      },
      excerpt: {
        en: 'How frequency spacing, high-pass filtering, and stereo placement prevent muddiness when pairing acoustic strings with punchy drums.',
        am: 'ባህላዊ ክር መሣሪያዎችን ከዘመናዊ ከበሮ እና ቤዝ ጋር ስናዋህድ ግልጽነትን ለመጠበቅ የሚረዱ የኢንጂነሪንግ መርሆች።',
        om: 'Yeroo meeshaalee aadaa fi rhythm ammayyaa walitti makamuu qulqullina eeguuf mala EQ fi stereo.',
      },
      body: [
        {
          en: 'The biggest cause of a muddy mix is frequency masking—two instruments competing for the exact same band of energy. Acoustic instruments like the krar, masenqo, or acoustic guitar often carry resonant body energy between 120 Hz and 350 Hz, the same zone where modern kick drums and synth basses want clarity.',
          am: 'በሚክስ ውስጥ የድምፅ መደበላለቅ (muddiness) ዋና ምክንያት ሁለት መሣሪያዎች በተመሳሳይ የፍሪኩዌንሲ ክልል መጋጨታቸው ነው። እንደ ክራር እና ማሲንቆ ያሉ ባህላዊ መሣሪያዎች ከ120 Hz እስከ 350 Hz ያለውን ክልል ከቤዝ እና ኪክ ጋር ሊጋሩ ይችላሉ።',
          om: 'Sababni guddaan sagaleen walitti makamee qulqullina dhabuu meeshaaleen lama band frequency tokko keessatti wal dorgomuudha. Kiraar fi masinqoan naannoo 120 Hz – 350 Hz keessatti bass fi kick wajjin wal tuquu danda’u.',
        },
        {
          en: 'A gentle high-pass filter between 80 Hz and 120 Hz on non-bass acoustic tracks clears invisible rumble without thinning their character. Pairing that with narrow subtractive EQ cuts around 250 Hz lets the transient pluck of strings cut through cleanly while the sub-bass (40–80 Hz) carries weight uninterrupted.',
          am: 'ቤዝ ባልሆኑ መሣሪያዎች ላይ ከ80 Hz እስከ 120 Hz ቀላል high-pass filter መጠቀም የማይፈለግ ድብልቅ ድምፅን ያጸዳል። በ250 Hz አካባቢ ትንሽ ቅነሳ ማድረግም የክሩ ድምፅ ግልጽ ሆኖ እንዲሰማ ያስችላል።',
          om: 'Meeshaalee bass hin taane irratti high-pass filter 80–120 Hz fayyadamuun waca hin barbaachisne qulqulleessa. Naannoo 250 Hz xiqqoo hir’isuun sagalee meeshaalee ifa taasisa.',
        },
        {
          en: 'Finally, panning creates immediate depth: keep lead vocals, kick, snare, and bass anchored down the center while placing plucked strings, shakers, and percussion slightly left and right. Your ear hears every detail distinctly—at lower playback volume and without harsh brightness.',
          am: 'በመጨረሻም ስቴሪዮ ቦታ (panning) ጥልቀትን ይፈጥራል፤ ዋና ድምፅ፣ ኪክ እና ቤዝን መሃል ላይ በማስቀመጥ ክራር እና ሌሎች ፐርከሽኖችን ወደ ግራና ቀኝ ማሰራጨት እያንዳንዱ ድምፅ ቦታ እንዲያገኝ ያደርጋል።',
          om: 'Dhumarratti panning qulqullina uuma: sagalee duraa, kick fi bass gidduutti eeguun meeshaalee biroo gara bitaa fi mirgaatti babal’isuun sagalee hunda ifatti dhageessisa.',
        },
      ],
      category: 'Production',
      author: 'Samuel Melaku',
      date: '2026-12-04',
      readMinutes: 4,
      cover: ASSETS.journalAcousticMix,
      demo: false,
    },
    {
      slug: 'loudness-headroom-and-streaming-normalization',
      title: {
        en: 'LUFS, headroom, and why streaming apps turn loud tracks down',
        am: 'LUFS፣ Headroom እና የስትሪሚንግ መድረኮች ድምፅን እንዴት እንደሚያስተካክሉ',
        om: 'LUFS, headroom fi maaliif appiiwwan streaming sirba sagalee guddaa hir’isu',
      },
      excerpt: {
        en: 'Plain-language facts on loudness normalization, true-peak limits (-1.0 dBTP), and keeping punch before sending a mix to mastering.',
        am: 'ስለ ድምፅ መጠን መለኪያ (LUFS)፣ ትክክለኛ የጫፍ ገደብ (-1.0 dBTP) እና ለማስተሪንግ በቂ ቦታ ስለመተው ቀላል ማብራሪያ።',
        om: 'Dhugaawwan salphaa waa’ee LUFS, true-peak (-1.0 dBTP) fi osoo gara mastering hin ergin headroom eeguu.',
      },
      body: [
        {
          en: 'Major streaming platforms measure perceived loudness using LUFS (Loudness Units relative to Full Scale) and normalize tracks so listeners do not constantly adjust volume. Spotify and YouTube typically target around -14 LUFS integrated, while Apple Music targets roughly -16 LUFS.',
          am: 'ዋና ዋና የሙዚቃ ማሰራጫ መድረኮች የድምፅ ጥንካሬን በLUFS ይለካሉ። Spotify እና YouTube አብዛኛውን ጊዜ ወደ -14 LUFS ያስተካክላሉ፤ Apple Music ደግሞ ወደ -16 LUFS አካባቢ ያመጣጥናል።',
          om: 'Appiiwwan streaming gurguddoon humna sagalee LUFS jedhamuun safaru. Spotify fi YouTube naannoo -14 LUFS, Apple Music ammoo naannoo -16 LUFS irratti madaalu.',
        },
        {
          en: 'Because of normalization, pushing a master far louder through heavy limiting no longer makes it sound louder online—the platform simply turns it down, leaving you with flattened drums and less dynamic life than a balanced master.',
          am: 'ስለዚህ ዘፈኑን ከመጠን በላይ ጨምቆ (limiting) መጨመር በኦንላይን ላይ ከሌሎች ዘፈኖች የበለጠ እንዲጮህ አያደርገውም፤ መድረኩ ድምፁን ዝቅ ያደርገዋል፣ ግን የከበሮውንና የሙዚቃውን ተፈጥሯዊ ጉልበት ያጠፋዋል።',
          om: 'Sababa kanaaf sirba tokko limiting cimaan ol kaasuun online irratti sagalee guddaa hin kennu; appiin sun ni hir’isa, garuu humna fi qulqullina uumamaa ni balleessa.',
        },
        {
          en: 'Before mastering, exporting a clean 24-bit WAV mix with peaks sitting between -6 dBFS and -3 dBFS (and no clipping) gives the mastering engineer headroom to shape tone and stereo width safely. Setting a final true-peak ceiling at -1.0 dBTP also helps prevent distortion when platforms convert audio to AAC, MP3, or Ogg Vorbis.',
          am: 'ለማስተሪንግ ከመላክ በፊት 24-bit WAV ፋይል ከ-6 dBFS እስከ -3 dBFS ቦታ (headroom) ተትቶ መውጣቱ የማስተሪንግ መሐንዲሱ ድምፁን በነፃነት እንዲያስተካክል ይረዳል። በመጨረሻም -1.0 dBTP ገደብ ማስቀመጥ ፋይሉ ወደ MP3/AAC ሲቀየር መሰንጠቅን ይከላከላል።',
          om: 'Osoo gara mastering hin ergin faayila 24-bit WAV peaks -6 dBFS hanga -3 dBFS qabu baasuun headroom gaarii kenna. True-peak -1.0 dBTP irratti kaa’uun yeroo AAC/MP3tti jijjiiramu waca ni ittisa.',
        },
      ],
      category: 'Mastering',
      author: 'Samuel Melaku',
      date: '2026-11-22',
      readMinutes: 4,
      cover: ASSETS.journalMasteringMeters,
      demo: false,
    },
  ],
  seo: {
    home: {
      title: {
        en: 'Novel Music Studio | Music Production in Adama, Ethiopia',
        am: 'ኖቬል Music Studio | በአዳማ የሙዚቃ ፕሮዳክሽን እና ቀረጻ',
        om: 'Novel Music Studio | Oomisha Muuziqaa Adaamaa, Itoophiyaa',
      },
      description: {
        en: 'Novel Music Studio in Adama, 01 Gendahara led by producer Samuel Melaku. Music production, vocal coaching, mixing, mastering, covers, remixes, nesheed, podcasts and film scoring.',
        am: 'በአዳማ 01 ገንደሀራ በሳሙኤል መላኩ የሚመራ የሙዚቃ ፕሮዳክሽን፣ ሚክሲንግ፣ ማስተሪንግ፣ ካቨር፣ ሪሚክስ፣ ነሺዳ፣ ፖድካስት እና የፊልም ሳውንድ ኮር ስቱዲዮ።',
        om: 'Novel Music Studio Adaamaa, 01 Gandahaaraa — Saamu’eel Malaakuudhaan kan gaggeeffamu. Oomisha muuziqaa, makiingii, masteringii, cover, remix, nashidaa fi podcast.',
      },
    },
  },
};
