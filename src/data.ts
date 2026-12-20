import {
  ExperienceCard,
  SkillCategory,
  ProjectItem,
  TimelineItem,
  EducationInfo,
  CredentialItem
} from "./types";

export const profileSummary = {
  name: "K. R. Aarshanth",
  headline: "Software Developer | Cybersecurity",
  location: "Chennai, Tamil Nadu, India",
  phone: "+91 75500 28237",
  email: "aarshanth5119@gmail.com",
  linkedin: "https://www.linkedin.com/in/aarsh2906/",
  github: "https://github.com/Aarsh29",
  summary:
    "Third-year B.Tech Computer Science and Engineering student specializing in Cyber Security, with experience in frontend development, AWS cloud computing and hands-on security practice. Developed a live client website using React.js and Tailwind CSS, and built full-stack and security-focused applications with Python, JavaScript, Node.js, Flask and databases. Experienced in REST APIs, authentication, role-based access control, machine-learning-based phishing detection and Docker-based development. Interested in software engineering, application security, VAPT and cloud security.",
  languages: ["English", "Tamil", "Telugu"]
};

export const education: EducationInfo = {
  institution: "Academy of Maritime Education and Training (AMET University)",
  location: "Chennai",
  degree: "B.Tech, Computer Science and Engineering (Cyber Security)",
  period: "2024–2028",
  cgpa: "7.5/10 (through Semester 4)",
  collaboration: "Kalvium × AMET University"
};

export const experiences: ExperienceCard[] = [
  {
    role: "Software Developer Intern",
    organization: "Creaviq Technologies Private Limited",
    period: "June 2026 – October 2026",
    points: [
      "Developed the frontend of YFL Yoga, a client-facing yoga and wellness website, using React.js and Tailwind CSS.",
      "Collaborated with the development team to deliver the client project; the website launched publicly in November 2026.",
      "Received positive feedback and acknowledgement from the client and company management."
    ],
    color: "#00FF41",
    tag: "PRODUCTION",
    website: "https://yflyoga.com"
  },
  {
    role: "AWS Cloud Computing Intern",
    organization: "Hatak R Non-Lethal Security Solutions Pvt Ltd",
    period: "June 2026 – July 2026",
    points: [
      "Completed internship training covering AWS core services, cloud architecture, security principles and deployment methodologies.",
      "Completed hands-on learning activities involving Amazon EC2 and Amazon S3."
    ],
    color: "#00E5FF",
    tag: "CLOUD"
  },
  {
    role: "Winter Internship Technical Training Trainee",
    organization: "India Space Lab",
    period: "February 2026 – March 2026",
    points: [
      "Completed technical training in Advanced Drone Technology, CanSat and CubeSat programs, Rocketry Science, Remote Sensing and GIS, and Disaster Management."
    ],
    color: "#FF8A3D",
    tag: "AEROSPACE"
  },
  {
    role: "Cybersecurity & Ethical Hacking Trainee",
    organization: "Techobytes Technologies, IIT Madras Research Park, Chennai",
    period: "December 2025",
    points: [
      "Completed a 40-hour bootcamp covering cybersecurity fundamentals and ethical hacking.",
      "Practised network reconnaissance, exploitation concepts, and simulated SQL injection and XSS testing using security tools, with defensive countermeasures."
    ],
    color: "#FF3333",
    tag: "SECURITY"
  }
];

