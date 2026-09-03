export const profile = {
  name: "Yeshwanth Raj Selvaraj",
  roles: [
    "AI Research Engineer",
    "Cloud Security Researcher",
    "Quantum Computing Researcher",
    "ML Systems Engineer",
  ],
  location: "Chennai, India",
  email: "yeshselva1@gmail.com",
  phone: "+91 8122995972",
  github: "https://github.com/yeshwanthrajselvaraj",
  linkedin: "https://www.linkedin.com/in/yeshwanth-raj-selvaraj-153796248/",
  leetcode: "https://leetcode.com/u/yeshwanthrajselvaraj/",
  credly: "https://www.credly.com/users/yeshwanth-raj-selvaraj",
  scholar: "https://scholar.google.com",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Yeshwanth_Raj_Selvaraj_Resume.pdf",
  bio:
    "Computer Science Engineering student (Cyber Security) with strong software engineering fundamentals and expertise in Python, Java, C++, Go, and JavaScript. Experienced in building AI/ML systems, LLM-driven applications, cloud-native platforms, and secure backend services using AWS, Kubernetes (EKS), Docker, and Terraform.",
  goals:
    "Strong foundation in scalable system design, DevSecOps, VAPT, threat modeling, and MITRE ATT&CK. Author of a peer-reviewed ML publication in IEEE Xplore, multi-hackathon winner, and active researcher in Quantum Machine Learning (QML) and Post-Quantum Cryptography (PQC).",
};

export type EducationEntry = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  institutionShort: string;
  location: string;
  period: string;
  status?: string;
  statusBadge?: string;
  focusAreas?: string[];
  highlights?: string[];
  performance?: { label: string; value: string }[];
  specialization?: string;
  background?: string;
  activities?: string[];
  skillsDeveloped?: string[];
};

export const educationEntries: EducationEntry[] = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering (Cyber Security)",
    institution: "Amrita Vishwa Vidyapeetham",
    institutionShort: "Amrita",
    location: "Chennai, India",
    period: "August 2023 – August 2027",
    status: "Currently Pursuing",
    statusBadge: "7th Semester",
    focusAreas: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Cyber Security & VAPT",
      "Cloud Infrastructure & DevSecOps",
      "Data Structures & Algorithms",
      "Distributed Systems",
      "Computer Networks",
      "Operating Systems & eBPF",
      "Software Engineering",
      "Quantum Machine Learning & PQC",
    ],
    highlights: [
      "Author of Peer-Reviewed ML Publication Published in IEEE Xplore (ICPC2T 2026, NIT Raipur)",
      "Ongoing Research in Quantum Error Mitigation and Quantum Cloud Computing",
      "eJPT (Junior Penetration Tester) & Multi-Cloud Industry Certifications",
      "First Prize Winner, Infineon Technologies Hackathon (DSA Track)",
      "Club Coordinator, AMIGOS Amrita Game Development Club (Nov 2023 – Nov 2025)",
      "Solved 100+ LeetCode DSA Problems & Hands-on OWASP Top 10 Mastery",
    ],
  },
  {
    id: "hssc",
    degree: "Higher Secondary & Secondary Education",
    field: "CBSE Curriculum — PCMC Stream",
    institution: "SBOA School & Junior College",
    institutionShort: "SBOA",
    location: "Chennai, India",
    period: "Completed",
    specialization: "Physics, Chemistry, Mathematics, and Computer Science (PCMC)",
    performance: [
      { label: "CBSE Class X", value: "90.4%" },
      { label: "CBSE Class XII (PCMC)", value: "78.6%" },
    ],
    background:
      "Completed Higher Secondary Education with a strong foundation in Mathematics, Computer Science, and analytical problem solving. Developed technical and communication skills through academics, leadership activities, sports, and extracurricular participation.",
    activities: [
      "Member of School Football Team — Inter-School Tournaments",
      "Public Speaking and Communication Activities",
      "Event Organization and School Leadership Initiatives",
      "Science Competitions and STEM Academic Events",
      "Inter-School Academic and Co-Curricular Competitions",
    ],
    skillsDeveloped: [
      "Python",
      "MySQL",
      "C Programming",
      "HTML",
      "CSS",
      "Project Management",
      "Teamwork",
      "Leadership",
      "Communication",
    ],
  },
];

