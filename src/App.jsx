import { useEffect, useState } from 'react';

// First IT ticket solved: Verizon FiOS Tech Support, January 2011.
// Years of experience below is computed from this, not hardcoded.
const CAREER_START_DATE = new Date(2011, 0, 1);
function getYearsOfExperience() {
    const now = new Date();
    let years = now.getFullYear() - CAREER_START_DATE.getFullYear();
    const hadAnniversaryThisYear =
        now.getMonth() > CAREER_START_DATE.getMonth() ||
        (now.getMonth() === CAREER_START_DATE.getMonth() && now.getDate() >= CAREER_START_DATE.getDate());
    if (!hadAnniversaryThisYear) years -= 1;
    return years;
}

// --- Icons (Inline SVGs for stability) ---
const IconBase = ({ size = 24, className = "", children, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
    >
        {children}
    </svg>
);

const Menu = (props) => (
    <IconBase {...props}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></IconBase>
);
const X = (props) => (
    <IconBase {...props}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></IconBase>
);
const Server = (props) => (
    <IconBase {...props}><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></IconBase>
);
const Shield = (props) => (
    <IconBase {...props}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></IconBase>
);
const Cloud = (props) => (
    <IconBase {...props}><path d="M17.5 19c0-3.037-2.463-5.5-5.5-5.5S6.5 15.963 6.5 19"/><path d="M20.669 16.993c1.78-.456 2.898-2.28 2.443-4.06-.457-1.78-2.28-2.899-4.061-2.442a4.5 4.5 0 0 0-4.542-4.491h-.01a4.5 4.5 0 0 0-4.491 4.542c-1.78-.457-3.604.662-4.06 2.442-.456 1.78.662 3.604 2.442 4.06"/></IconBase>
);
const Smartphone = (props) => (
    <IconBase {...props}><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></IconBase>
);
const Terminal = (props) => (
    <IconBase {...props}><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></IconBase>
);
const ExternalLink = (props) => (
    <IconBase {...props}><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></IconBase>
);
const Mail = (props) => (
    <IconBase {...props}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></IconBase>
);
const Linkedin = (props) => (
    <IconBase {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></IconBase>
);
const Github = (props) => (
    <IconBase {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2.7-5-2.7"/></IconBase>
);
const Network = (props) => (
    <IconBase {...props}><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></IconBase>
);
const Code = (props) => (
    <IconBase {...props}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></IconBase>
);


// --- Components ---

// Safe Logo Component (Handles image error safely)
const Logo = () => (
    <div className="logo-container font-sans text-white hover:text-amber-400 transition-colors duration-300">
        <span className="logo-top">BON</span>
        <span className="logo-bottom">APPEL</span>
    </div>
);

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md border-b border-zinc-800 py-3' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <a href="#" className="flex items-center">
                    <Logo />
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest hover:text-amber-400 transition-colors duration-300"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-white" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-zinc-900 border-b border-zinc-800 p-6 flex flex-col space-y-4 shadow-2xl">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-lg text-white hover:text-amber-400"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Gold & black marble background */}
            <div className="absolute inset-0 z-0 hero-marble-bg"></div>
            <div className="absolute inset-0 z-0 hero-marble-overlay"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <p className="text-amber-400 uppercase tracking-[0.3em] mb-4 text-sm font-semibold animate-pulse">
                    Senior Technologist &middot; Livonia, Michigan
                </p>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
                    The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">Gold Standard</span> <br/>
                    in IT Infrastructure.
                </h1>
                <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                    I'm Ethan Davis, a senior technologist and systems engineer in Metro Detroit, specializing in MDM architecture, cloud migrations, and network stability.
                    Turning chaotic systems into reliable assets.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-4">
                    <a href="#projects" className="bg-amber-500 text-black px-8 py-4 font-bold uppercase tracking-wider hover:bg-amber-400 transition-all transform hover:scale-105 rounded-sm">
                        View My Work
                    </a>
                    {/* Download Link */}
                    <a
                        href="https://www.linkedin.com/in/ethan-davis-50a066106/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-white text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all rounded-sm"
                    >
                        <Linkedin size={20} />
                        View my LinkedIn
                    </a>
                </div>
            </div>
        </section>
    );
};

