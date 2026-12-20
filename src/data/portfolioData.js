export const CREDENTIALS_AND_AWARDS = [
  {
    id: 'duns',
    title: 'D-U-N-S® Registered Global Entity',
    subtitle: 'Dun & Bradstreet Verified • UFDevs LLC',
    description:
      'Officially verified by Dun & Bradstreet (D-U-N-S) for international B2B procurement, US & Australian enterprise contracting, and global startup compliance.',
    image: '/images/og/duns.png',
    badge: 'Global Trust',
    link: null,
    linkLabel: 'Verified Business Identity',
  },
  {
    id: 'fhir-medblocks',
    title: 'HL7 FHIR® Certified Specialist',
    subtitle: 'Medblocks × NHA Clinical Interoperability',
    description:
      'Certified in standardized HL7 FHIR healthcare data modeling, clinical interoperability, and HIPAA/NHA-aligned E2E encrypted medical systems.',
    image: null,
    badge: 'Healthcare AI',
    link: 'https://medblocks.com/certificates/92dc991d-9d39-4f46-8790-390353c1d203',
    linkLabel: 'Verify Certificate',
  },
  {
    id: 'iitp-fullstack',
    title: 'IIT Patna Full Stack Winner',
    subtitle: '2nd Place • Full Stack Web Dev Competition',
    description:
      'Awarded at Indian Institute of Technology (IIT) Patna for shipping high-concurrency full-stack architecture under competitive engineering constraints.',
    image: '/images/og/ramesh_iitp_full_stack_winner.jpeg',
    badge: 'IIT Patna Award',
    link: 'https://www.instagram.com/p/DJT-QJQzHR7/?bqrl=NHphOXAxZTR1bHl2',
    linkLabel: 'View Proof',
  },
  {
    id: 'iitp-winner',
    title: 'IIT Patna Web Dev Winner',
    subtitle: '2nd Place • Web Engineering Excellence',
    description:
      'Recognized at IIT Patna for UI precision, performance optimization, and production-grade web architecture.',
    image: '/images/og/ramesh_iitp_winner.jpeg',
    badge: 'IIT Patna Award',
    link: 'https://www.instagram.com/p/DHBazXozg4g/?bqrl=MXRjMXA2Y3A5dHJtNg==',
    linkLabel: 'View Proof',
  },
  {
    id: 'iitp-stc',
    title: 'IIT Patna STC Member',
    subtitle: 'Student Technical Council • IIT Patna',
    description:
      'Active technical leadership and mentorship within IIT Patna’s Student Technical Council, driving engineering cohorts and hackathons.',
    image: '/images/og/ramesh_iitp_stc_member.jpeg',
    badge: 'Leadership',
    link: 'https://www.instagram.com/p/DVqerfnk6Kw/?cnvx=MWJvdmpycnpwZnBqYg==',
    linkLabel: 'View Post',
  },
];

