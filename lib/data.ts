export const profile = {
  name: "Yeshwanth Raj Selvaraj",
  roles: [
    "AI Research Engineer",
    "Quantum Computing Researcher",
    "Cloud Security Engineer",
    "ML Systems Researcher",
  ],
  location: "Chennai, India",
  email: "yeshselva1@gmail.com",
  phone: "+91 8122995972",
  github: "https://github.com/yeshwanthrajselvaraj",
  linkedin: "https://www.linkedin.com/in/yeshwanth-raj-selvaraj-153796248/",
  credly: "https://www.credly.com/users/yeshwanth-raj-selvaraj",
  scholar: "https://scholar.google.com",
  resumeUrl: "/resume.pdf",
  resumeFilename: "Yeshwanth_Raj_Selvaraj_Resume.pdf",
  bio:
    "I work at the intersection of machine learning, quantum computing, and offensive security, building systems that learn and analyzing systems that have not yet learned to defend themselves. My research spans quantum error mitigation on commercial QaaS platforms, reinforcement learning for autonomous security assessment, and graph-based threat detection across multi-cloud environments.",
  goals:
    "Long term, I aim to build research-grade systems that close the gap between AI capability and AI security: autonomous red-teaming, verifiable defense, and infrastructure that anticipates attack rather than reacting to it.",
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
      "Cyber Security",
      "Cloud Computing",
      "Data Structures & Algorithms",
      "Distributed Systems",
      "Computer Networks",
      "Operating Systems",
      "Software Engineering",
      "Quantum Computing",
    ],
    highlights: [
      "Active Research Contributor",
      "Publication Accepted at ICPC2T 2026, NIT Raipur",
      "Ongoing Research in Quantum Error Mitigation and Quantum Cloud Computing",
      "Multiple Industry Certifications in AI, Cloud, and Cyber Security",
      "Club Coordinator, AMIGOS Amrita Game Development Club",
      "Hackathon Winner",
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
  school: "Amrita Vishwa Vidyapeetham",
  period: "2023 to 2027 (Expected)",
};

