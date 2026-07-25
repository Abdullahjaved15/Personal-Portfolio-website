import { Project, ExperienceItem, SkillCategory } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Abdullah Javed",
  role: "Full-Stack Web & Flutter Mobile Developer",
  university: "COMSATS University Islamabad (Sahiwal Campus)",
  degree: "Bachelor of Science in Computer Science",
  cgpa: "3.83 / 4.00",
  academicStanding: "Top Tier Honor List",
  timeline: "2023 – 2027",
  progress: "6 Semesters Completed",
  email: "abdullahch23504@gmail.com",
  phone: "+923276776015",
  whatsapp: "https://wa.me/923276776015",
  linkedin: "https://linkedin.com/in/abdullah-javed-646368315",
  github: "https://github.com/Abdullahjaved15",
  location: "Sahiwal / Islamabad, Pakistan",
  pitch: "CS undergrad building full-stack web & mobile apps",
  bioParagraph: "Computer Science undergraduate at COMSATS University Islamabad (Sahiwal Campus) maintaining a 3.83/4.00 CGPA with 6 completed semesters (2023–2027) and 3 professional industry internships. Specializing in high-performance full-stack web engineering (React, MERN stack), cross-platform mobile app development (Flutter, Dart, Firebase), and core computer science fundamentals.",
  coreStrengths: [
    "Full-Stack Web Dev",
    "Cross-Platform Mobile Dev",
    "AI/ML fundamentals",
    "Problem Solving",
    "Team Collaboration"
  ]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "global-e-mart",
    title: "Global E-Mart",
    subtitle: "Modern E-Commerce Web Platform with React.js",
    category: "Web Application",
    typeLabel: "Web Application (React.js)",
    featured: true,
    featuredRank: 1,
    description: "Built during the Nexus AI Digital internship. Full-featured e-commerce website with responsive design and reusable component architecture, optimized frontend performance and state management.",
    problemGoal: "Develop a high-conversion, blazingly fast e-commerce storefront with intuitive catalog browsing, product filtering, dynamic cart management, and seamless UI/UX across all device screens.",
    approach: "Engineered modular React.js functional components, implemented structured state management, and optimized asset bundling for sub-second page loads. Integrated responsive grid systems and refined UI states in collaboration with design teammates.",
    techStack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5/CSS3", "REST APIs", "Git"],
    highlights: [
      "Built modular & reusable component hierarchy for product catalog, cart, and checkout",
      "Optimized client-side state handling and DOM rendering performance",
      "Pixel-perfect responsive design tailored for mobile, tablet, and desktop viewports"
    ],
    metaInfo: {
      role: "Front-End Developer Intern",
      timeline: "Nexus AI Digital (Sep – Oct 2025)",
      affiliation: "Nexus AI Digital"
    },
    placeholderNote: "Screenshots, live deployment demo link, and repository walk-through will be updated by the developer."
  },
  {
    id: "javed-and-sons",
    title: "Javed & Sons — Fruit Mandi Merchant E-Commerce Platform",
    subtitle: "MERN Stack Wholesale Mandi Commerce & Real-Time Tracking",
    category: "Web Application",
    typeLabel: "Web Application (MERN Stack)",
    featured: true,
    featuredRank: 2,
    description: "Full-stack e-commerce platform for fruit mandi merchants to list produce, manage orders, and track transactions in real time. Includes RESTful APIs and a MongoDB schema handling merchant, product, and order data.",
    problemGoal: "Digitize traditional agricultural wholesale markets (fruit mandi) by enabling commission agents and merchants to list seasonal produce batches, manage fluctuating wholesale prices, and track buyer transactions transparently.",
    approach: "Designed a robust MERN architecture with MongoDB schemas for multi-merchant inventories, Express/Node.js RESTful API endpoints for order flows, and a dynamic React.js dashboard for merchant transaction analytics.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "RESTful APIs", "JavaScript"],
    highlights: [
      "Engineered full-stack CRUD pipelines for merchant inventory and bulk order processing",
      "Structured MongoDB schemas with indexing for fast produce search and transaction logging",
      "Created an intuitive merchant portal for real-time inventory tracking and order fulfillment"
    ],
    metaInfo: {
      role: "Full-Stack Developer",
      timeline: "2025 – 2026",
      affiliation: "Independent Engineering"
    },
    placeholderNote: "Screenshots, live deployment demo link, and repository walk-through will be updated by the developer."
  },
  {
    id: "q-health",
    title: "Q-Health: Smart Queue & Appointment System",
    subtitle: "Cross-Platform Hospital Queue & Role-Based Care App",
    category: "Mobile Application",
    typeLabel: "Mobile Application (Flutter, Firebase, Dart)",
    featured: true,
    featuredRank: 3,
    description: "Hospital management mobile app with role-based access (Admin, Doctor, Patient), real-time queue tracking, and Firebase Authentication.",
    problemGoal: "Eliminate long physical hospital waiting lines and patient congestion through a real-time digital appointment and tokenized queue dispatching system.",
    approach: "Constructed a cross-platform Flutter application backed by Firebase Authentication and Firestore real-time listeners. Engineered role-based navigation guards separating Admin management, Doctor consultation queues, and Patient token trackers.",
    techStack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "State Management"],
    highlights: [
      "Role-Based Access Control (RBAC) supporting Admin, Doctor, and Patient privilege levels",
      "Live queue position tracker synchronized in real time via Firestore streams",
      "Streamlined doctor appointment booking and patient check-in workflows"
    ],
    metaInfo: {
      role: "Mobile App Engineer",
      timeline: "2025 – 2026",
      affiliation: "Healthcare Tech"
    },
    placeholderNote: "Screenshots, live deployment demo link, and repository walk-through will be updated by the developer."
  },
  {
    id: "crypt-analysis-tool",
    title: "Crypt Analysis Tool",
    subtitle: "Interactive Cryptography Suite & Cipher Frequency Analyzer",
    category: "Tool",
    typeLabel: "Tool / Web Application (Python, JS, Cryptography)",
    featured: true,
    featuredRank: 4,
    description: "Web-based cryptography tool implementing multiple classical ciphers with an interactive interface for encryption, decryption, and analysis. Includes cryptanalysis features to break and analyze ciphertext across multiple cipher types.",
    problemGoal: "Provide security researchers and computer science students with an interactive, visual platform to experiment with classical encryption schemes, frequency analysis, and automated cryptanalytic cipher breaking.",
    approach: "Implemented algorithmic implementations of classical substitution, transposition, and polyalphabetic ciphers. Created automated frequency distribution analyzers and entropy metrics to assist in breaking unknown ciphertexts.",
    techStack: ["Python", "JavaScript", "Information Security", "Algorithms", "HTML5/CSS3"],
    highlights: [
      "Supports multi-cipher encryption and decryption algorithms with instant parameter tweaking",
      "Automated frequency analysis graphing to identify letter distribution patterns in ciphertexts",
      "Heuristic cryptanalysis engine to evaluate key candidates and crack classic ciphers"
    ],
    metaInfo: {
      role: "Security & Systems Developer",
      timeline: "2025",
      affiliation: "Academic & Security Project"
    },
    placeholderNote: "Screenshots, live deployment demo link, and repository walk-through will be updated by the developer."
  },
  {
    id: "warranty-expiry-tracker",
    title: "Warranty / Expiry Tracker App",
    subtitle: "Offline-First Asset Warranty & Expiration Manager",
    category: "Mobile Application",
    typeLabel: "Mobile Application (Flutter, Dart, Sqflite)",
    featured: false,
    description: "Flutter utility app with full CRUD operations, offline local storage via Sqflite, and an intuitive tracking interface.",
    problemGoal: "Provide users with a reliable, offline-first mobile utility to log product warranties, receipt metadata, and expiry alerts without requiring internet connectivity or subscription fees.",
    approach: "Architected a responsive Flutter UI with clean separation of concerns and integrated local SQLite persistence using the Sqflite package for instant read/write transactions.",
    techStack: ["Flutter", "Dart", "Sqflite (SQLite)", "Local Database", "CRUD Architecture"],
    highlights: [
      "Robust offline SQLite persistence layer guaranteeing data privacy and 100% offline availability",
      "Comprehensive CRUD operations for tracking warranty expiration dates and item categories",
      "Intuitive dashboard sorting items by imminent expiration urgency"
    ],
    metaInfo: {
      role: "Flutter Mobile Developer",
      timeline: "2025 – 2026",
      affiliation: "Mobile Utilities"
    },
    placeholderNote: "Screenshots, live deployment demo link, and repository walk-through will be updated by the developer."
  }
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "nexus-ai-digital",
    role: "Front-End Web Developer Intern",
    company: "Nexus AI Digital",
    location: "Remote",
    period: "Sep 2025 – Oct 2025",
    order: 1,
    bullets: [
      "Developed a fully functional e-commerce website (Global E-Mart) using React.js with responsive design and reusable component architecture.",
      "Implemented efficient state management and optimized frontend performance to meet modern web standards.",
      "Collaborated with the design team to refine UI/UX and deliver pixel-accurate, cross-browser compatible pages."
    ],
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive UI", "Component Architecture"]
  },
  {
    id: "excelerate",
    role: "Mobile Application Developer Intern",
    company: "Excelerate",
    location: "Remote",
    period: "Jan 2026 – Feb 2026",
    order: 2,
    bullets: [
      "Completed virtual internship focused on cross-platform mobile application development using Flutter and Dart.",
      "Built and deployed responsive mobile applications with Firebase integration for authentication and real-time data."
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Cross-Platform", "Mobile Architecture"]
  },
  {
    id: "developershub",
    role: "Mobile Application Developer Intern",
    company: "DevelopersHub",
    location: "Remote",
    period: "Feb 2026 – Mar 2026",
    order: 3,
    bullets: [
      "Completed 6-week virtual internship developing scalable cross-platform mobile applications using Flutter and Dart.",
      "Implemented state management solutions and responsive UI design following best practices for mobile app architecture."
    ],
    technologies: ["Flutter", "Dart", "State Management", "Mobile UI/UX", "Scalable Architecture"]
  }
];

export const SKILL_CATEGORIES_DATA: SkillCategory[] = [
  {
    category: "Languages",
    iconName: "Code",
    skills: ["C++", "Java", "JavaScript", "Python", "Dart", "HTML/CSS"]
  },
  {
    category: "Web Development",
    iconName: "Globe",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB (MERN Stack)",
      "HTML5",
      "CSS3",
      "Flask",
      "Responsive Design",
      "REST APIs"
    ]
  },
  {
    category: "Mobile Development",
    iconName: "Smartphone",
    skills: [
      "Flutter",
      "Dart",
      "Firebase",
      "Firestore",
      "Sqflite",
      "Cross-Platform Development"
    ]
  },
  {
    category: "AI/ML & CS Concepts",
    iconName: "BrainCircuit",
    skills: [
      "Python",
      "OOP",
      "Data Structures",
      "Algorithms",
      "Computer Networks",
      "Information Security"
    ]
  },
  {
    category: "Tools & Platforms",
    iconName: "Wrench",
    skills: ["Git", "GitHub", "Firebase", "VS Code", "Android Studio"]
  }
];
