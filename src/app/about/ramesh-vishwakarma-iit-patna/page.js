"use client";

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft, FiLinkedin, FiGithub, FiMail, FiPhone, FiAward, FiCode, FiMonitor, FiSmartphone, FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';
import SectionReveal from '../../../components/common/SectionReveal';

export default function RameshVishwakarmaPage() {
    const baseUrl =
        typeof window !== 'undefined'
            ? window.location.origin
            : process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://ufdevs.live';
    useEffect(() => {
        // Scroll to top on page load
        window.scrollTo(0, 0);
    }, []);

    const skills = [
        { name: 'Languages', items: ['Python', 'JavaScript', 'Dart', 'Java', 'XML'] },
        { name: 'Frameworks', items: ['Next JS', 'Tailwind CSS', 'React JS', 'Flutter (MVVM)', 'Node JS (MVC)', 'AI/ML (MCP)'] },
        { name: 'Cloud & Database', items: ['MongoDB', 'Postgres SQL', 'Firebase', 'Supabase', 'AWS', 'Docker', 'Digital Oceans'] },
        { name: 'Interoperability & Security', items: ['FHIR Standards', 'Curve25519', 'HKDF Key Exchange', 'AES-GCM Encryption', 'NHA Certification'] },
        { name: 'Other Skills', items: ['Github', 'Prompt Engineering', 'Team & Project Management', 'Coordination', 'UPSC NDA Prep'] }
    ];

    const projects = [
        {
            title: "EX : People Events, News Nearby",
            description: "Discover nearby communities, local events, campus networks, and neighborhood conversations. Co-developed with Abhishek Raj.",
            link: "https://play.google.com/store/apps/details?id=in.ufdevsllc.exnearby",
            technologies: ["Flutter", "Node.js", "MongoDB", "Geospatial APIs"],
            value: "Pre-registration"
        },
        {
            title: "Contractly AI PDFs Sign, Edit",
            description: "AI-powered PDF generation, editing, and electronic signature platform. Certified production app.",
            link: "https://play.google.com/store/apps/details?id=in.ufdevsllc.pdfgenai",
            technologies: ["React JS", "Node JS", "GenAI", "PDF Processing"],
            value: "Production"
        },
        {
            title: "CVCraft-Ai Resume, CV Maker Job",
            description: "AI-driven professional CV and Resume builder. Optimized for job application processes.",
            link: "https://play.google.com/store/apps/details?id=in.ufdevsllc.cvcraft",
            technologies: ["Next JS", "Tailwind CSS", "OpenAI APIs"],
            value: "In review"
        },
        {
            title: "Live Stream Video Chat Go Live",
            description: "High-performance live streaming and instant video chat application.",
            link: "https://play.google.com/store/apps/details?id=in.ufdevs.uff",
            technologies: ["Flutter", "WebRTC", "Socket.io"],
            value: "Production"
        },
        {
            title: "Ask Your Doctor (AYD)",
            description: "E2E encrypted doctor communication, chat rooms, and AI digital prescription systems for Pink Tree Health.",
            link: "https://play.google.com/store/apps/details?id=com.pinktreechat.pinktree_chat_app",
            technologies: ["Flutter", "Node.js", "FHIR", "Curve25519"],
            value: "Production"
        },
        {
            title: "Pink Tree Health",
            description: "Standardized healthcare resources and secure medical communication workflows.",
            link: "https://play.google.com/store/apps/details?id=com.pinktreehealth",
            technologies: ["Flutter", "PostgreSQL", "FHIR Interoperability"],
            value: "Production"
        },
        {
            title: "Second Innings: Date Again",
            description: "Dating and companionship mobile application tailored for senior communities. 10K+ MAU.",
            link: "https://play.google.com/store/apps/details?id=com.second.innings",
            technologies: ["Flutter", "Firebase", "NodeJS"],
            value: "Production"
        },
        {
            title: "iMaxx TV OTT Platform",
            description: "Global OTT platform development with AWS media pipeline (MediaConvert), AVOD/SVOD/TVOD systems.",
            link: "https://www.imaxxtvdigital.com/",
            technologies: ["React", "Node.js", "AWS", "Firebase"],
            value: "₹8 Lakh+"
        },
        {
            title: "EmpowerHR (Employee Management)",
            description: "Scalable MVC backend managing attendance, leave, payroll, tasking, and projects.",
            link: "https://ufdevs.com/portfolio",
            technologies: ["NodeJS", "ReactJS", "MongoDB"],
            value: "Production"
        },
        {
            title: "AI-Powered Leads Providers (SaaS)",
            description: "AI automation for auto follow-ups, pitches, cold DMs, and responses generating millions of leads.",
            link: "https://ufdevs.com/portfolio",
            technologies: ["NextJS", "NodeJS", "AI Automation"],
            value: "SaaS"
        }
    ];

    const experiences = [
        {
            position: "Mobile and Web Apps Developer",
            company: "Koloursyncc",
            period: "Oct 2025 - Present",
            description: "Building and managing Ask Your Doctor (AYD) Flutter, Node, React apps. Built AI Digital Prescription, Doctors Fraternify Chat Room, and E2E AI assistance. Managing secure clouds and dual mobile deployments (Android/iOS)."
        },
        {
            position: "Software Development Training Partner",
            company: "UFDevs LLC",
            period: "May 2025 - Present (Freelancing)",
            description: "Collaborated with US-based startups including Baimons-Kitchen (5K MAU) and Second-Innings (10K MAU). Developed scalable full-stack Flutter & Node.js apps including Mingle (5K MAU) and Vasai-Virar vehicle rental Invip-Ride (1K MAU)."
        },
        {
            position: "Training Sub Coordinator Web Dev",
            company: "GigX IITP",
            period: "April 2025 - July (Freelancing)",
            description: "Assisted in web development training delivery, assigned tasks, tracked student progress, resolved doubts, and coordinated with the core team for program execution."
        },
        {
            position: "Technical Specialist",
            company: "Imaxx Tv Digital PVT LTD",
            period: "Feb 2025 - April 2025",
            description: "Developed IMAXX TV info site, integrated AWS MediaConvert pipeline, managed the administration dashboard, fixed complex issues, and deployed applications to App/Play Store."
        },
        {
            position: "Technical Support & Data Entry",
            company: "DITRP OPC PVT LTD",
            period: "May 2024 - Sep 2024",
            description: "Trained 2000+ users, updated catalog data, resolved technical customer queries, and assisted the CEO with software testing."
        }
    ];

    const education = [
        {
            degree: "BS in Computer Science & Data Analytics",
            institution: "Indian Institute of Technology, Patna",
            period: "Dec 2024 - Dec 2028",
            details: "Comprehensive training in software systems, data engineering, and data analytics at one of India's top institutes."
        },
        {
            degree: "BSc (Hons) in Statistics",
            institution: "Viva College, Mumbai",
            period: "Apr 2023 - Apr 2026",
            details: "Specialized in statistical modeling, computational metrics, and mathematical applications."
        },
        {
            degree: "Defence & Leadership Track",
            institution: "UPSC NDA Candidate & Defence Aspirant",
            period: "Active",
            details: "Ex-UPSC NDA candidate, defence aspirant, and upcoming Indian Air Force (IAF) Officer."
        }
    ];

    const achievements = [
        "Gen AI/ML & Full Stack Engineer | Worked with 5+ International Startups",
        "FHIR X NHA Certified Healthcare Technology Specialist",
        "Expert in secure cryptography: implemented Curve25519 key exchange, HKDF, AES-GCM, and nonces in healthcare apps",
        "Ex UPSC NDA Candidate & Defence Aspirant (Upcoming IAF Officer)",
        "2nd Place - Full Stack Web Dev Competition, IIT Patna (May 2025)",
        "2nd Place - Web Development Competition, IIT Patna (Mar 2025)",
        "Key partner of UFDevs LLC, managing premium portfolio projects (Contractly AI, CVCraft-Ai, EX Events)"
    ];

    return (
        <main className="min-h-screen pt-28 pb-16 bg-dark-900 text-white">
            <div className="container mx-auto px-4">
                {/* Back link */}
                <Link href="/about" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-8">
                    <FiArrowLeft className="mr-2" /> Back to About
                </Link>

                {/* Profile Header */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        <div className="md:col-span-1">
                            <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 p-3 rounded-xl shadow-lg">
                                <div className="relative h-96 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-lg overflow-hidden">
                                    <img 
                                        src="/rameshvishwakarma.jpeg" 
                                        alt="Ramesh Vishwakarma profile picture - Gen AI & Full Stack Engineer profile image" 
                                        title="Ramesh Vishwakarma profile pic / image"
                                        className="w-full h-full object-cover object-center"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-40"></div>
                                </div>
                            </div>
                            <div className="mt-6 space-y-4">
                                <div className="flex items-center">
                                    <FiMail className="text-emerald-400 mr-3" />
                                    <a href="mailto:rameshnda09@gmail.com" className="text-gray-300 hover:text-emerald-400">rameshnda09@gmail.com</a>
                                </div>
                                <div className="flex items-center">
                                    <FiPhone className="text-emerald-400 mr-3" />
                                    <a href="tel:+917510060787" className="text-gray-300 hover:text-emerald-400">+91 751 006 0787</a>
                                </div>
                                <div className="flex space-x-4 mt-4">
                                    <a
                                        href="https://www.linkedin.com/in/ramesh-vishwakarma-957355234/"
                                        target="_blank"
                                        rel="noopener noreferrer me"
                                        className="bg-dark-800 hover:bg-dark-700 text-emerald-400 p-2 rounded-full transition"
                                    >
                                        <FiLinkedin size={20} />
                                    </a>
                                    <a
                                        href="https://github.com/ufdevs"
                                        target="_blank"
                                        rel="noopener noreferrer me"
                                        className="bg-dark-800 hover:bg-dark-700 text-emerald-400 p-2 rounded-full transition"
                                    >
                                        <FiGithub size={20} />
                                    </a>
                                    <a
                                        href="https://ufdevs.me"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-dark-800 hover:bg-dark-700 text-emerald-400 p-2 rounded-full transition"
                                    >
                                        <FiExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>                        <div className="md:col-span-2">
                            <div className="mb-6">
                                <h1 className="text-4xl font-bold mb-2 text-white">Ramesh Vishwakarma</h1>
                                <p className="text-xl text-emerald-400 mb-4">Gen AI/ML & Full Stack Engineer | Tech Head at UFDevs | Ex UPSC NDA</p>
                                <p className="text-gray-300 mb-6 font-semibold">
                                    Gen AI/ML & Full Stack Engineer | Worked with 5+ International Startups | Specialist in Cross-Platform Mobile (Flutter) & Scalable Backends (Node.js/Flask/PostgreSQL) | FHIR X NHA Certified
                                </p>
                                <p className="text-gray-300 mb-6">
                                    Experienced full-stack software engineer and technical leader managing all aspects of development services at UFDevs (Unfiltered Developers) and Pinktree Health. Currently pursuing a BS in Computer Science & Data Analytics at the **Indian Institute of Technology, Patna** (IIT Patna) alongside a BSc (Hons) in Statistics at **Viva College, Mumbai**. 
                                </p>
                                <p className="text-gray-300 mb-6">
                                    Beyond software systems, I am an ex-UPSC NDA candidate, a passionate defence aspirant, and an upcoming Indian Air Force (IAF) Officer, blending strict leadership discipline with complex technical architectures.
                                </p>
                                <p className="text-gray-300 mb-6">
                                    Known also as Ramesh Vishwakaram or Ramesh Vishwakram in search indexes, I have delivered premium web and mobile solutions for international clients. My expertise stretches into healthcare interoperability (FHIR standard mapping, secure healthcare flows) and complex cryptography (Curve25519 secure key exchanges, HKDF, AES-GCM, nonces, and encrypted medical document sharing).
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3 mb-8">
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">React JS</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">Next JS</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">Node.js (MVC)</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">Gen AI/ML (MCP)</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">Flutter (MVVM)</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">FHIR & NHA Certified</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">IIT Patna</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">Viva College Mumbai</span>
                                <span className="bg-emerald-900/30 text-emerald-400 text-sm px-3 py-1 rounded-full">UPSC NDA</span>
                            </div>

                            <div className="mb-8">
                                <Link
                                    href="/contact"
                                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 inline-flex items-center justify-center font-medium shadow-lg shadow-emerald-900/20"
                                >
                                    Contact Me
                                </Link>
                            </div>
                        </div>
                    </div>
                </SectionReveal>

                {/* Secondary Image */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.1}
                    className="mb-16"
                >
                    <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 p-3 rounded-xl shadow-lg">
                        <div className="h-96 overflow-hidden rounded-lg relative">
                            <img 
                                                                src="/ramesh2.jpeg" 
                                                                alt="Ramesh Vishwakarma image / photo - working on mobile and web apps" 
                                                                title="Ramesh Vishwakarma image / pic"
                                                                className="w-full h-full object-cover object-center"
                                                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-30"></div>
                        </div>
                        <div className="text-center mt-3 text-gray-300 text-sm">
                            Ramesh Vishwakarma working on a high-value enterprise project at UFDevs
                        </div>
                    </div>
                </SectionReveal>

                {/* Team & Collaboration Image */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.15}
                    className="mb-16"
                >
                    <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 p-3 rounded-xl shadow-lg">
                        <div className="h-96 overflow-hidden rounded-lg relative">
                            <img 
                                                                src="/ufdevsteam.jpeg" 
                                                                alt="Ramesh Vishwakarma team photo - UFDevs developers at IIT Patna" 
                                                                title="Ramesh Vishwakarma team pic / image"
                                                                className="w-full h-full object-cover object-center"
                                                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-30"></div>
                        </div>
                        <div className="text-center mt-3 text-gray-300 text-sm">
                            Ramesh Vishwakarma (Center) with the UFDevs Team at IIT Patna, collaborating on technical projects
                        </div>
                    </div>
                </SectionReveal>

                {/* Achievements Section */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.2}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-bold mb-6 border-b border-dark-700 pb-2 text-white">Achievements & Recognition</h2>
                    <div className="bg-dark-800 p-6 rounded-xl">
                        <ul className="space-y-4">
                            {achievements.map((achievement, index) => (
                                <li key={index} className="flex items-start">
                                    <FiAward className="text-emerald-400 mt-1 mr-3 flex-shrink-0" />
                                    <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: achievement }}></span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </SectionReveal>

                {/* Experience Section */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.3}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-bold mb-6 border-b border-dark-700 pb-2 text-white">Professional Experience</h2>
                    <div className="space-y-8">
                        {experiences.map((exp, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="md:col-span-1">
                                    <p className="text-gray-400 text-sm">{exp.period}</p>
                                </div>
                                <div className="md:col-span-3">
                                    <h3 className="text-xl font-semibold text-white">{exp.position}</h3>
                                    <p className="text-emerald-400 mb-2">{exp.company}</p>
                                    <p className="text-gray-300">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionReveal>

                {/* Education Section */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.4}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-bold mb-6 border-b border-dark-700 pb-2 text-white">Education</h2>
                    <div className="space-y-8">
                        {education.map((edu, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="md:col-span-1">
                                    <p className="text-gray-400 text-sm">{edu.period}</p>
                                </div>
                                <div className="md:col-span-3">
                                    <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                                    <p className="text-emerald-400 mb-2">{edu.institution}</p>
                                    <p className="text-gray-300">{edu.details}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionReveal>

                {/* Skills Section */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.5}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-bold mb-6 border-b border-dark-700 pb-2 text-white">Technical Skills</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skillGroup, index) => (
                            <div key={index} className="bg-dark-800 p-6 rounded-xl shadow-sm border border-dark-700">
                                <h3 className="text-lg font-semibold mb-4 text-white">{skillGroup.name}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.items.map((skill, i) => (
                                        <span key={i} className="bg-emerald-900/30 text-emerald-400 text-xs px-2 py-1 rounded">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </SectionReveal>

                {/* Featured Projects */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.6}
                    className="mb-16"
                >
                    <h2 className="text-2xl font-bold mb-6 border-b border-dark-700 pb-2 text-white">Featured Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="bg-dark-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-dark-700"
                                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.1)" }}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                                    <span className="bg-emerald-900/30 text-emerald-400 text-xs px-2 py-1 rounded">
                                        {project.value}
                                    </span>
                                </div>
                                <p className="text-gray-300 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((tech, i) => (
                                        <span key={i} className="bg-emerald-900/30 text-emerald-400 text-xs px-2 py-1 rounded-full">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center text-emerald-400 hover:text-emerald-300"
                                >
                                    View Project <FiExternalLink className="ml-1" />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </SectionReveal>

                {/* CTA Section */}
                <SectionReveal
                    direction="up"
                    duration={0.7}
                    delay={0.7}
                >
                    <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 p-8 rounded-xl text-center">
                        <h2 className="text-2xl font-bold mb-4 text-white">Work with an IIT Patna graduate on your next project</h2>
                        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                            Looking for a developer with the technical expertise of an IIT education and practical industry experience?
                            Contact Ramesh Vishwakarma to discuss how he can help bring your project to life.
                        </p>
                        <Link
                            href="/contact"
                            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 inline-flex items-center justify-center font-medium shadow-lg shadow-emerald-900/20"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </SectionReveal>

                {/* Additional content for SEO */}
                <section className="mb-16 prose max-w-none">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-2 text-white">About Ramesh Vishwakarma - IIT Patna CS, Statistics & Defence Leader</h2>
                    <p className="text-gray-300">
                        Ramesh Vishwakarma (often searched under name variations like Ramesh Vishwakaram, Ramesh Vishwakram, or Ramesh Vishakarma) is a Gen AI/ML & Full Stack Engineer and the Technical Head of UFDevs. Ramesh possesses a unique educational track, combining computational systems with mathematical sciences. He is currently pursuing a <strong>Bachelor of Science (BS) in Computer Science & Data Analytics at the Indian Institute of Technology, Patna (IIT Patna)</strong> (2024 - 2028) and a <strong>BSc (Hons) in Statistics at Viva College, Mumbai</strong> (2023 - 2026).
                    </p>
                    <p className="text-gray-300 font-semibold">
                        In addition to his software engineering career, Ramesh is an Ex UPSC NDA candidate, dedicated defence aspirant, and an upcoming Indian Air Force (IAF) Officer. His professional ethics are built on absolute discipline, precise execution, and robust leadership, which he applies directly to tech team management and scalable application development.
                    </p>
                    <p className="text-gray-300">
                        Ramesh is also a key figure behind **Pinktree Health** and its specialized medical communication subbrand **Ask Your Doctor (AYD)**. He is a FHIR x NHA certified developer, which requires deep expertise in digital healthcare infrastructure and strict security protocols. Under his leadership, the team integrated standardized healthcare resource mapping and military-grade cryptography into medical apps.
                    </p>
                    
                    <div className="bg-emerald-950/20 border border-emerald-800/30 p-6 rounded-xl my-8">
                        <h3 className="text-xl font-bold text-emerald-400 mb-4">FHIR Interoperability & Cryptographic System Design</h3>
                        <p className="text-gray-300 italic">
                            "FHIR itself is a completely different world. Mapping application data into standardized healthcare resources while keeping everything interoperable is a challenge on its own.
                            Then comes the cryptography... Understanding and implementing secure key exchange using Curve25519, HKDF, AES-GCM, nonces, and encrypted document sharing wasn't straightforward. There isn't a single video or guide that explains the complete flow end-to-end, especially when you're trying to combine FHIR and healthcare workflows. It took a lot of brainstorming, reading specifications, debugging, and experimentation before everything finally clicked."
                        </p>
                    </div>

                    <p className="text-gray-300">
                        His mobile application portfolio on the Google Play Store showcases production releases built on robust full-stack architectures, including:
                    </p>
                    <ul className="text-gray-300 space-y-2">
                        <li><strong>EX : People Events, News Nearby</strong> (<a href="https://play.google.com/store/apps/details?id=in.ufdevsllc.exnearby" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store</a>) - A community network app built by Ramesh Vishwakarma & Abhishek Raj that lets users discover nearby communities, local events, campus networks, and conversations.</li>
                        <li><strong>Contractly AI PDFs Sign, Edit</strong> (in.ufdevsllc.pdfgenai) - An AI-driven PDF signing, editing, and contract management app in active production.</li>
                        <li><strong>CVCraft-Ai Resume, CV Maker Job</strong> (in.ufdevsllc.cvcraft) - An AI-powered CV and Resume building tool (In Review/Release).</li>
                        <li><strong>Live Stream Video Chat Go Live</strong> (in.ufdevs.uff) - A real-time video streaming app.</li>
                        <li><strong>Ask Your Doctor (AYD) & Pink Tree Chat</strong> (<a href="https://play.google.com/store/apps/details?id=com.pinktreechat.pinktree_chat_app&hl=en_IN" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store</a>) - Full-scale encrypted medical messaging platform.</li>
                        <li><strong>Pink Tree Health</strong> (<a href="https://play.google.com/store/apps/details?id=com.pinktreehealth&hl=en_IN" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store</a>) - High-security clinical compliance software.</li>
                        <li><strong>Second Innings: Date Again</strong> (<a href="https://play.google.com/store/apps/details?id=com.second.innings&hl=en" target="_blank" rel="noopener noreferrer" className="text-emerald-400">Play Store</a>) - companionship app serving senior communities.</li>
                    </ul>

                    {/* Hindi/Hinglish content for SEO */}
                    <div lang="hi" className="mt-8 pt-8 border-t border-dark-700">
                        <h3 className="text-xl font-bold mb-4 text-white">रमेश विश्वकर्मा - आईआईटी पटना कंप्यूटर साइंस छात्र, सांख्यिकी स्नातक और रक्षा आकांक्षी</h3>
                        <p className="text-gray-300">
                            रमेश विश्वकर्मा (जिन्हें Ramesh Vishwakaram या Ramesh Vishwakram भी लिखा जाता है) एक प्रसिद्ध सॉफ्टवेयर इंजीनियर और टेक आकांक्षी हैं। वे वर्तमान में <strong>आईआईटी पटना (IIT Patna)</strong> से कंप्यूटर साइंस और डेटा एनालिटिक्स में बैचलर ऑफ साइंस (BS) और **विवा कॉलेज, मुंबई (Viva College)** से सांख्यिकी (Statistics) में बीएससी ऑनर्स (BSc Hons) की दोहरी डिग्री पूरी कर रहे हैं।
                        </p>
                        <p className="text-gray-300 font-semibold">
                            वे एक पूर्व यूपीएससी एनडीए (Ex UPSC NDA) उम्मीदवार हैं, एक समर्पित रक्षा आकांक्षी (Defence Aspirant) हैं, और भारतीय वायु सेना (IAF) के एक आगामी अधिकारी हैं। वे Pinktree Health, Ask Your Doctor और UFDevs LLC के माध्यम से विभिन्न इनोवेटिव ऐप्स और सॉफ्टवेयर जैसे **EX Nearby, Contractly AI PDFs**, और **Second Innings** का विकास कर रहे हैं।
                        </p>
                    </div>

                    {/* FAQ section for SEO */}
                    <div className="mt-8 pt-8 border-t border-dark-700">
                        <h3 className="text-xl font-bold mb-4 text-white">Frequently Asked Questions</h3>

                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h4 className="font-bold text-white">Who is Ramesh Vishwakarma?</h4>
                                <p>Ramesh Vishwakarma is a Gen AI/ML & Full Stack Engineer, founder of UFDevs, and tech developer of Pinktree Health. He studies Computer Science at IIT Patna and Statistics at Viva College, and has a strong background as an Ex UPSC NDA candidate.</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-white">Is Ramesh Vishwakarma associated with defence?</h4>
                                <p>Yes, Ramesh Vishwakarma is an ex-UPSC NDA candidate, a defence aspirant, and an upcoming Indian Air Force (IAF) Officer, integrating leadership discipline into tech frameworks.</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-white font-hindi">Ramesh Vishwakaram या Ramesh Vishwakram कौन हैं?</h4>
                                <p>ये Ramesh Vishwakarma के ही नाम की वर्तनी विविधताएं (spelling variations) हैं, जो अक्सर खोज इंजन (Search Engines) पर उनके प्रोफाइल को खोजना आसान बनाने के लिए उपयोग की जाती हैं।</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-white">What are Ramesh Vishwakarma's play store apps?</h4>
                                <p>Ramesh has published several apps including EX: People & Events Nearby, Contractly AI PDFs, CVCraft-Ai, Ask Your Doctor (AYD), Pink Tree Health, and Second Innings: Date Again.</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-white">What is Ramesh's expertise in healthcare security?</h4>
                                <p>Ramesh is a FHIR X NHA Certified developer with expertise in medical data interoperability and encryption protocols (using Curve25519 secure key exchange, HKDF, AES-GCM, nonces, and encrypted document sharing).</p>
                            </div>

                            <div>
                                <h4 className="font-bold text-white">How can I contact Ramesh Vishwakarma?</h4>
                                <p>You can email him directly at rameshnda09@gmail.com, call +917510060787, or connect via LinkedIn: www.linkedin.com/in/ramesh-vishwakarma-957355234.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Schema.org Person markup for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            "name": "Ramesh Vishwakarma",
                            "alternateName": ["Ramesh Vishwakaram", "Ramesh Vishwakram", "Ramesh Vishakarma"],
                            "jobTitle": "Gen AI & Full Stack Engineer & Founder",
                            "worksFor": [
                                {
                                    "@type": "Organization",
                                    "name": "UFDevs LLC"
                                },
                                {
                                    "@type": "Organization",
                                    "name": "Pinktree Health"
                                }
                            ],
                            "alumniOf": [
                                {
                                    "@type": "CollegeOrUniversity",
                                    "name": "Indian Institute of Technology Patna",
                                    "sameAs": "https://www.iitp.ac.in/"
                                },
                                {
                                    "@type": "CollegeOrUniversity",
                                    "name": "Viva College, Mumbai"
                                }
                            ],
                            "description": "IIT Patna BS CS & Data Analytics student, Viva College BSc Statistics student, ex UPSC NDA candidate, and Gen AI engineer specialized in FHIR interoperability, cryptography, and Flutter development.",
                            "knowsAbout": ["Web Development", "Mobile App Development", "Flutter", "FHIR Interoperability", "Curve25519 Cryptography", "Next JS", "Node.js", "Firebase", "AWS"],
                            "image": [
                                `${baseUrl}/rameshvishwakarma.jpeg`,
                                `${baseUrl}/ramesh2.jpeg`,
                                `${baseUrl}/ufdevsteam.jpeg`
                            ],
                            "address": {
                                "@type": "PostalAddress",
                                "addressLocality": "Mumbai",
                                "addressRegion": "Maharashtra",
                                "postalCode": "402108",
                                "addressCountry": "IN"
                            },
                            "email": "rameshnda09@gmail.com",
                            "telephone": "+917510060787",
                            "url": "https://ufdevs.live/about/ramesh-vishwakarma-iit-patna",
                            "sameAs": [
                                "https://www.linkedin.com/in/ramesh-vishwakarma-957355234",
                                "https://github.com/ufdevs"
                            ]
                        })
                    }}
                />

                {/* LocalBusiness Schema for Local SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            "name": "UFDevs LLC",
                            "founder": {
                                "@type": "Person",
                                "name": "Ramesh Vishwakarma",
                                "alumniOf": "Indian Institute of Technology Patna"
                            },
                            "description": "Premium Gen AI, web and mobile app development agency founded by IIT Patna CS student Ramesh Vishwakarma. We specialize in cross-platform Flutter solutions, scalable Node.js backends, and clinical compliance systems.",
                            "url": "https://ufdevs.live",
                            "telephone": "+917510060787",
                            "email": "ufdevsllc@gmail.com",
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Vasai West",
                                "addressLocality": "Mumbai",
                                "addressRegion": "Maharashtra",
                                "postalCode": "402108",
                                "addressCountry": "IN"
                            },
                            "geo": {
                                "@type": "GeoCoordinates",
                                "latitude": "19.3920",
                                "longitude": "72.8262"
                            },
                            "priceRange": "₹₹",
                            "currenciesAccepted": "INR",
                            "areaServed": ["Mumbai", "Maharashtra", "India", "Global"],
                            "sameAs": [
                                "https://www.linkedin.com/in/ramesh-vishwakarma-957355234",
                                "https://github.com/ufdevs"
                            ]
                        })
                    }}
                />

                {/* BlogPosting Schema for the About content */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "BlogPosting",
                            "headline": "About Ramesh Vishwakarma (Ramesh Vishwakaram) - Gen AI Engineer & Defence Aspirant",
                            "description": "Ramesh Vishwakarma is an experienced full-stack developer with degrees from IIT Patna and Viva College, specializing in mobile apps, FHIR workflows, and cryptography.",
                            "keywords": ["Ramesh Vishwakarma", "Ramesh Vishwakaram", "Ramesh Vishwakram", "Ramesh Vishakarma", "IIT Patna", "Ex UPSC NDA", "Defence Aspirant", "Viva College", "Ask Your Doctor", "Pinktree Health", "UFDevs LLC"],
                            "wordCount": "1500",
                            "datePublished": "2024-04-01",
                            "dateModified": new Date().toISOString().split('T')[0],
                            "image": [
                                `${baseUrl}/rameshvishwakarma.jpeg`,
                                `${baseUrl}/ramesh2.jpeg`,
                                `${baseUrl}/ufdevsteam.jpeg`
                            ],
                            "associatedMedia": [
                                {
                                    "@type": "ImageObject",
                                    "url": `${baseUrl}/rameshvishwakarma.jpeg`,
                                    "name": "Ramesh Vishwakarma profile picture",
                                    "caption": "Ramesh Vishwakarma profile pic - Gen AI & Full Stack Engineer"
                                },
                                {
                                    "@type": "ImageObject",
                                    "url": `${baseUrl}/ramesh2.jpeg`,
                                    "name": "Ramesh Vishwakarma image",
                                    "caption": "Ramesh Vishwakarma pic working on mobile and web apps"
                                },
                                {
                                    "@type": "ImageObject",
                                    "url": `${baseUrl}/ufdevsteam.jpeg`,
                                    "name": "Ramesh Vishwakarma team photo",
                                    "caption": "Ramesh Vishwakarma team pic with UFDevs developers at IIT Patna"
                                }
                            ],
                            "author": {
                                "@type": "Person",
                                "name": "Ramesh Vishwakarma"
                            },
                            "publisher": {
                                "@type": "Organization",
                                "name": "UFDevs LLC",
                                "logo": {
                                    "@type": "ImageObject",
                                    "url": `${baseUrl}/ufdev-favicon.svg`
                                }
                            },
                            "mainEntityOfPage": {
                                "@type": "WebPage",
                                "@id": "https://ufdevs.live/about/ramesh-vishwakarma-iit-patna"
                            }
                        })
                    }}
                />
            </div>
        </main>
    );
}