export const leadership = {
  role: "Documentation Archivist",
  organization: "CSE Department, Kalvium × AMET University",
  period: "2025–2026",
  summary: "Supported departmental documentation and academic record management."
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Cybersecurity & Security Tools",
    skills: [
      { name: "VAPT & Ethical Hacking", level: 88 },
      { name: "OWASP Top 10 & Web Security", level: 86 },
      { name: "Network Security & Recon", level: 85 },
      { name: "Threat Intelligence & Malware Analysis", level: 80 },
      { name: "Red Teaming & Emulation", level: 82 }
    ],
    tools: [
      "Kali Linux",
      "Nmap",
      "Burp Suite",
      "Wireshark",
      "Metasploit",
      "SQLMap",
      "MITRE Caldera",
      "Atomic Red Team",
      "MISP",
      "OpenCTI"
    ]
  },
  {
    title: "Programming & Full-Stack",
    skills: [
      { name: "Frontend (React.js, Vite, Next.js, Tailwind)", level: 90 },
      { name: "Backend & APIs (Node.js, Express, Flask, FastAPI)", level: 86 },
      { name: "Databases (MongoDB, PostgreSQL, MySQL, SQLite)", level: 84 },
      { name: "Languages (Python, JS/TS, Java, SQL)", level: 88 },
      { name: "Testing & Realtime (Jest, Supertest, SocketIO)", level: 80 }
    ],
    tools: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Java",
      "SQL",
      "React.js",
      "Vite",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Flask",
      "FastAPI",
      "RESTful APIs",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Jest",
      "Supertest",
      "Flask-SocketIO",
      "WebSockets"
    ]
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS (EC2, S3)", level: 82 },
      { name: "Docker & Docker Compose", level: 84 },
      { name: "Git, GitHub & Linux", level: 88 }
    ],
    tools: ["AWS EC2", "AWS S3", "Docker", "Docker Compose", "Git", "GitHub", "Linux"]
  },
  {
    title: "Core Security Domains",
    skills: [
      { name: "Authentication & RBAC", level: 86 },
      { name: "ML-Based Phishing Detection", level: 82 },
      { name: "Cloud Security Principles", level: 80 }
    ],
    tools: [
      "VAPT",
      "Ethical Hacking",
      "OWASP Top 10",
      "Web & Network Security",
      "Malware Analysis",
      "Threat Intelligence",
      "Red Teaming"
    ]
  }
];

export const projects: ProjectItem[] = [
  {
    icon: "🏥",
    name: "IHROS – Hospital Resource System",
    sub: "Intelligent Hospital Resource Optimization System",
    desc: "Built a hospital resource management application covering doctors, patients, departments, beds and appointments, with an operational dashboard and REST API.",
    backDesc:
      "Implemented JWT authentication, role-based access control, request validation, rate limiting and authenticated patient-file workflows. Added Jest and Supertest API tests and configured Docker Compose for the API and MongoDB.",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "Docker Compose"],
    githubUrl: "https://github.com/kalviumcommunity/S91_KRAarshanth_Capstone_CareSync",
    linkLabel: "View Repository →",
    category: "software"
  },
  {
    icon: "🛡️",
    name: "PhishGuard – Email Threat Monitor",
    sub: "Real-Time Email Threat Monitor",
    desc: "Developed a hybrid email threat detection application combining machine-learning classification with heuristic checks for suspicious URLs, domains and social-engineering patterns.",
    backDesc:
      "Implemented manual email scanning, local folder monitoring and IMAP inbox monitoring, with live scan updates through WebSockets.",
    tags: ["Python", "Flask", "Flask-SocketIO", "scikit-learn"],
    githubUrl: "https://github.com/Aarsh29/Phishing-Email-Detection-Model-v1",
    linkLabel: "View Repository →",
    category: "security"
  },
  {
    icon: "🔐",
    name: "SHIELD – Password Security Auditor",
    sub: "Password Security Auditor",
    desc: "Built a password auditing application with entropy estimation, pattern and dictionary checks, repetition detection and estimated crack-time analysis.",
    backDesc:
      "Implemented password-history checks using hashed fingerprints and bcrypt, with Have I Been Pwned range queries using k-anonymity.",
    tags: ["Python", "Flask", "SQLite", "bcrypt", "Have I Been Pwned API"],
    githubUrl: "https://github.com/Aarsh29/Password-Strength-Checker-version-2",
    linkLabel: "View Repository →",
    category: "security"
  },
  {
    icon: "🧘",
    name: "YFL Yoga – Client Website",
    sub: "Live Client-Facing Website (Creaviq)",
    desc: "Developed the frontend of a live client-facing yoga and wellness website as part of the Creaviq development team.",
    backDesc:
      "Built with React.js and Tailwind CSS. Launched publicly in November 2026 with positive feedback from the client and company management.",
    tags: ["React.js", "Tailwind CSS", "Client Project"],
    githubUrl: "https://yflyoga.com",
    linkLabel: "Visit yflyoga.com →",
    category: "web"
  },
  {
    icon: "💻",
    name: "LapSparks – Laptop E-Commerce Website",
    sub: "Multi-Page Laptop Storefront",
    desc: "Built a multi-page laptop storefront with product listings, product information, sign-in/sign-up interface, shopping cart and navigation.",
    backDesc:
      "Built with HTML, CSS and JavaScript focusing on product listings, product information, sign-in/sign-up interface, shopping cart and navigation.",
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Aarsh29/LapSparks",
    linkLabel: "View Repository →",
    category: "web"
  }
];

