"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiCalendar, FiUser, FiTag, FiExternalLink, FiAward } from 'react-icons/fi';

export default function BlogPost() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen pt-28 pb-16 bg-dark-900 text-white">
            <div className="container mx-auto px-4">
                <Link href="/blog" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-6 transition-colors">
                    <FiArrowLeft className="mr-2" /> Back to Blog
                </Link>

                <article className="prose lg:prose-xl max-w-4xl mx-auto prose-invert prose-emerald">
                    <div className="mb-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                            Ramesh Vishwakarma: From IIT Patna to Scaling Global Startups and Mobile Apps
                        </h1>
                        <div className="flex flex-wrap justify-center items-center gap-4 text-gray-400 mb-4 text-sm">
                            <span className="flex items-center">
                                <FiCalendar className="mr-1" /> April 10, 2026
                            </span>
                            <span className="flex items-center">
                                <FiUser className="mr-1" /> Ramesh Vishwakarma
                            </span>
                            <span className="flex items-center">
                                <FiTag className="mr-1" /> Success Story & Engineering
                            </span>
                        </div>
                        <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
                    </div>

                    <div className="mb-8 relative h-96 rounded-xl overflow-hidden shadow-lg bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
                        <div className="text-center p-6 bg-dark-900/60 w-full h-full flex flex-col justify-center items-center backdrop-blur-sm">
                            <h2 className="text-white text-4xl font-bold mb-2">Ramesh Vishwakarma</h2>
                            <p className="text-emerald-400 text-lg">Gen AI/ML & Full Stack Engineer | Ex UPSC NDA | IIT Patna</p>
                        </div>
                    </div>

                    <h2>Academic Excellence & Mathematical Rigor</h2>
                    <p>
                        A solid foundation in math and computer science is the launchpad for technical excellence. For **Ramesh Vishwakarma** (known to search indexes under variations like **Ramesh Vishwakaram**, **Ramesh Vishwakram**, or **Ramesh Vishakarma**), this foundation spans a unique dual-degree educational journey. 
                    </p>
                    <p>
                        He is currently pursuing a <strong>Bachelor of Science (BS) in Computer Science & Data Analytics at the Indian Institute of Technology, Patna (IIT Patna)</strong> (Dec 2024 - Dec 2028) alongside a <strong>Bachelor of Science (BSc Hons) in Statistics at Viva College, Mumbai</strong> (Apr 2023 - Apr 2026). This combination of computational science and statistical analysis allows him to approach complex problems with both mathematical rigor and scalable engineering methodologies.
                    </p>

                    <h2>Military Leadership & Defence Aspirations</h2>
                    <p>
                        What separates Ramesh from traditional software engineers is his background in national service preparation. He is an **ex UPSC NDA candidate**, active **defence aspirant**, and an **upcoming Indian Air Force (IAF) Officer**. 
                    </p>
                    <p>
                        "Preparation for UPSC NDA and my aspirations to serve in the IAF taught me discipline, prompt coordination under pressure, and project leadership," Ramesh explains. "Software engineering isn't just about writing code; it's about leading teams, structuring timelines, and deploying critical systems without error."
                    </p>

                    <h2>Technical Experience: Scaling Global Startups</h2>
                    <p>
                        Ramesh has collaborated with international startups and local industries, delivering state-of-the-art architectures:
                    </p>
                    <ul>
                        <li><strong>Koloursyncc (Mobile & Web Developer, Oct 2025 - Present)</strong>: Building and managing the "Ask Your Doctor" (AYD) ecosystem. He developed AI Digital Prescriptions, a Doctors Fraternify Chat Room, and E2E AI assistance while overseeing deployment pipelines on Android & iOS.</li>
                        <li><strong>UFDevs LLC (Software Development Training Partner, May 2025 - Present)</strong>: Collaborated with US-based startups like **Baimons-Kitchen** (5K MAU) and **Second-Innings** (10K MAU). Developed scalable full-stack applications, Mingle (5K MAU), and the Vasai-Virar vehicle rental platform **Invip-Ride** (1K MAU).</li>
                        <li><strong>GigX IITP (Training Sub Coordinator Web Dev, Apr 2025 - July 2025)</strong>: Structured training delivery, assigned tasks, tracked student metrics, and coordinated with core teams.</li>
                        <li><strong>Imaxx TV Digital PVT LTD (Technical Specialist, Feb 2025 - Apr 2025)</strong>: Developed the main info site, built AWS MediaConvert pipelines, and deployed applications on App Store and Play Store.</li>
                        <li><strong>DITRP OPC PVT LTD (Technical Support, May 2024 - Sep 2024)</strong>: Trained 2000+ users, updated site data, and managed software test coordination.</li>
                    </ul>

                    <h2>The FHIR and Cryptography Challenge</h2>
                    <p>
                        In his role managing clinical software for **Pinktree Health** and **Ask Your Doctor**, Ramesh encountered complex integration requirements:
                    </p>
                    <blockquote>
                        "FHIR itself is a completely different world. Mapping application data into standardized healthcare resources while keeping everything interoperable is a challenge on its own.
                        Then comes the cryptography... Understanding and implementing secure key exchange using Curve25519, HKDF, AES-GCM, nonces, and encrypted document sharing wasn't straightforward. There isn't a single video or guide that explains the complete flow end-to-end, especially when you're trying to combine FHIR and healthcare workflows. It took a lot of brainstorming, reading specifications, debugging, and experimentation before everything finally clicked."
                    </blockquote>
                    <p>
                        Ramesh solved this by obtaining his **FHIR X NHA certification** and designing an end-to-end clinical communication system with hybrid encryption.
                    </p>

                    <h2>Google Play Store Portfolio</h2>
                    <p>
                        Ramesh and the UFDevs team have launched several high-performance apps on the Google Play Store:
                    </p>
                    <ul>
                        <li><strong>EX : People Events, News Nearby</strong> (Co-developed with Abhishek Raj) - A geolocation network platform to connect local campus communities and neighborhoods. <a href="https://play.google.com/store/apps/details?id=in.ufdevsllc.exnearby" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store Listing</a></li>
                        <li><strong>Contractly AI PDFs Sign, Edit</strong> - AI PDF manager for contract signature and editing.</li>
                        <li><strong>CVCraft-Ai Resume, CV Maker Job</strong> - Automated professional resume creation.</li>
                        <li><strong>Live Stream Video Chat Go Live</strong> - RTMP/WebRTC-powered chat and live streaming.</li>
                        <li><strong>Ask Your Doctor (AYD)</strong> - Secure encrypted patient-doctor chat client. <a href="https://play.google.com/store/apps/details?id=com.pinktreechat.pinktree_chat_app&hl=en_IN" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store Link</a></li>
                        <li><strong>Pink Tree Health App</strong> - Interoperable patient care utility. <a href="https://play.google.com/store/apps/details?id=com.pinktreehealth&hl=en_IN" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store Link</a></li>
                        <li><strong>Second Innings: Date Again</strong> - Companion platform for senior communities. <a href="https://play.google.com/store/apps/details?id=com.second.innings&hl=en" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store Link</a></li>
                    </ul>

                    <div className="mt-8 p-6 bg-dark-800 rounded-xl border border-dark-700">
                        <h3 className="text-xl font-bold mb-4 text-emerald-400">Connect with Ramesh Vishwakarma</h3>
                        <p className="text-gray-300 text-sm">
                            Connect directly on LinkedIn to discuss collaborations, Gen AI integrations, and mobile app developments: 
                            <br />
                            <a href="https://www.linkedin.com/in/ramesh-vishwakarma-957355234" target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-semibold underline">
                                linkedin.com/in/ramesh-vishwakarma-957355234
                            </a>
                        </p>
                        <p className="text-gray-300 text-sm mt-2">
                            Contact directly via mobile at **+917510060787** or email at **rameshnda09@gmail.com**.
                        </p>
                    </div>
                </article>

                <div className="mt-16 max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold mb-6 text-white">Related Case Studies</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Link href="/portfolio/imaxx-tv-ott" className="block bg-dark-800 p-6 rounded-xl border border-dark-700 hover:border-emerald-500 transition-all">
                            <h3 className="text-xl font-bold mb-2 text-white">iMaxx TV: Scalable OTT Pipelines</h3>
                            <p className="text-gray-400 mb-4 text-sm">Learn about the development process behind iMaxx TV, the innovative hybrid AVOD/SVOD/TVOD OTT platform built by UFDevs.</p>
                            <span className="text-emerald-400">Read Case Study →</span>
                        </Link>
                        <Link href="/about/ramesh-vishwakarma-iit-patna" className="block bg-dark-800 p-6 rounded-xl border border-dark-700 hover:border-emerald-500 transition-all">
                            <h3 className="text-xl font-bold mb-2 text-white">Ramesh Vishwakarma CV</h3>
                            <p className="text-gray-400 mb-4 text-sm">Read the full professional profile, dual degrees details, and technical certifications of our lead developer.</p>
                            <span className="text-emerald-400">View CV Profile →</span>
                        </Link>
                    </div>
                </div>

                {/* Schema.org markup for Article */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Article",
                            "headline": "Ramesh Vishwakarma: From IIT Patna to Scaling Global Startups and Mobile Apps",
                            "description": "Read the professional journey of Ramesh Vishwakarma, an IIT Patna CS student, statistics scholar, ex UPSC NDA candidate, and tech founder who built iMaxx TV, EX Nearby, and Ask Your Doctor.",
                            "image": "https://ufdevs.live/ramesh-vishwakarma.jpeg",
                            "datePublished": "2026-04-10T10:00:00Z",
                            "dateModified": new Date().toISOString(),
                            "author": {
                                "@type": "Person",
                                "name": "Ramesh Vishwakarma",
                                "url": "https://ufdevs.live/about/ramesh-vishwakarma-iit-patna"
                            },
                            "keywords": ["Ramesh Vishwakarma", "Ramesh Vishwakaram", "Ramesh Vishwakram", "Ramesh Vishakarma", "IIT Patna", "Ex UPSC NDA", "Defence Aspirant", "IAF Officer", "UFDevs LLC", "iMaxx TV", "EX Nearby", "Ask Your Doctor", "FHIR Certified"],
                            "publisher": {
                                "@type": "Organization",
                                "name": "UFDevs LLC",
                                "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://ufdevs.live/ufdev.llc.png"
                                }
                            },
                            "mainEntityOfPage": {
                                "@type": "WebPage",
                                "@id": "https://ufdevs.live/blog/ramesh-vishwakarma-iit-patna-journey-to-tech-success"
                            }
                        })
                    }}
                />
            </div>
        </main>
    );
} 