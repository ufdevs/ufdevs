const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

export const metadata = {
  title: 'Ramesh Vishwakarma — IIT Patna CS | Founder & Tech Head at UFDevs LLC | HL7 FHIR® & GenAI Engineer',
  description:
    'Ramesh Vishwakarma is the Founder & Technical Head of D-U-N-S® registered UFDevs LLC, IIT Patna BS CS & Data Analytics scholar, Student Technical Council member, and Medblocks × NHA HL7 FHIR® certified engineer. Builder of CLOX (AU), Second Innings (10K+ MAU, US), Bamon’s Kitchen, InvipRide, and 9+ AI apps.',
  keywords: [
    'Ramesh Vishwakarma',
    'Ramesh Vishwakarma IIT Patna',
    'Ramesh Vishwakarma UFDevs',
    'Ramesh Vishwakaram',
    'UFDevs LLC Founder',
    'IIT Patna Full Stack Winner',
    'Medblocks HL7 FHIR Certified',
    'Flutter Python Next.js Engineer India',
    'Ex UPSC NDA Tech Founder',
    'Mumbai Full Stack Architect',
  ],
  openGraph: {
    title: 'Ramesh Vishwakarma — IIT Patna | Founder & Tech Head at UFDevs LLC',
    description:
      'IIT Patna CS scholar, Medblocks HL7 FHIR® specialist, and D-U-N-S® registered agency founder shipping global apps for US, Australia & India.',
    url: `${siteUrl}/about/ramesh-vishwakarma-iit-patna`,
    siteName: 'UFDevs LLC',
    locale: 'en_US',
    type: 'profile',
    images: [
      {
        url: '/rameshvishwakarma.jpeg',
        width: 1200,
        height: 1600,
        alt: 'Ramesh Vishwakarma — Founder & Tech Head at UFDevs LLC (IIT Patna)',
      },
      {
        url: '/images/og/ramesh_iitp_full_stack_winner.jpeg',
        width: 1200,
        height: 900,
        alt: 'Ramesh Vishwakarma IIT Patna Full Stack Winner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ramesh Vishwakarma — IIT Patna | UFDevs LLC Founder',
    description:
      'GenAI, Flutter & Full-Stack Architect behind CLOX (AU), Second Innings (10K+ MAU, US), InvipRide & 8 live Google Play apps.',
    images: ['/rameshvishwakarma.jpeg'],
  },
  alternates: {
    canonical: `${siteUrl}/about/ramesh-vishwakarma-iit-patna`,
  },
};
