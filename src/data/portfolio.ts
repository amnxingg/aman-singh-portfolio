export interface ProjectItem {
  id: "oct-ai" | "secure-2fa" | "pathfinder";
  index: string;
  title: string;
  subtitle: string;
  date: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  featuredLabel: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
  tier: "primary" | "secondary";
}

export interface TimelineItem {
  id: string;
  type: "Training" | "Education";
  period: string;
  title: string;
  organization: string;
  location?: string;
  grade?: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
}

export const PROFILE = {
  name: "Aman Singh",
  shortBrand: "aman.singh",
  role: "Computer Science & Engineering Undergraduate",
  focusLine: "Applied AI/ML · Full-Stack Systems · C++ & DSA",
  headline: "Engineering intelligent systems & dependable web software.",
  subheadline:
    "BTech Computer Science student at Lovely Professional University building explainable deep learning pipelines, secure authentication backends, and visual algorithmic tools.",
  location: "Phagwara, Punjab",
  cvPath: "/Aman-Singh-CV.pdf",
  cvFileName: "Aman-Singh-CV.pdf",
  contact: {
    email: "amnxingg@gmail.com",
    phone: "+91 8006502610",
    linkedin: "https://www.linkedin.com/in/amnxingg/",
    linkedinHandle: "linkedin.com/in/amnxingg",
    github: "https://github.com/amnxingg",
    githubHandle: "github.com/amnxingg",
  },
} as const;

