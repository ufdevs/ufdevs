import Script from 'next/script';
import { metadata as pageMetadata } from './metadata';

export const metadata = pageMetadata;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';

const rameshJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/about/ramesh-vishwakarma-iit-patna#profilepage`,
      url: `${siteUrl}/about/ramesh-vishwakarma-iit-patna`,
      name: 'Ramesh Vishwakarma — IIT Patna | Founder & Tech Head at UFDevs LLC',
      mainEntity: { '@id': `${siteUrl}/#founder` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Ramesh Vishwakarma (IIT Patna / UFDevs)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ramesh Vishwakarma is the Founder & Technical Head of UFDevs LLC (a D-U-N-S® registered software agency), an IIT Patna BS Computer Science & Data Analytics scholar, Student Technical Council (STC) member, and Medblocks × NHA HL7 FHIR® certified engineer.',
          },
        },
        {
          '@type': 'Question',
          name: 'What major startups and apps has Ramesh Vishwakarma built?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'He engineered CLOX (Australia’s digital full-load freight marketplace), Second Innings (US senior dating app with 10,000+ MAU), Bamon’s Kitchen (US, 5,000+ MAU), InvipRide (Mumbai vehicle rental platform), iMaxx TV OTT, and 9+ live AI & consumer apps on Google Play and Apple App Store.',
          },
        },
      ],
    },
  ],
};

export default function RameshVishwakarmaLayout({ children }) {
  return (
    <>
      <Script id="ramesh-profile-jsonld" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify(rameshJsonLd)}
      </Script>
      {children}
    </>
  );
}