export const CLIENT_AND_PRODUCT_PORTFOLIO = [
  {
    id: 'clox',
    title: 'CLOX — Australian Freight Marketplace',
    shortTitle: 'CLOX Logistics',
    region: 'Australia',
    category: 'Global Clients',
    featured: true,
    metric: 'Full-Load Freight • AU',
    status: 'Backend Live • Apps in Progress',
    description:
      'Modernising Australian Logistics. Australia’s digital full-load freight marketplace connecting senders with vetted heavy vehicle operators, backed by a planned Protected Payment system. UFDevs engineered the core backend architecture with Android & iOS apps in active development.',
    tags: ['Backend Architecture', 'Logistics Tech', 'Node.js / Cloud', 'Android & iOS (WIP)'],
    links: [{ label: 'Visit clox.com.au', url: 'https://clox.com.au/', type: 'web' }],
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    borderAccent: 'border-amber-500/30',
  },
  {
    id: 'second-innings',
    title: 'Second Innings: Date Again',
    shortTitle: 'Second Innings',
    region: 'United States',
    category: 'Global Clients',
    featured: true,
    metric: '10,000+ MAU',
    status: 'Live on Android & iOS',
    description:
      'US-based companionship and dating platform for senior communities scaling past 10K+ Monthly Active Users. Built full-stack by UFDevs with Flutter (Android & iOS), Python microservices, and an integrated AI Astrology compatibility engine.',
    tags: ['Flutter (iOS & Android)', 'Python', 'Astrology AI', 'Full Stack'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.second.innings',
        type: 'play',
      },
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/second-innings-date-again/id6745391445',
        type: 'apple',
      },
    ],
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    borderAccent: 'border-rose-500/30',
  },
  {
    id: 'bamons-kitchen',
    title: "Bamon's Kitchen",
    shortTitle: "Bamon's Kitchen",
    region: 'United States',
    category: 'Global Clients',
    featured: true,
    metric: '5,000+ MAU • US',
    status: 'Production Web & Backend',
    description:
      'US startup web and backend platform for authentic home-style Indian tiffin subscriptions and catering. Engineered with high-converting UX, recurring order workflows, and local SEO.',
    tags: ['Web Platform', 'Backend API', 'Ordering Engine', 'SEO'],
    links: [
      { label: 'Visit bamonskitchen.com', url: 'https://www.bamonskitchen.com/', type: 'web' },
    ],
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderAccent: 'border-emerald-500/30',
  },
  {
    id: 'imaxx-tv',
    title: 'iMaxx TV OTT Platform',
    shortTitle: 'iMaxx TV',
    region: 'Global / India',
    category: 'Global Clients',
    featured: true,
    metric: 'AVOD / SVOD / TVOD',
    status: 'Production OTT',
    description:
      'Hybrid OTT streaming ecosystem supporting AVOD, SVOD, and TVOD monetization with AWS MediaConvert transcoding pipelines, admin analytics, and multi-screen playback.',
    tags: ['React.js', 'Node.js', 'AWS MediaConvert', 'OTT Streaming'],
    links: [
      { label: 'Case Study', url: '/portfolio/imaxx-tv-ott', type: 'internal' },
      { label: 'Live Site', url: 'https://www.imaxxtvdigital.com/', type: 'web' },
    ],
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderAccent: 'border-cyan-500/30',
  },
  {
    id: 'invipride',
    title: 'InvipRide — Smart Vehicle Rental Platform',
    shortTitle: 'InvipRide',
    region: 'India',
    category: 'Global Clients',
    featured: true,
    metric: '1,000+ MAU • Mobility',
    status: 'Live Web & Mobility Platform',
    description:
      'Full-stack vehicle and two-wheeler rental booking platform serving Mumbai & Vasai-Virar with real-time fleet availability, KYC verification, dynamic pricing, and instant reservation workflows.',
    tags: ['Next.js / React', 'Node.js', 'Fleet Booking', 'Local SEO'],
    links: [{ label: 'Visit invipride.com', url: 'https://invipride.com/', type: 'web' }],
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    borderAccent: 'border-lime-500/30',
  },
  {
    id: 'pitchers-ai',
    title: 'Pitchers AI',
    shortTitle: 'Pitchers AI',
    region: 'Global',
    category: 'GenAI & SaaS',
    featured: false,
    metric: 'AI Lead Gen SaaS',
    status: 'Live Web App',
    description:
      'AI-powered B2B lead discovery and outreach intelligence platform connecting founders and agencies with high-intent decision makers.',
    tags: ['Next.js', 'GenAI', 'SaaS', 'Automation'],
    links: [{ label: 'Launch App', url: 'https://pitchers.ufdevs.live/', type: 'web' }],
    accent: 'from-violet-500/20 via-purple-500/10 to-transparent',
    borderAccent: 'border-violet-500/30',
  },
  {
    id: 'ai-contract-maker',
    title: 'AI Contract Maker (Contractly)',
    shortTitle: 'AI Contract Maker',
    region: 'Global',
    category: 'GenAI & SaaS',
    featured: false,
    metric: 'LegalTech AI',
    status: 'Google Play Live',
    description:
      'AI-driven PDF contract generator, clause editor, and e-signature mobile utility enabling freelancers and startups to draft and sign agreements in seconds.',
    tags: ['GenAI', 'PDF Engine', 'E-Sign', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.ufdevsllc.pdfgenai',
        type: 'play',
      },
    ],
    accent: 'from-blue-500/20 via-indigo-500/10 to-transparent',
    borderAccent: 'border-blue-500/30',
  },
  {
    id: 'ai-resume-maker',
    title: 'AI Resume Maker (CVCraft)',
    shortTitle: 'CVCraft AI',
    region: 'Global',
    category: 'GenAI & SaaS',
    featured: false,
    metric: 'ATS-Ready AI',
    status: 'Google Play Live',
    description:
      'Intelligent CV and resume builder using LLM optimization to tailor bullet points, keywords, and formatting for corporate ATS screening.',
    tags: ['LLM', 'Flutter', 'PDF Generation', 'CareerTech'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.ufdevsllc.cvcraft',
        type: 'play',
      },
    ],
    accent: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    borderAccent: 'border-teal-500/30',
  },
  {
    id: 'ai-expense-tracker',
    title: 'AI Expense Tracker',
    shortTitle: 'AI Expense Tracker',
    region: 'Global',
    category: 'GenAI & SaaS',
    featured: false,
    metric: 'FinTech AI',
    status: 'Google Play Live',
    description:
      'Smart personal finance and automated expense categorization app powered by AI insights, budgeting alerts, and spending analytics.',
    tags: ['FinTech', 'AI Analytics', 'Mobile App', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.aifinance.ai_finance_tracker',
        type: 'play',
      },
    ],
    accent: 'from-emerald-500/20 via-green-500/10 to-transparent',
    borderAccent: 'border-emerald-500/30',
  },
  {
    id: 'photo-gpt',
    title: 'PhotoGPT: Trending Image Prompt',
    shortTitle: 'PhotoGPT',
    region: 'Global',
    category: 'GenAI & SaaS',
    featured: false,
    metric: 'AI Image Prompts',
    status: 'Google Play Live • v1.1.2',
    description:
      'Discover trending photo prompts and generate detailed AI image prompts for realistic portraits, cinematic photography, GTA-style scenes, fashion, anime, and digital art.',
    tags: ['PhotoGPT', 'GenAI Vision', 'Prompt Studio', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.photogpt.image_prompt',
        type: 'play',
      },
    ],
    accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
    borderAccent: 'border-fuchsia-500/30',
  },
  {
    id: 'exnow',
    title: 'ExNow: People & Events Nearby',
    shortTitle: 'ExNow',
    region: 'India',
    category: 'Consumer Apps',
    featured: false,
    metric: 'Geospatial Social',
    status: 'Google Play Live • v1.10.2',
    description:
      'ExNow (exnow.in) helps you discover people, local events, and community discussions happening nearby with real-time geospatial discovery.',
    tags: ['ExNow', 'Geospatial', 'Real-Time', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.ufdevsllc.exnearby',
        type: 'play',
      },
      {
        label: 'Visit exnow.in',
        url: 'https://exnow.in',
        type: 'web',
      },
    ],
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    borderAccent: 'border-sky-500/30',
  },
  {
    id: 'crowdcast',
    title: 'CrowdCast',
    shortTitle: 'CrowdCast',
    region: 'Global',
    category: 'Consumer Apps',
    featured: false,
    metric: 'Live Social',
    status: 'Google Play Live',
    description:
      'Real-time community broadcasting and interactive crowd engagement mobile platform built for low-latency mobile experiences.',
    tags: ['Real-Time', 'Streaming', 'Mobile App', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.ufdevs.crowdcast',
        type: 'play',
      },
    ],
    accent: 'from-orange-500/20 via-red-500/10 to-transparent',
    borderAccent: 'border-orange-500/30',
  },
  {
    id: 'ai-astrology',
    title: 'GPTAstro: Rashifal Astrology AI',
    shortTitle: 'GPTAstro / AstroGPT',
    region: 'Global',
    category: 'Consumer Apps',
    featured: false,
    metric: 'Hindi & English AI',
    status: 'Google Play Live • v1.3.0',
    description:
      'Daily horoscope (Aaj Ka Rashifal), free Kundli, birth chart, Kundli matching, and numerology with an AI astrologer in Hindi and English.',
    tags: ['GPTAstro', 'AstroGPT', 'Kundli AI', 'Rashifal'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.ufdevs.astrologyai',
        type: 'play',
      },
    ],
    accent: 'from-indigo-500/20 via-violet-500/10 to-transparent',
    borderAccent: 'border-indigo-500/30',
  },
  {
    id: 'ai-dating-app',
    title: 'MateGPT: AI Dating App',
    shortTitle: 'MateGPT',
    region: 'Global',
    category: 'Consumer Apps',
    featured: false,
    metric: '12 Languages • Voice AI',
    status: 'Google Play Live • v1.8.4',
    description:
      'Freemium AI dating app with virtual companions, AI girlfriend & AI boyfriend chat, live AI voice calls, and 12-language localization.',
    tags: ['MateGPT', 'AI Companion', 'Voice Chat', 'Android'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=in.ai.dating',
        type: 'play',
      },
    ],
    accent: 'from-pink-500/20 via-rose-500/10 to-transparent',
    borderAccent: 'border-pink-500/30',
  },
  {
    id: 'sheru-bhai',
    title: 'Sheru Bhai: Mumbai Mission',
    shortTitle: 'Sheru Bhai',
    region: 'India / Global',
    category: 'Coming Soon',
    featured: true,
    metric: 'Action Game • 2026',
    status: 'Coming Soon',
    image: '/images/sheru-bhai-mumbai-mission.png',
    description:
      'High-octane Mumbai street-action mobile game currently in development at UFDevs Studio. Featuring stylized 3D-inspired Mumbai missions, custom physics, and original character art.',
    tags: ['Game Dev', 'Mobile Action', 'Coming Soon', 'UFDevs Studio'],
    links: [{ label: 'Request Early Access', url: '/contact', type: 'internal' }],
    accent: 'from-amber-500/25 via-orange-500/15 to-transparent',
    borderAccent: 'border-amber-500/40',
  },
];