export const ABOUT_COPY = {
  lead: "I am a Computer Science and Engineering undergraduate at Lovely Professional University (Aug' 24 – Present) focused on turning foundational theory into working software.",
  paragraphs: [
    "My work spans two complementary areas: applied machine learning and full-stack backend engineering. From training ResNet-50 models with Grad-CAM explainability for retinal OCT scan classification to designing two-factor TOTP authentication flows with Flask and SQLite, I care about building systems that are both technically sound and practical to use.",
    "Alongside Python-based AI and web development, I maintain a strong foundation in C++, Data Structures and Algorithms, Operating Systems, and Computer Networks—recently completing dedicated DSA training in C++ at MIE Gurukul and building an interactive step-by-step pathfinding visualizer for BFS, DFS, and Dijkstra's Algorithm.",
  ],
  pillars: [
    {
      label: "Current Degree",
      value: "BTech — CSE",
      meta: "Lovely Professional University · CGPA 7.10",
    },
    {
      label: "Core Stack",
      value: "Python · C++ · React",
      meta: "PyTorch, FastAPI, Flask, SQL & MongoDB",
    },
    {
      label: "Focus Areas",
      value: "AI/ML & Systems",
      meta: "Explainable Vision, Auth Workflows & DSA",
    },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI / ML",
    description: "Model architecture, tabular & vision pipelines, and interpretability.",
    items: [
      "Ensemble Learning",
      "Feature Engineering",
      "Generative AI",
      "PyTorch",
      "ResNet-50",
      "XGBoost",
      "Scikit-learn",
      "SHAP",
    ],
    tier: "primary",
  },
  {
    id: "languages",
    category: "Languages",
    description: "Systems programming, scripting, and relational querying.",
    items: ["C++", "Python", "C", "Java", "SQL", "JavaScript"],
    tier: "primary",
  },
  {
    id: "libraries-web",
    category: "Libraries, Frameworks & Web",
    description: "Data analysis, API servers, and modern web interfaces.",
    items: [
      "Pandas",
      "NumPy",
      "Plotly",
      "Seaborn",
      "FastAPI",
      "Flask",
      "React",
      "HTML",
      "CSS",
    ],
    tier: "primary",
  },
  {
    id: "cs-fundamentals",
    category: "CS Fundamentals",
    description: "Core problem-solving and systems principles.",
    items: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
    ],
    tier: "secondary",
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    description: "Development, version control, containerization, and data stores.",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "VS Code",
      "Jupyter Notebook",
      "Docker",
      "MongoDB",
      "SQLite",
    ],
    tier: "secondary",
  },
  {
    id: "soft-skills",
    category: "Soft Skills",
    description: "Collaboration and engineering mindset.",
    items: ["Problem-Solving", "Teamwork", "Adaptability"],
    tier: "secondary",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "oct-ai",
    index: "01",
    title: "OCT AI Diagnosis Platform",
    subtitle: "Explainable Retinal Scan Classification & Full-Stack Medical Imaging",
    date: "Sep' 25",
    featuredLabel: "Featured AI / Full-Stack System",
    summary:
      "AI-powered medical imaging platform leveraging ResNet-50 and Grad-CAM explainability to classify retinal OCT scans into four diagnostic categories with sub-200ms CPU inference latency.",
    highlights: [
      "Trained and deployed ResNet-50 to classify retinal OCT scans into four categories: CNV, DME, Drusen, and Normal.",
      "Integrated Grad-CAM explainability to highlight diagnostically relevant regions and served real-time predictions via FastAPI at sub-200ms CPU inference latency.",
      "Built the full-stack application with React and MongoDB, adding JWT authentication, Docker deployment, and automated PDF report generation for prediction history and analytics.",
    ],
    stack: ["Python", "PyTorch", "ResNet-50", "FastAPI", "React", "MongoDB", "Docker", "JWT"],
    githubUrl: "https://github.com/amnxingg/OCT-ai-diagnosis-main/tree/main",
  },
  {
    id: "secure-2fa",
    index: "02",
    title: "Secure Authenticator",
    subtitle: "Two-Factor TOTP Verification & Credential Management",
    date: "Apr' 26",
    featuredLabel: "Security & Backend Engineering",
    summary:
      "Web-based two-factor authentication system combining SHA-256 password hashing, SQLite credential storage, and PyOTP time-based one-time password verification.",
    highlights: [
      "Implemented user registration, secure login, SHA-256 password hashing, and credential validation to protect user accounts.",
      "Integrated TOTP-based OTP verification using PyOTP with automated QR code generation for authenticator app enrollment and time-based login verification.",
      "Built a Flask backend backed by SQLite to manage user credentials and multi-step authentication workflows.",
    ],
    stack: ["Python", "Flask", "SQLite", "PyOTP", "Werkzeug", "SHA-256"],
    githubUrl: "https://github.com/amnxingg/Secure-authenticator-using-2fa",
  },
  {
    id: "pathfinder",
    index: "03",
    title: "Pathfinding Visualization",
    subtitle: "Interactive Graph Traversal & Shortest-Path Explorer",
    date: "Aug' 26",
    featuredLabel: "C++ & Algorithms",
    summary:
      "Interactive grid-based C++ pathfinding visualizer demonstrating BFS, DFS, and Dijkstra's Algorithm with live step-by-step traversal, obstacle navigation, and path comparison.",
    highlights: [
      "Engineered a grid-based environment in C++ to demonstrate graph traversal and shortest-path algorithms through step-by-step visual execution.",
      "Implemented BFS, DFS, and Dijkstra's Algorithm to compare node traversal strategies, obstacle-filled grid navigation, and optimal path computation.",
      "Rendered visited nodes, explored routes, obstacles, and final shortest paths dynamically for visual comparison of algorithm behavior and time complexity.",
    ],
    stack: ["C++", "BFS", "DFS", "Dijkstra's Algorithm", "Graph Traversal"],
    githubUrl: "https://github.com/amnxingg/Pathfinding-Visualiser",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "mie-training",
    type: "Training",
    period: "Jun' 26 – Jul' 26",
    title: "Summer Training — DSA in C++",
    organization: "MIE Gurukul",
    details: [
      "Applied C++ fundamentals to solve structured programming and problem-solving exercises.",
      "Implemented core data structures and algorithms, including searching and sorting techniques.",
      "Analyzed algorithm efficiency using time and space complexity to compare solutions and optimize code.",
    ],
  },
  {
    id: "lpu-btech",
    type: "Education",
    period: "Aug' 24 – Present",
    title: "BTech — Computer Science and Engineering",
    organization: "Lovely Professional University",
    location: "Phagwara, Punjab",
    grade: "CGPA: 7.10",
    details: [],
  },
  {
    id: "st-lawrence",
    type: "Education",
    period: "March' 23 – May' 24",
    title: "Intermediate (Class XII)",
    organization: "St. Lawrence Sr. Sec. School",
    location: "Haldwani, Uttarakhand",
    grade: "Percentage: 70%",
    details: [],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "dsa-mie",
    title: "DSA in C++",
    issuer: "MIE Gurukul",
    date: "Jul' 26",
    category: "Algorithms & C++",
  },
  {
    id: "dbms-infosys",
    title: "Database Management System",
    issuer: "Infosys",
    date: "Apr' 26",
    category: "Databases & SQL",
  },
  {
    id: "cpp-infosys",
    title: "Programming with C++",
    issuer: "Infosys",
    date: "May' 25",
    category: "Systems Language",
  },
];