const About = () => {
    return (
        <section id="about" className="py-24 bg-zinc-950">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-amber-500/50"></div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-amber-500/50"></div>
                    <img
                        src="/Pose1.jpeg"
                        alt="Ethan Davis, senior technologist in Livonia, Michigan"
                        width="1000"
                        height="1000"
                        loading="lazy"
                        className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 object-cover rounded-sm shadow-2xl border border-zinc-800"
                        onError={(e) => {
                            e.target.style.display='none';
                            e.target.parentNode.innerHTML = '<div class="w-full h-96 bg-zinc-900 flex items-center justify-center border border-zinc-800 text-zinc-600">Image Placeholder</div>'
                        }}
                    />
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">The <span className="text-amber-400">Bon Appel</span> Philosophy</h2>
                    <h3 className="text-xl text-white italic mb-6 font-serif">"One bad apple spoils the bunch."</h3>

                    <div className="space-y-4 text-zinc-400 leading-relaxed">
                        <p>
                            In the world of IT infrastructure, this isn't just a saying—it’s a risk. A single unpatched server, a rogue mobile device, or a misconfigured firewall can compromise an entire network. I founded <strong>Bon Appel</strong> to be the antidote to that chaos.
                        </p>
                        <p>
                            I am <strong>Ethan Davis</strong>, a senior technologist based in Livonia, Michigan. With over {getYearsOfExperience()} years of experience, I don't just fix computers; I architect resilience. From deploying Microsoft Intune for hundreds of endpoints to modernizing legacy systems for large organizations, I bring a "premium" mindset to every ticket.
                        </p>
                        <p>
                            Beyond the server room, I am a creator. My background in web development and e-commerce taught me that technology ultimately serves a business purpose. I combine the discipline of a Systems Admin with the agility of a developer to build centralized, efficient hubs that help businesses grow.
                        </p>
                        <p>
                            I also build with AI. I direct coding agents the way I run a team: set the goal, define the guardrails, review the work, and test it before it ships. That's how a sysadmin puts <a href="#projects" className="text-amber-400 hover:underline">real tools</a> into people's hands.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-sm text-zinc-500">
                            <Shield size={16} className="text-amber-500" />
                            <span>JAMF Certified</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-zinc-500">
                            <Cloud size={16} className="text-amber-500" />
                            <span>Azure Specialist</span>
                        </div>
                        <a
                            href="https://badges.peoplecert.org/Badge/88419475-63C3-48B5-8B87-127E73966C15"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-amber-400 transition-colors"
                        >
                            <Server size={16} className="text-amber-500" />
                            <span>ITIL&reg; 4 Foundation</span>
                            <ExternalLink size={12} />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SkillCard = ({ icon: Icon, title, skills }) => (
    <div className="bg-zinc-900/50 border border-zinc-800 p-8 hover:border-amber-500/50 transition-colors duration-300 group">
        <div className="mb-6 inline-block p-3 bg-zinc-950 border border-zinc-800 rounded group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300 text-amber-500">
            <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
        <ul className="space-y-2">
            {skills.map((skill, index) => (
                <li key={index} className="text-zinc-400 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                    {skill}
                </li>
            ))}
        </ul>
    </div>
);

const Skills = () => {
    const skillSets = [
        {
            icon: Cloud,
            title: "Cloud & Identity",
            skills: [
                "Microsoft Entra ID (Azure)",
                "Google Workspace & GCP",
                "Office 365 / SharePoint",
                "Microsoft Teams Voice"
            ]
        },
        {
            icon: Network,
            title: "Networking & Security",
            skills: [
                "Fortigate / SonicWall / WatchGuard",
                "HPE Aruba & Extreme Switching",
                "EDR / XDR Security Implementation",
                "VPN Troubleshooting"
            ]
        },
        {
            icon: Smartphone,
            title: "Endpoint & Mobility",
            skills: [
                "Microsoft Intune (MDM)",
                "JAMF Pro & Apple Business Mgr",
                "VMware AirWatch",
                "Meraki & Cradlepoint"
            ]
        },
        {
            icon: Server,
            title: "Infrastructure & Apps",
            skills: [
                "VMware vSphere / VXrail",
                "Windows Server & Linux",
                "Microsoft SQL Server",
                "AutoTask / Datto / ITGlue",
                "BS&A & ERP Systems"
            ]
        },
        {
            icon: Code,
            title: "Web & Automation",
            skills: [
                "React, Tailwind CSS & JavaScript",
                "Git, Pull Requests & Code Review",
                "GitHub Actions & Pages",
                "PowerShell & Bash"
            ]
        },
        {
            icon: Terminal,
            title: "AI-Assisted Development",
            skills: [
                "Directing AI coding agents (Claude Code)",
                "Connecting AI to tools with MCP",
                "Local models (Ollama)",
                "Reviewing & testing AI-written code"
            ]
        }
    ];

    return (
        <section id="skills" className="py-24 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-amber-400">Arsenal</span></h2>
                    <p className="text-zinc-500">The tools I use to keep systems running and ship new ones.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillSets.map((set, idx) => (
                        <SkillCard key={idx} {...set} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ExperienceItem = ({ role, company, years, points }) => (
    <div className="border-l-2 border-zinc-800 pl-8 pb-12 relative">
        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-amber-500"></div>
        <h3 className="text-2xl font-bold text-white">{role}</h3>
        <div className="flex justify-between items-center mb-4 mt-1">
            <span className="text-amber-400 font-semibold">{company}</span>
            <span className="text-zinc-500 text-sm">{years}</span>
        </div>
        <ul className="space-y-3">
            {points.map((pt, i) => (
                <li key={i} className="text-zinc-400 text-sm leading-relaxed">
                    {pt}
                </li>
            ))}
        </ul>
    </div>
);

const Experience = () => {
    return (
        <section id="experience" className="py-24 bg-zinc-950">
            <div className="max-w-4xl mx-auto px-6">
                 <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional <span className="text-amber-400">Journey</span></h2>
                </div>

                <div className="mt-12">
                    <ExperienceItem
                        role="Client Support Supervisor"
                        company="Managed Service Provider"
                        years="2022 - Present"
                        points={[
                            "Lead a 3-person IT team as Subject Matter Expert supporting 19+ buildings for a large client.",
                            "Decommissioned a legacy VxRail/Horizon VDI environment, retiring Wyse thin clients for modern Intune-managed laptops, and migrated core server workloads to a newly built ESXi cluster.",
                            "Led the network hardware transition from aging Extreme/Avaya/Nortel gear to HPE Aruba, and deployed MDR/XDR security across endpoints, network equipment, and virtual infrastructure.",
                            "Directed a Google Workspace to Microsoft 365 migration and modernized legacy .NET applications for Windows 11 compatibility."
                        ]}
                    />
                    <ExperienceItem
                        role="Technical Support Engineer Tier III"
                        company="RiteRug Flooring"
                        years="2019 - 2022"
                        points={[
                            "Progressed from IT Support Technician to Technical Support Engineer Tier III, managing the full mobile device lifecycle for corporate, warehouse, and field staff.",
                            "Earned JAMF certification administering iPads and iPhones for design, marketing, and development teams; deployed a warehouse inventory app with Entra-secured Power BI access.",
                            "Achieved $50,000+ in annual savings through mobile fleet optimization, plan restructuring, and device lifecycle improvements.",
                            "Administered patch management via KACE, supported Nutanix Acropolis virtualization, and deployed SonicWall firewalls via golden image to remote sites."
                        ]}
                    />
                    <ExperienceItem
                        role="Training and Development Specialist"
                        company="The Hastings Group"
                        years="2014 - 2019"
                        points={[
                            "Built the company's first structured training program as the organization scaled from 12 to over 60 employees.",
                            "Managed a nationwide fleet of several thousand M2M devices deployed in ambulances and emergency vehicles, administering remote configuration via AirWatch and SOTI MobiControl.",
                            "Oversaw device deployment, recycling, and refresh logistics for enterprise and public-sector clients.",
                            "Created and maintained the company website and contributed to marketing through graphic design."
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-black border-y border-zinc-900">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects & <span className="text-amber-400">Ventures</span></h2>
                    <p className="text-zinc-500">Where infrastructure meets innovation.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Project 1: Weatherbubb */}
                    <a
                        href="https://3thand.github.io/weatherbubb"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-sm block"
                    >
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-amber-400 font-bold tracking-widest uppercase flex items-center gap-2">View Live Site <ExternalLink size={18} /></span>
                        </div>
                        <div className="p-8 group-hover:opacity-30 transition-opacity duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <Cloud size={32} className="text-amber-500" />
                                <div className="text-zinc-500"><ExternalLink size={20}/></div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Weatherbubb.com</h3>
                            <p className="text-zinc-400 mb-6">A draggable, physics-based dashboard of live weather, stocks, crypto, news, and more, built as a demonstration of frontend capability and API integration.</p>
                            <div className="flex gap-2">
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">JavaScript</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">Matter.js</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">REST APIs</span>
                            </div>
                        </div>
                    </a>

                    {/* Project 2: Doop */}
                    <a
                        href="https://github.com/3thanD/doop"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-sm block"
                    >
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-amber-400 font-bold tracking-widest uppercase flex items-center gap-2">Get It on GitHub <ExternalLink size={18} /></span>
                        </div>
                        <div className="p-8 group-hover:opacity-30 transition-opacity duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <Shield size={32} className="text-amber-500" />
                                <div className="text-zinc-500"><ExternalLink size={20}/></div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Doop</h3>
                            <p className="text-zinc-400 mb-6">A free Mac admin toolkit for the command line. It checks a Mac for suspicious startup items and unneeded services, keeps Homebrew current, and finds leaked keys and personal details in your GitHub repos.</p>
                            <div className="flex gap-2">
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">Bash</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">macOS</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">GitHub Security</span>
                            </div>
                        </div>
                    </a>

                    {/* Project 3: Toolbox */}
                    <a
                        href="https://github.com/3thanD/doop#toolbox"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-sm block"
                    >
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-amber-400 font-bold tracking-widest uppercase flex items-center gap-2">Get It on GitHub <ExternalLink size={18} /></span>
                        </div>
                        <div className="p-8 group-hover:opacity-30 transition-opacity duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <Terminal size={32} className="text-amber-500" />
                                <div className="text-zinc-500"><ExternalLink size={20}/></div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Toolbox</h3>
                            <p className="text-zinc-400 mb-6">One command that answers "what did I install in this terminal again?" It lists your Homebrew tools, shortcuts, file managers, and scripts in one place. Free, read-only, and included with Doop.</p>
                            <div className="flex gap-2">
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">Bash</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">macOS</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">Homebrew</span>
                            </div>
                        </div>
                    </a>

                    {/* Project 4: Desktop Pet */}
                    <a
                        href="https://github.com/3thanD/desktop-pet"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-sm block"
                    >
                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-amber-400 font-bold tracking-widest uppercase flex items-center gap-2">See It on GitHub <ExternalLink size={18} /></span>
                        </div>
                        <div className="p-8 group-hover:opacity-30 transition-opacity duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <Code size={32} className="text-amber-500" />
                                <div className="text-zinc-500"><ExternalLink size={20}/></div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Desktop Pet</h3>
                            <p className="text-zinc-400 mb-6">A pixel pet that lives on your desktop. It wanders between windows, plays fetch, evolves, and eats letters out of your terminal. Runs on Omarchy Linux, with Windows and Mac versions in progress.</p>
                            <div className="flex gap-2">
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">QML</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">Python</span>
                                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1">C++</span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
};

const Local = () => {
    const answers = [
        {
            q: "What does a senior technologist do?",
            a: "A senior technologist connects the pieces: cloud, networks, security, devices, and the people who depend on them. I plan the change, do the hands-on work, and train the team that has to live with it."
        },
        {
            q: "What kind of projects do you take on?",
            a: "Network audits, Microsoft 365 and cloud migrations, Intune and Jamf device management, firewall and switch replacements, security hardening, and custom tools built with AI-assisted development."
        },
        {
            q: "Where do you work?",
            a: "I live in Livonia and work across Metro Detroit. Some projects can also be done remotely."
        },
        {
            q: "How do we get started?",
            a: "Email me a few sentences about what's slow, broken, or overdue. You'll talk directly with me, not a sales team."
        }
    ];

    return (
        <section id="metro-detroit" className="py-24 bg-black border-b border-zinc-900">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">A Technologist in <span className="text-amber-400">Livonia &amp; Metro Detroit</span></h2>
                    <p className="text-zinc-400">Local, hands-on, and easy to reach.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
                    {answers.map(({ q, a }) => (
                        <div key={q}>
                            <h3 className="text-xl font-bold text-white mb-3">{q}</h3>
                            <p className="text-zinc-400 leading-relaxed">{a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-zinc-950">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to <span className="text-amber-400">Talk?</span></h2>
                <p className="text-zinc-400 mb-12 max-w-2xl mx-auto">
                    Whether you need a full network audit, a custom cloud migration strategy, or just want to discuss the "Good Apple" philosophy.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <a href="mailto:edavis@bonappel.com" className="bg-zinc-900 p-6 border border-zinc-800 hover:border-amber-500 transition-all group flex flex-col items-center">
                        <Mail className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-semibold">Email Me</span>
                        <span className="text-zinc-500 text-sm mt-1">edavis@bonappel.com</span>
                    </a>
                    <a href="https://www.linkedin.com/in/ethan-davis-50a066106/" className="bg-zinc-900 p-6 border border-zinc-800 hover:border-amber-500 transition-all group flex flex-col items-center">
                        <Linkedin className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-semibold">LinkedIn</span>
                        <span className="text-zinc-500 text-sm mt-1">Connect professionally</span>
                    </a>
                    <a href="https://github.com/3thanD" className="bg-zinc-900 p-6 border border-zinc-800 hover:border-amber-500 transition-all group flex flex-col items-center">
                        <Github className="text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-white font-semibold">GitHub</span>
                        <span className="text-zinc-500 text-sm mt-1">Review my code</span>
                    </a>
                </div>

                <footer className="text-zinc-600 text-sm pt-12 border-t border-zinc-900">
                    <p>&copy; {new Date().getFullYear()} Bon Appel / Ethan Davis. All rights reserved.</p>
                    <p className="mt-2 text-xs">Based in Livonia, Michigan. Working across Metro Detroit.</p>
                    <p className="mt-2 text-xs">
                        Designed and built by Ethan Davis with React, Tailwind CSS, and AI.{" "}
                        <a href="https://github.com/3thanD/BonAppel" className="text-zinc-500 hover:text-amber-400 underline">View the source</a>
                    </p>
                </footer>
            </div>
        </section>
    );
};

export const App = () => {
    return (
        <div className="min-h-screen">
            <Nav />
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Local />
            <Contact />
        </div>
    );
};