export const AEO_FAQS = [
  {
    question: 'Why do US, Australian, and Indian startups hire UFDevs?',
    answer:
      'UFDevs (UFDevs LLC) is a Dun & Bradstreet (D-U-N-S) registered engineering partner led by IIT Patna Computer Science & Data Analytics scholar Ramesh Vishwakarma. We have shipped production backends, Flutter mobile apps, and AI SaaS products for global clients including CLOX (Australia), Second Innings (US, 10K+ MAU), and Bamon’s Kitchen (US).',
  },
  {
    question: 'What is UFDevs’ expertise in AI, Flutter, Next.js, and Healthcare (FHIR)?',
    answer:
      'UFDevs specializes in full-stack Next.js web platforms, cross-platform Flutter & React Native mobile apps (10+ live apps on Google Play and Apple App Store), Python/Node.js backends, and HL7 FHIR clinical interoperability (Medblocks × NHA certified) with Curve25519 + AES-GCM end-to-end encryption.',
  },
  {
    question: 'Can UFDevs build marketplace backends and dual Android/iOS apps like CLOX or Second Innings?',
    answer:
      'Yes. For CLOX in Australia, UFDevs engineered the full-load freight marketplace backend with Android & iOS apps in progress. For Second Innings in the US, we built the complete Flutter Android & iOS apps, Python backend, and AI astrology engine serving 10,000+ monthly active users.',
  },
  {
    question: 'How much does it cost and how fast can UFDevs ship an MVP?',
    answer:
      'Projects start from ₹30,000 ($500 USD) for lean MVPs and scale to ₹3–8 Lakh+ ($4,000–$15,000+ USD) for full-stack AI, OTT, logistics, or HIPAA/FHIR-grade platforms. Most MVPs ship in 3 to 6 weeks with direct founder-led engineering.',
  },
];