// Backward-compatible export
export const education = {
  degree: "B.Tech, Computer Science and Engineering (Cyber Security)",
  school: "Amrita Vishwa Vidyapeetham, Chennai",
  period: "08/2023 – 08/2027 (Currently in 7th Semester)",
};

export const experience = [
  {
    role: "Cloud Security Research Engineer",
    org: "Zepto Marketplace Private Limited",
    period: "06/2026 – 08/2026",
    mode: "Bengaluru, Karnataka, India (On-site)",
    points: [
      "Researching and analyzing cloud security architectures across AWS, Kubernetes (EKS), and cloud-native environments, with a focus on Zero Trust and defense-in-depth security models.",
      "Conducting threat modeling, vulnerability assessments, and attack surface analysis to identify and mitigate risks across cloud infrastructure and containerized applications.",
      "Evaluating IAM frameworks, VPC security configurations, WAF policies, and Kubernetes security controls to strengthen enterprise security posture.",
      "Investigating security automation, cloud threat detection, and incident response strategies, gaining hands-on exposure to modern cloud security operations and risk management practices.",
    ],
  },
  {
    role: "AI & Cloud Services Intern",
    org: "VINSINFO",
    period: "02/2026 – 05/2026",
    mode: "Chennai, Tamil Nadu, India (Hybrid)",
    points: [
      "Deployed and operated cloud-native applications on AWS using Docker and Kubernetes (EKS), ensuring high availability and scalable container orchestration.",
      "Engineered secure cloud infrastructure with AWS VPC segmentation, IAM least-privilege policies, and AWS WAF, aligned with cloud security best practices.",
      "Built serverless, event-driven workflows using AWS Lambda and API Gateway for automated backend processing.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "Goklyn Pvt. Ltd.",
    period: "09/2025 – 12/2025",
    mode: "Internship",
    points: [
      "Built and optimized full-stack web applications using React.js, Node.js, JavaScript, and Python, improving performance and reliability.",
      "Strengthened debugging, testing, and version-control workflows via GitHub-based collaborative development.",
      "Implemented UI/UX components from Figma specifications, ensuring design-to-code fidelity.",
    ],
  },
];

export const careerTimeline = [
  { year: "2023", title: "Started B.Tech CSE (Cyber Security)", org: "Amrita Vishwa Vidyapeetham", type: "education" },
  { year: "2025", title: "Software Development Intern", org: "Goklyn Pvt. Ltd.", type: "internship" },
  { year: "2026", title: "AI & Cloud Services Intern", org: "VINSINFO", type: "internship" },
  { year: "2026", title: "Cloud Security Research Engineer", org: "Zepto Marketplace", type: "research" },
  { year: "2026", title: "Published Research in IEEE Xplore", org: "ICPC2T 2026, NIT Raipur", type: "research" },
];

export const activeResearch = {
  label: "Current Research Frontier",
  title:
    "A Comparative Benchmark of Quantum Error Mitigation Techniques on Commercial QaaS Platforms",
  status: ["Research in Progress", "Conference Submission in Progress"],
  areas: [
    "Quantum Computing",
    "Quantum Error Mitigation",
    "Quantum Cloud Computing",
    "Artificial Intelligence",
    "Machine Learning",
    "NISQ Systems",
  ],
  abstract:
    "A systematic evaluation of zero-noise extrapolation, probabilistic error cancellation, and symmetry verification techniques across IBM Quantum, Amazon Braket, and Azure Quantum, benchmarking fidelity recovery, overhead, and scalability on NISQ-era hardware.",
  timeline: [
    { phase: "Literature Review", status: "complete" as const },
    { phase: "Platform Benchmarking (Current State)", status: "active" as const },
    { phase: "Error Mitigation Pipeline", status: "pending" as const },
    { phase: "Comparative Analysis", status: "pending" as const },
    { phase: "Manuscript Preparation", status: "pending" as const },
  ],
};

export const publication = {
  label: "Published Research",
  title:
    "Gradient Boosting-Based Framework for Alzheimer's Disease Prediction Using Clinical and Lifestyle Data",
  venue: "Published in IEEE Xplore – ICPC2T 2026, NIT Raipur",
  link: "https://ieeexplore.ieee.org/document/11646411",
  documentId: "11646411",
  publisher: "IEEE Xplore",
  conference: "ICPC2T 2026 (NIT Raipur)",
  areas: [
    "Gradient Boosting",
    "XGBoost & LightGBM",
    "SHAP Explainability",
    "Ensemble Learning",
    "Healthcare AI",
    "Clinical Data Analysis",
  ],
  abstract:
    "Designed an interpretable ensemble ML pipeline using XGBoost and LightGBM on 2,149 patient records spanning 35 clinical, cognitive, and lifestyle features. Achieved 95.35% accuracy and 0.948 ROC-AUC through ensemble learning and stratified cross-validation, applying SHAP to interpret key predictive features including MMSE, ADL, and Functional Assessment scores.",
  metrics: [
    { label: "Accuracy", value: "95.35%" },
    { label: "ROC-AUC", value: "0.948" },
    { label: "Dataset Size", value: "2,149 Records" },
    { label: "Features", value: "35 Attributes" },
  ],
};

export const researchInterests = [
  "Quantum Machine Learning (QML)",
  "Post-Quantum Cryptography (PQC)",
  "Cloud Security & DevSecOps",
  "Zero Trust Architecture",
  "Graph Neural Networks (GNNs)",
  "Reinforcement Learning (RL)",
  "Dynamic Malware Analysis",
  "Network Forensics & eBPF",
  "Large Language Models (LLMs)",
  "Quantum Error Mitigation",
];

export const projects = [
  {
    id: "p01",
    name: "Autonomous Adversarial Security Assessment System for VAPT",
    tag: "AI-Driven VAPT · Digital Twin Framework",
    description:
      "Engineered a digital twin-based platform enabling production-safe vulnerability discovery, attack simulation, and exploit validation without risking live infrastructure. Automated end-to-end vulnerability scanning and findings correlation via FastAPI with OWASP ZAP, Nuclei, and Metasploit. Applied DQN-based Reinforcement Learning to discover multi-stage attack paths and GANs for zero-day anomaly detection with ELK Stack monitoring.",
    stack: ["Python", "FastAPI", "OWASP ZAP", "Nuclei", "Metasploit", "Docker", "Kubernetes", "DQN", "GANs", "ELK Stack", "DevSecOps"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p02",
    name: "Cloud IAM Forensics Framework for Threat Detection",
    tag: "Cloud Security & Digital Forensics",
    description:
      "Built a multi-cloud IAM forensic framework spanning AWS, Azure, and GCP to detect identity-based threats, privilege misuse, and misconfigurations at scale. Combined graph analytics with ML-based threat classification, mapping detected behaviors directly to the MITRE ATT&CK framework and generating automated forensic reports.",
    stack: ["Python", "Flask", "Scikit-learn", "NetworkX", "AWS CloudTrail", "Azure Logs", "GCP Audit Logs"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p03",
    name: "TorViz – Tor & VPN Traffic Deanonymization Engine",
    tag: "Network Forensics & Intelligence Platform",
    description:
      "Developed a network forensics platform for deep packet inspection (DPI) and analysis of Tor, VPN, and encrypted traffic using NetFlow/IPFIX and PCAP processing. Implemented JA3 TLS fingerprinting, eBPF-based traffic attribution, and C2 channel detection for real-time forensic monitoring and adversary identification.",
    stack: ["Python", "FastAPI", "React.js", "Scapy", "eBPF", "NetFlow/IPFIX", "JA3", "Docker", "Linux"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p04",
    name: "Behavioral Malware Intelligence using LLMs and API Graph Analytics",
    tag: "Cybersecurity Research · Dynamic Malware Analysis",
    description:
      "Developed a dynamic malware detection framework using Heterogeneous Graph Transformers (HGT), LLMs, and Retrieval-Augmented Generation (RAG). Built a ~100K-record Behavioral Malware Knowledge Dataset (BMKD) with MITRE ATT&CK enrichment and sandbox behavioral analysis, alongside a FAISS-based retrieval pipeline with SHAP explainability benchmarked against GCN, GAT, and GraphSAGE.",
    stack: ["Python", "PyTorch", "PyTorch Geometric", "HGT", "FAISS", "RAG", "SHAP", "MITRE ATT&CK"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p05",
    name: "AI-Driven LEO Satellite Mesh Routing & Space Edge Computing",
    tag: "Graph ML · Networking · Edge Computing",
    description:
      "Designed a software-defined networking (SDN) platform for dynamic, fault-tolerant routing across Low Earth Orbit (LEO) satellite constellations. Built a large-scale orbital simulation framework and applied Temporal GCNs for traffic prediction, congestion forecasting, and route optimization.",
    stack: ["Go", "Python", "PyTorch Geometric", "Temporal GCNs", "GNNs", "Docker", "WebSockets", "Distributed Systems", "Edge Computing"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p06",
    name: "AI-Driven Job Intelligence & Automation Platform",
    tag: "Applied AI · Automation Systems",
    description:
      "Built an LLM-powered platform for automated resume parsing, skill extraction, and role-suitability scoring. Automated job discovery workflows end-to-end using secure authentication, browser automation (Playwright), and intelligent web data extraction.",
    stack: ["Python", "Playwright", "LangChain", "Streamlit", "LLMs"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
];

export const capabilityClusters = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    skills: ["Deep Learning", "LLMs", "NLP", "Computer Vision", "GenAI", "Multi-Agent Systems"],
    x: 22,
    y: 18,
  },
  {
    id: "ml",
    label: "Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "RL", "GNNs", "XGBoost", "LightGBM", "SHAP"],
    x: 50,
    y: 12,
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Kubernetes (EKS)", "Terraform", "CI/CD", "Zero Trust"],
    x: 78,
    y: 22,
  },
  {
    id: "security",
    label: "Cybersecurity",
    skills: ["eJPT", "VAPT", "OWASP ZAP", "MITRE ATT&CK", "eBPF", "DevSecOps", "Threat Detection"],
    x: 85,
    y: 52,
  },
  {
    id: "quantum",
    label: "Quantum & Security",
    skills: ["QML", "PQC", "Error Mitigation", "NISQ Systems", "Qiskit"],
    x: 15,
    y: 52,
  },
  {
    id: "software",
    label: "Software Engineering",
    skills: ["Python", "Java", "C++", "Go", "JavaScript", "SQL", "FastAPI", "React.js"],
    x: 35,
    y: 78,
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    skills: ["Microservices", "Event-Driven", "ELK Stack", "Networking", "WebSockets"],
    x: 62,
    y: 78,
  },
  {
    id: "dsa",
    label: "DSA & Problem Solving",
    skills: ["Graphs", "Dynamic Programming", "Dijkstra", "Trees", "LeetCode 100+"],
    x: 68,
    y: 48,
  },
];

export const capabilityConnections: [string, string][] = [
  ["ai", "ml"],
  ["ml", "quantum"],
  ["ml", "dsa"],
  ["ai", "software"],
  ["cloud", "distributed"],
  ["cloud", "security"],
  ["security", "software"],
  ["quantum", "ml"],
  ["dsa", "software"],
  ["distributed", "cloud"],
  ["ai", "dsa"],
];

export const expertiseAreas = [
  {
    title: "AI/ML & Research Systems",
    description: "Design and evaluation of deep learning, reinforcement learning, and GNN pipelines with reproducible methodology and empirical rigor.",
    topics: ["Graph Neural Networks", "LLMs & RAG", "Reinforcement Learning", "Quantum Machine Learning", "SHAP Explainability"],
  },
  {
    title: "Cloud Security & DevSecOps",
    description: "Enterprise security architecture across AWS, Kubernetes (EKS), Zero Trust models, and automated adversarial threat detection.",
    topics: ["VAPT & Threat Modeling", "IAM Forensics", "MITRE ATT&CK", "eBPF & Network DPI", "Zero Trust Architecture"],
  },
  {
    title: "Algorithms & Scalable Backends",
    description: "Strong foundations in data structures, algorithms, and microservices for production-grade, fault-tolerant systems.",
    topics: ["FastAPI & Microservices", "Graph Algorithms", "Distributed Systems", "Kubernetes & Docker", "Event-Driven Workflows"],
  },
];

export const skills = {
  "Programming Languages": ["Python", "Java", "C++", "Go", "JavaScript", "SQL", "C"],
  "AI/ML & Data Science": [
    "GenAI",
    "LLMs",
    "Deep Learning",
    "Reinforcement Learning",
    "NLP",
    "Computer Vision",
    "GNNs",
    "Multi-Agent Systems",
    "XGBoost",
    "LightGBM",
    "CNNs",
    "RNNs",
    "SHAP",
    "GANs",
  ],
  "Frameworks & Libraries": [
    "PyTorch",
    "TensorFlow",
    "FastAPI",
    "Flask",
    "LangChain",
    "Ray RLlib",
    "vLLM",
    "NumPy",
    "Pandas",
    "Scikit-learn",
  ],
  "Cloud, DevOps & MLOps": [
    "AWS (EC2, Lambda, API Gateway, IAM, VPC, WAF, CloudTrail)",
    "Docker",
    "Kubernetes (EKS)",
    "Terraform",
    "CI/CD",
    "Zero Trust Architecture",
  ],
  "Cybersecurity & Security Tools": [
    "eJPT",
    "OWASP ZAP",
    "Nuclei",
    "Metasploit",
    "Burp Suite",
    "Wireshark",
    "Nmap",
    "Kali Linux",
    "VAPT",
    "DevSecOps",
    "Threat Detection",
    "Network Forensics",
    "MITRE ATT&CK",
    "eBPF",
  ],
  "Databases & Analytics": [
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "ELK Stack",
    "ETL Pipelines",
    "Tableau",
    "Power BI",
  ],
  "Web & Developer Tools": [
    "React.js",
    "Node.js",
    "Express.js",
    "HTML5",
    "CSS3",
    "REST APIs",
    "Linux",
    "Git",
    "GitHub",
    "Bash",
    "Playwright",
    "Streamlit",
    "Android Studio",
    "VS Code",
    "Figma",
  ],
  "Open Science & Research": [
    "Open Code",
    "Open Data",
    "Open Results",
    "Open Science",
    "Open Tools and Resources",
    "Ethos of Open Science",
  ],
};

export const engineeringImpact = {
  projectsBuilt: 6,
  researchPapers: 2,
  internships: 3,
  certifications: 22,
};

export type Certification = {
  name: string;
  issuer: string;
  issuerShort: string;
  category: "ai" | "cloud" | "security" | "dsa";
  year: string;
  credentialId?: string;
  verifyUrl?: string;
};

export type CertificationGroup = {
  issuer: string;
  issuerShort: string;
  color: string;
  certs: Certification[];
};

export const certificationStats = {
  total: 22,
  security: 11,
  cloud: 3,
  ai: 4,
  dsa: 4,
};

export const certificationGroups: CertificationGroup[] = [
  {
    issuer: "NASA Open Science",
    issuerShort: "NASA",
    color: "#0B3D91",
    certs: [
      {
        name: "NASA Open Science 101",
        issuer: "NASA Open Science",
        issuerShort: "NASA",
        category: "dsa",
        year: "August 2026",
        credentialId: "c0b0955d-b7ad-4ce1-87f8-372dd9d3cb2f",
      },
      {
        name: "NASA Open Science Essentials",
        issuer: "NASA Open Science",
        issuerShort: "NASA",
        category: "dsa",
        year: "August 2026",
        credentialId: "8d7763b3-02d5-4029-bede-f6a30e244865",
      },
    ],
  },
  {
    issuer: "INE Security",
    issuerShort: "INE",
    color: "#E11D48",
    certs: [
      {
        name: "eJPT (Junior Penetration Tester)",
        issuer: "INE Security",
        issuerShort: "INE",
        category: "security",
        year: "August 2026",
      },
    ],
  },
  {
    issuer: "Oracle Cloud Infrastructure",
    issuerShort: "Oracle",
    color: "#F80000",
    certs: [
      {
        name: "Architect Associate",
        issuer: "Oracle Cloud Infrastructure",
        issuerShort: "Oracle",
        category: "cloud",
        year: "2025",
      },
      {
        name: "Networking Certification",
        issuer: "Oracle Cloud Infrastructure",
        issuerShort: "Oracle",
        category: "cloud",
        year: "2025",
      },
      {
        name: "Generative AI Professional",
        issuer: "Oracle Cloud Infrastructure",
        issuerShort: "Oracle",
        category: "cloud",
        year: "2025",
      },
    ],
  },
  {
    issuer: "Infosys Springboard",
    issuerShort: "Infosys",
    color: "#007CC3",
    certs: [
      {
        name: "Artificial Intelligence Primer Certification",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
      {
        name: "Principles of Generative AI Certification",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
      {
        name: "OpenAI GPT-3 for Developers",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
      {
        name: "Deep Learning for Developers",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
    ],
  },
  {
    issuer: "NPTEL, IIT Kharagpur",
    issuerShort: "NPTEL",
    color: "#1C75BC",
    certs: [
      {
        name: "DSA in Java",
        issuer: "NPTEL, IIT Kharagpur",
        issuerShort: "NPTEL",
        category: "dsa",
        year: "2024",
      },
      {
        name: "Cloud Computing (Elite)",
        issuer: "NPTEL, IIT Kharagpur",
        issuerShort: "NPTEL",
        category: "dsa",
        year: "2024",
      },
      {
        name: "Ethical Hacking",
        issuer: "NPTEL, IIT Kharagpur",
        issuerShort: "NPTEL",
        category: "security",
        year: "2024",
      },
    ],
  },
  {
    issuer: "Cisco Networking Academy",
    issuerShort: "Cisco",
    color: "#049FD9",
    certs: [
      {
        name: "Ethical Hacking",
        issuer: "Cisco Networking Academy",
        issuerShort: "Cisco",
        category: "security",
        year: "2024",
      },
      {
        name: "Cyber Threat Management",
        issuer: "Cisco Networking Academy",
        issuerShort: "Cisco",
        category: "security",
        year: "2024",
      },
      {
        name: "Endpoint Security",
        issuer: "Cisco Networking Academy",
        issuerShort: "Cisco",
        category: "security",
        year: "2024",
      },
      {
        name: "Network Defense",
        issuer: "Cisco Networking Academy",
        issuerShort: "Cisco",
        category: "security",
        year: "2024",
      },
    ],
  },
  {
    issuer: "Palo Alto Networks",
    issuerShort: "Palo Alto",
    color: "#FA582D",
    certs: [
      {
        name: "Network Security Fundamentals",
        issuer: "Palo Alto Networks",
        issuerShort: "Palo Alto",
        category: "security",
        year: "2024",
      },
      {
        name: "Cybersecurity Fundamentals",
        issuer: "Palo Alto Networks",
        issuerShort: "Palo Alto",
        category: "security",
        year: "2024",
      },
      {
        name: "Cloud Security Fundamentals",
        issuer: "Palo Alto Networks",
        issuerShort: "Palo Alto",
        category: "security",
        year: "2024",
      },
      {
        name: "Security Operations Fundamentals (SecOps)",
        issuer: "Palo Alto Networks",
        issuerShort: "Palo Alto",
        category: "security",
        year: "2024",
      },
    ],
  },
  {
    issuer: "Ethical Byte",
    issuerShort: "Ethical Byte",
    color: "#10B981",
    certs: [
      {
        name: "Penetration Pro Essential (PPE)",
        issuer: "Ethical Byte",
        issuerShort: "Ethical Byte",
        category: "security",
        year: "2024",
        credentialId: "EBPPE12AMR25029",
      },
    ],
  },
];

// Flat list for backward compatibility
export const certifications = certificationGroups.flatMap((g) => g.certs);

export const achievements = [
  {
    title: "First Prize Winner — Infineon Technologies Hackathon",
    detail:
      "First Prize Winner, DSA Track in 'Defend the Kingdom' (Jan 2026). Won among 10+ teams (40+ participants) by engineering a time-based simulation system using Dijkstra's Algorithm (evaluated against A*) with event-driven logic, resource-constraint handling, and XML input parsing.",
  },
  {
    title: "Club Coordinator — AMIGOS Amrita (Game Dev Club)",
    detail:
      "Club Coordinator at Amrita Vishwa Vidyapeetham (Nov 2023 – Nov 2025). Mentored members in Blender, Unity, and C# scripting; organized technical workshops and hackathons; coordinated BotBattleX 2025 under Amrita CyberNation (ACN 2025), a national-level design sprint with 50+ participants.",
  },
  {
    title: "Published ML Research — IEEE Xplore",
    detail:
      "Published in IEEE Xplore at ICPC2T 2026, NIT Raipur for ensemble ML with XGBoost, LightGBM, and SHAP interpretability on clinical and lifestyle healthcare records (95.35% Accuracy, 0.948 ROC-AUC).",
  },
  {
    title: "LeetCode & Competitive DSA Problem Solving",
    detail:
      "Solved 100+ problems on LeetCode across DSA, graphs, dynamic programming, trees, and greedy algorithms, with hands-on mastery in secure coding and OWASP Top 10 vulnerability remediation.",
    link: "https://leetcode.com/u/yeshwanthrajselvaraj/",
    linkText: "View LeetCode Profile",
  },
  {
    title: "Finalist — Punjab National Bank (PNB) Hackathon",
    detail:
      "Finalist for developing Q-Sentra, a Post-Quantum Cryptography (PQC) readiness assessment platform that analyzes certificates and exposed APIs to identify cryptographic risks and evaluate quantum-era security posture.",
  },
];

export const githubUsername = "yeshwanthrajselvaraj";

export const recruiterSummary = {
  headline: "AI Research Engineer · Cloud Security Researcher · QML & DevSecOps",
  highlights: [
    "eJPT (Junior Penetration Tester) certified with offensive & defensive security expertise",
    "Cloud security research at Zepto Marketplace across AWS, Kubernetes (EKS), and Zero Trust",
    "Peer-reviewed ML research published in IEEE Xplore (ICPC2T 2026, NIT Raipur)",
    "Engineered 6 research-grade systems across AI, network forensics, dynamic malware analysis, and cloud security",
    "First Prize Winner at Infineon Technologies Hackathon (DSA Track)",
  ],
  coreSkills: [
    "Python",
    "Java",
    "C++",
    "Go",
    "PyTorch",
    "AWS & EKS",
    "Docker & Kubernetes",
    "FastAPI",
    "VAPT & eJPT",
    "OWASP ZAP",
    "Zero Trust",
    "MITRE ATT&CK",
  ],
};

export const heroHighlights = [
  { label: "Research Focus", value: "Quantum & AI Systems" },
  { label: "Engineering", value: "Cyber Security & Cloud" },
  { label: "Publication", value: "IEEE Xplore (ICPC2T 2026)" },
];