export const certifications: CredentialItem[] = [
  {
    title: "Education for Sustainable Development – NPTEL",
    detail: "12-week course, 88/100, 4 credits."
  },
  {
    title: "Cyber Security & Ethical Hacking – Techobytes Technologies",
    detail: "IIT Madras Research Park; 40-hour bootcamp."
  },
  {
    title: "AWS Cloud Computing Internship",
    detail: "Hatak R Non-Lethal Security Solutions Pvt Ltd."
  },
  {
    title: "Introduction to Information Security",
    detail: "Great Learning Academy."
  },
  {
    title: "Front End Development (HTML)",
    detail: "Great Learning Academy."
  }
];

export const achievements: CredentialItem[] = [
  {
    title: "Second Place, AMET Internal Hackathon 2025",
    detail: "Institution’s Innovation Council."
  },
  {
    title: "Top 10 Participant, NoisyFoxes AI R&D Internship",
    detail: "Selected among the Top 10 participants, NoisyFoxes AI Research and Development Internship Programme."
  },
  {
    title: "Makethon ’25 – VIT Chennai",
    detail: "24-hour technical event at VIT Chennai with L&T Technology Services."
  },
  {
    title: "World, Asia & India Book of Records Recognition",
    detail: "Associated with the 2021 mass femto-satellite launch event, Rameswaram."
  },
  {
    title: "Certificate of Appreciation",
    detail: "Dr. APJ Abdul Kalam International Foundation."
  }
];

export const timelineItems: TimelineItem[] = [
  {
    year: "2021",
    title: "Mass Femto-Satellite Launch Recognition",
    desc: "World, Asia and India Book of Records recognition associated with the 2021 mass femto-satellite launch event, Rameswaram, and Certificate of Appreciation from Dr. APJ Abdul Kalam International Foundation."
  },
  {
    year: "2024",
    title: "Started B.Tech CSE (Cyber Security)",
    desc: "Academy of Maritime Education and Training (AMET University), Chennai in academic collaboration with Kalvium (2024–2028). CGPA: 7.5/10 (through Semester 4)."
  },
  {
    year: "2025",
    title: "Hackathons, Leadership & Security Bootcamp",
    desc: "Second Place at AMET Internal Hackathon 2025, participated in Makethon ’25 at VIT Chennai with L&T Technology Services, Documentation Archivist for the CSE Department (2025–2026), and 40-hour Cybersecurity & Ethical Hacking bootcamp at Techobytes Technologies, IIT Madras Research Park (December 2025)."
  },
  {
    year: "Feb – Mar 2026",
    title: "India Space Lab Winter Internship",
    desc: "Completed technical training in Advanced Drone Technology, CanSat and CubeSat programs, Rocketry Science, Remote Sensing and GIS, and Disaster Management."
  },
  {
    year: "Jun – Jul 2026",
    title: "AWS Cloud Computing Intern @ Hatak R",
    desc: "Completed internship training covering AWS core services, cloud architecture, security principles, deployment methodologies, and hands-on activities involving Amazon EC2 and Amazon S3."
  },
  {
    year: "Jun – Oct 2026",
    title: "Software Developer Intern @ Creaviq",
    desc: "Developed the React.js and Tailwind CSS frontend of YFL Yoga (yflyoga.com); the website launched publicly in November 2026 with positive feedback from the client and company management."
  }
];