export const experience = [
  {
    role: "Cloud Security Research Engineer",
    org: "Zepto Marketplace Private Limited",
    period: "Current",
    points: [
      "Researching multi-cloud IAM threat surfaces and forensic detection pipelines at production scale.",
      "Mapping adversarial cloud behaviors against the MITRE ATT&CK framework to harden access-control policy.",
    ],
  },
  {
    role: "AI Intern",
    org: "Infosys Springboard",
    period: "Current",
    mode: "Remote Internship",
    points: [
      "Built and evaluated applied ML pipelines across structured and unstructured datasets.",
      "Completed Infosys applied AI curriculum with hands-on model deployment exercises.",
    ],
  },
  {
    role: "AI & Cloud Services Intern",
    org: "VINSINFO",
    period: "Prior",
    points: [
      "Delivered cloud-integrated AI service prototypes across AWS-backed infrastructure.",
      "Supported applied ML feature work alongside cloud provisioning and deployment tasks.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "Goklyn Pvt. Ltd.",
    period: "Prior",
    points: [
      "Shipped production features across the software development lifecycle.",
      "Collaborated within an agile engineering team on full-stack delivery.",
    ],
  },
];

export const careerTimeline = [
  { year: "2023", title: "Started B.Tech CSE (Cyber Security)", org: "Amrita Vishwa Vidyapeetham", type: "education" },
  { year: "2024", title: "Software Development Intern", org: "Goklyn Pvt. Ltd.", type: "internship" },
  { year: "2024", title: "AI & Cloud Services Intern", org: "VINSINFO", type: "internship" },
  { year: "2025", title: "AI Intern", org: "Infosys Springboard", type: "internship" },
  { year: "2025", title: "Cloud Security Research Engineer", org: "Zepto Marketplace", type: "research" },
  { year: "2026", title: "Quantum Error Mitigation Research", org: "Independent Research", type: "research" },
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
  venue: "Accepted at ICPC2T 2026",
  abstract:
    "A gradient-boosted ensemble framework predicting Alzheimer's disease risk from combined clinical and lifestyle features, engineered for interpretability alongside predictive performance.",
  metrics: [
    { label: "Accuracy", value: "95.35%" },
    { label: "ROC-AUC", value: "0.948" },
  ],
};

export const researchInterests = [
  "Quantum Computing",
  "Quantum Error Mitigation",
  "Artificial Intelligence",
  "Machine Learning",
  "Reinforcement Learning",
  "Graph Neural Networks",
  "Cloud Security",
  "NISQ Systems",
  "Post-Quantum Cryptography",
  "AI-Assisted Optimization",
];

export const projects = [
  {
    id: "p01",
    name: "Autonomous Adversarial Security Assessment System",
    tag: "Reinforcement Learning, GANs, VAPT",
    description:
      "A digital-twin-based Vulnerability Assessment and Penetration Testing framework where a reinforcement learning agent probes a simulated replica of production infrastructure, while a GAN-based detector flags anomalous traffic generated by the agent's exploration in real time.",
    stack: ["PyTorch", "RL", "GANs", "Digital Twin", "Python"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p02",
    name: "Cloud IAM Forensics Framework",
    tag: "Multi-Cloud, Threat Detection",
    description:
      "A forensics framework correlating identity and access events across multi-cloud environments, mapping detected behaviors directly onto MITRE ATT&CK tactics to accelerate incident triage.",
    stack: ["AWS", "Python", "MITRE ATT&CK", "Graph Analysis"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p03",
    name: "TorViz",
    tag: "Network Forensics, Deanonymization",
    description:
      "A research platform for analyzing and visualizing Tor and VPN traffic patterns to study deanonymization techniques and strengthen network forensic tooling.",
    stack: ["Python", "Wireshark", "Network Analysis", "Visualization"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p04",
    name: "Multi-Agent Reinforcement Learning Warehouse System",
    tag: "MARL, Robotics Simulation",
    description:
      "A simulated warehouse environment where cooperating agents learn coordinated picking and routing policies under shared reward structures and resource contention.",
    stack: ["Python", "Multi-Agent RL", "Simulation"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p05",
    name: "AI-Driven LEO Satellite Mesh Routing Platform",
    tag: "Graph Neural Networks, Networking",
    description:
      "A learned routing layer for low-earth-orbit satellite mesh networks, using graph neural networks to predict optimal hop paths under constantly shifting topology.",
    stack: ["GNNs", "Python", "Network Simulation"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
  {
    id: "p06",
    name: "Agentic AI Job Intelligence & Automation Platform",
    tag: "Agentic AI, NLP, Automation",
    description:
      "An agentic AI platform that parses job market signals, orchestrates multi-step application workflows, and automates intelligence gathering through autonomous agent pipelines.",
    stack: ["Agentic AI", "NLP", "Python", "Automation", "LLMs"],
    github: "https://github.com/yeshwanthrajselvaraj",
    demo: "#",
  },
];

export const capabilityClusters = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    skills: ["Deep Learning", "LLMs", "NLP", "Computer Vision", "Generative AI"],
    x: 22,
    y: 18,
  },
  {
    id: "ml",
    label: "Machine Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Reinforcement Learning", "GNNs"],
    x: 50,
    y: 12,
  },
  {
    id: "cloud",
    label: "Cloud Engineering",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "Multi-Cloud"],
    x: 78,
    y: 22,
  },
  {
    id: "security",
    label: "Cybersecurity",
    skills: ["Threat Modeling", "VAPT", "Forensics", "MITRE ATT&CK", "DevSecOps"],
    x: 85,
    y: 52,
  },
  {
    id: "quantum",
    label: "Quantum Computing",
    skills: ["Qiskit", "Error Mitigation", "NISQ Systems", "QaaS Platforms"],
    x: 15,
    y: 52,
  },
  {
    id: "software",
    label: "Software Engineering",
    skills: ["Python", "Java", "C++", "Go", "JavaScript", "System Design"],
    x: 35,
    y: 78,
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    skills: ["Microservices", "Event-Driven", "Cloud Native", "Networking"],
    x: 62,
    y: 78,
  },
  {
    id: "dsa",
    label: "DSA",
    skills: ["Dynamic Programming", "Graph Algorithms", "Greedy", "Backtracking", "Trees"],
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
    title: "Research Engineering",
    description: "Design and evaluation of ML and quantum systems with reproducible methodology and rigorous benchmarking.",
    topics: ["Quantum Error Mitigation", "Applied ML", "Graph Neural Networks", "Reinforcement Learning"],
  },
  {
    title: "Cloud & Security",
    description: "Production-scale security research across multi-cloud environments and adversarial threat modeling.",
    topics: ["IAM Forensics", "MITRE ATT&CK", "Multi-Cloud", "Threat Detection"],
  },
  {
    title: "Algorithms & Systems",
    description: "Strong foundations in data structures, algorithms, and systems design for research-grade engineering.",
    topics: ["Dynamic Programming", "Graph Algorithms", "Distributed Systems", "System Architecture"],
  },
];

export const skills = {
  Programming: ["Python", "Java", "C++", "JavaScript", "SQL", "Go"],
  "AI / ML": [
    "PyTorch",
    "TensorFlow",
    "Scikit-learn",
    "NLP",
    "LLMs",
    "Computer Vision",
    "Reinforcement Learning",
    "Graph Neural Networks",
  ],
  "Data Structures & Algorithms": [
    "Dynamic Programming",
    "Graph Algorithms",
    "Greedy Methods",
    "Backtracking",
    "Binary Search",
    "Tree Traversals",
    "Sliding Window",
    "Union-Find",
  ],
  Cloud: ["AWS", "Docker", "Kubernetes", "Terraform"],
  Cybersecurity: [
    "OWASP ZAP",
    "Burp Suite",
    "Metasploit",
    "Wireshark",
    "Nmap",
    "Kali Linux",
    "Threat Modeling",
    "DevSecOps",
  ],
};

export const engineeringImpact = {
  projectsBuilt: 6,
  researchPapers: 2,
  internships: 4,
  certifications: 18,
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
  total: 18,
  cloud: 3,
  ai: 3,
  security: 9,
  dsa: 3,
};

export const certificationGroups: CertificationGroup[] = [
  {
    issuer: "Infosys Springboard",
    issuerShort: "Infosys",
    color: "#007CC3",
    certs: [
      {
        name: "Artificial Intelligence",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
      {
        name: "Machine Learning",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
      },
      {
        name: "Generative AI",
        issuer: "Infosys Springboard",
        issuerShort: "Infosys",
        category: "ai",
        year: "2025",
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
        name: "Generative AI Professional",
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
        name: "Security Operations Fundamentals",
        issuer: "Palo Alto Networks",
        issuerShort: "Palo Alto",
        category: "security",
        year: "2024",
      },
    ],
  },
  {
    issuer: "NPTEL",
    issuerShort: "NPTEL",
    color: "#1C75BC",
    certs: [
      {
        name: "Data Structures and Algorithms",
        issuer: "NPTEL",
        issuerShort: "NPTEL",
        category: "dsa",
        year: "2024",
      },
      {
        name: "Cloud Computing",
        issuer: "NPTEL",
        issuerShort: "NPTEL",
        category: "dsa",
        year: "2024",
      },
      {
        name: "Ethical Hacking",
        issuer: "NPTEL",
        issuerShort: "NPTEL",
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
      },
    ],
  },
];

// Flat list for backward compatibility
export const certifications = certificationGroups.flatMap((g) => g.certs);

export const achievements = [
  { title: "First Prize Winner", detail: "Infineon Technologies Hackathon" },
  { 
    title: "Finalist", 
    detail: "Punjab National Bank (PNB) Hackathon, for developing Q-Sentra, a Post-Quantum Cryptography (PQC) readiness assessment platform that analyzes publicly accessible certificates and exposed APIs to identify cryptographic risks, evaluate quantum-era security posture, and support migration toward quantum-resistant encryption frameworks." 
  },
  { title: "Club Coordinator", detail: "AMIGOS Amrita" },
  { title: "Published Research", detail: "ICPC2T 2026 Acceptance" },
  { title: "Active Research", detail: "Quantum Error Mitigation on QaaS Platforms" },
];

export const githubUsername = "yeshwanthrajselvaraj";

export const recruiterSummary = {
  headline: "AI Research Engineer, Quantum Computing, Cloud Security",
  highlights: [
    "Quantum error mitigation research on commercial QaaS platforms",
    "Cloud security research at Zepto Marketplace at production scale",
    "Six research-grade engineering systems built",
    "Published ML research accepted at ICPC2T 2026",
    "Strong foundations in algorithms, systems, and competitive problem solving",
  ],
  coreSkills: [
    "Python", "PyTorch", "Reinforcement Learning", "Quantum Computing",
    "Cloud Security", "Graph Neural Networks", "Dynamic Programming", "AWS",
  ],
};

export const heroHighlights = [
  { label: "Research Focus", value: "Quantum & AI Systems" },
  { label: "Engineering", value: "Computer Engineering" },
  { label: "Publication", value: "ICPC2T 2026" },
];
