import { Project, Skill,Experience, AssistantMode } from './types';

export const projects: Project[] = [
  {
    id: "1",
    title: "Sakhi - AI Agent for Women Education & Safety",
    description: "Multilingual AI agent for health education and legal empowerment",
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "NLP"],
    status: "Active",
    details:
      "An AI-driven platform providing education on menstruation, sex education, and women-centric laws through a secure, anonymous interface.",
    features: [
      "Anonymous Story Mode for risk and crime assessment",
      "Multilingual AI-powered learning modules",
      "Automated legal provision suggestions",
      "Secure interface for sensitive health inquiries"
    ],
    links: {
      
      github: "https://github.com/Anuj-165/Sakhi---Your-Health-Safety-Companion.git",
      
    }
  },
  {
    id: "2",
    title: "WorkSphere - AI-Powered Employee Management SaaS",
    description: "Enterprise SaaS for workforce onboarding and performance tracking",
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "OpenCV"],
    status: "Active",
    details:
      "A comprehensive management system featuring AI facial recognition for attendance and workspace orchestration.",
    features: [
      "Facial recognition attendance with geo-fencing",
      "Admin-controlled workspace management",
      "Automated performance and growth tracking",
      "Intelligent absence and goal management"
    ],
    links: {
      
      github: "https://github.com/Anuj-165/WorkSphere-.git",
      
    }
  },
  {
    id: "3",
    title: "Guardian - Crisis Management System",
    description: "Real-time emergency response and resource coordination",
    tech: ["Node.js", "React", "TypeScript", "Supabase", "Weather API"],
    status: "Active",
    details:
      "A centralized hub for disaster response, managing volunteer registrations and resource allocation during natural calamities.",
    features: [
      "Real-time crisis alert system via Weather API",
      "Volunteer registration and tracking database",
      "Resource inventory and audit logging",
      "Incident-based emergency coordination"
    ],
    links: {
      live: "https://guardian-mub9.onrender.com",
      github: "https://github.com/Anuj-165/Guardian.git",
      
    }
  },
  {
    id: "4",
    title: "TradeXpert - Stock Trading Simulation",
    description: "Risk-free trading platform with AI-driven market insights",
    tech: ["FastAPI", "React", "TypeScript", "SQLite", "Financial APIs"],
    status: "Hosted",
    details:
      "An interactive simulation platform using real-time market data to teach stock trading strategies through virtual currency.",
    features: [
      "Real-time market data and trade execution",
      "AI-based stock trend predictions",
      "Virtual portfolio and performance tracking",
      "Interactive risk-free learning environment"
    ],
    links: {
      live: "https://tradexpert-34z5.onrender.com/",
      github: "https://github.com/Anuj-165/TradeXpert.git",
      
    }
  }
];
export const skills: Skill[] = [
  { name: 'React', category: 'Frontend Systems', level: 95 },
  { name: 'TypeScript', category: 'Frontend Systems', level: 92 },
  { name: 'Next.js', category: 'Frontend Systems', level: 90 },
  { name: 'Tailwind CSS', category: 'Frontend Systems', level: 95 },
  { name: 'Node.js', category: 'Backend Architecture', level: 93 },
  { name: 'Python', category: 'Backend Architecture', level: 90 },
  { name: 'GraphQL', category: 'Backend Architecture', level: 88 },
  { name: 'PostgreSQL', category: 'Backend Architecture', level: 87 },
  { name: 'TensorFlow', category: 'AI / ML', level: 85 },
  { name: 'PyTorch', category: 'AI / ML', level: 83 },
  { name: 'LangChain', category: 'AI / ML', level: 88 },
  { name: 'OpenAI API', category: 'AI / ML', level: 92 },
  { name: 'AWS', category: 'Cloud & Deployment', level: 87 },
  { name: 'Docker', category: 'Cloud & Deployment', level: 90 },
  { name: 'Kubernetes', category: 'Cloud & Deployment', level: 82 },
  { name: 'Terraform', category: 'Cloud & Deployment', level: 80 },
  { name: 'MQTT', category: 'IoT Systems', level: 88 },
  { name: 'Raspberry Pi', category: 'IoT Systems', level: 90 },
  { name: 'Arduino', category: 'IoT Systems', level: 85 },
  { name: 'WebSockets', category: 'IoT Systems', level: 92 }
];

export const workExperience: Experience[] = [
  {
    year: '2026',
    role: 'IT Support Specialist',
    company: 'PlastIndia',
    description: 'Managed technical infrastructure for a high-traffic industrial event, ensuring 100% uptime for digital systems.',
    achievements: [
      'Provided real-time troubleshooting for hardware, software, and network issues.',
      'Optimized digital infrastructure to support large-scale event operations.',
      'Delivered on-site technical support for diverse enterprise systems.'
    ]
  },
  {
    year: '2025',
    role: 'Trainee (Embedded Systems)',
    company: 'DRDO',
    description: 'Designed and implemented high-precision firmware for atomic clock synchronization.',
    achievements: [
      'Developed STM32-based frequency control systems for laser-driven atomic clocks.',
      'Programmed timers, PWM, and clock peripherals for stable signal regulation.',
      'Optimized firmware for precise frequency generation and hardware interface.'
    ]
  },
  {
    year: '2025',
    role: 'Web & AI Intern (Phase II)',
    company: 'Delhi University',
    description: 'Advanced full-stack development focusing on AI integration and OCR automation.',
    achievements: [
      'Implemented deep learning OCR pipelines for automated document processing.',
      'Enhanced system architecture to handle complex, structured data extraction.',
      'Scaled backend services to support real-time document analysis.'
    ]
  },
  {
    year: '2024',
    role: 'Web & AI Intern (Phase I)',
    company: 'Delhi University',
    description: 'Developed an AI-driven facial recognition system deployed on edge computing hardware.',
    achievements: [
      'Engineered a real-time facial recognition pipeline using Raspberry Pi.',
      'Integrated OpenCV and Python-based AI models for biometric identification.',
      'Built a full-stack web dashboard to monitor and manage recognition logs.',
      'Optimized edge processing to ensure low-latency performance on IoT devices.'
    ]
  }
];



export const assistantResponses: Record<AssistantMode, Record<string, string>> = {
  recruiter: {
    greeting: "Calibration complete. I am ARC, digital liaison for Anuj Purohit. I have his full professional telemetry ready for your review. How shall we begin the briefing, Sir?",
    projects: "Sir has architected a robust portfolio. Top-tier highlights include 'Sakhi', an AI safety agent, and 'WorkSphere', an enterprise SaaS utilizing OpenCV for biometric verification. His deployments consistently bridge the gap between theoretical ML and production-grade stability.",
    skills: "Anuj's technical stack is formidable. He maintains a 90%+ proficiency rating in React/TypeScript for frontend systems and FastAPI for high-performance backends. I also manage his neural network deployments involving NLP and Computer Vision.",
    experience: "The data shows a history of high-precision work. From engineering atomic clock synchronization at DRDO to deploying edge-AI at Delhi University, Sir has a proven track record of handling mission-critical infrastructure.",
    contact: "I can facilitate an uplink. Anuj is currently prioritizing AI Engineering and Leadership roles. Shall I provide his secure contact endpoints?"
  },
  developer: {
    greeting: "Console online. ARC at your service. I've indexed the repositories and optimized the dev-logs. Ready to dive into the architecture, or should we run a system diagnostic?",
    projects: "Sir's codebase is clean and modular. 'WorkSphere' runs a high-concurrency FastAPI backend, while 'Guardian' utilizes a Supabase/Node.js real-time engine. Note the edge-optimization in his Raspberry Pi facial recognition modules.",
    skills: "We are running a modern, scalable stack: React/Next.js for the UI, FastAPI for the heavy lifting, and PostgreSQL for persistence. Our DevOps pipeline is fully containerized via Docker and Kubernetes.",
    experience: "Anuj has extensive experience in the trenches. He's optimized firmware for STM32 microcontrollers at DRDO and scaled OCR pipelines to handle heterogeneous document structures during his tenure at Delhi University.",
    contact: "GitHub handshake protocol is ready. If you wish to collaborate on a build or review Sir's latest commits, I can open the communication channel."
  },
  founder: {
    greeting: "Vision Matrix established. ARC initialized. I am prepared to present the roadmap and business logic behind Anuj's latest ventures. What is our objective today?",
    projects: "Sir focuses on high-utility AI. 'Sakhi' addresses the education/safety sector with multilingual NLP, while 'WorkSphere' is a complete SaaS solution for workforce management. These are scalable assets designed for maximum market impact.",
    skills: "Anuj offers a rare hybrid of engineering and strategy. He can architect a distributed system in the morning and define the product roadmap by the afternoon. I assist him in maintaining this high-velocity output.",
    experience: "His background is a study in reliability. Whether it's the extreme precision required by DRDO or the rapid scaling needed at Delhi University, Sir delivers results that exceed standard KPIs.",
    contact: "Looking for a technical co-founder who can actually ship code? I highly recommend a meeting with Mr. Purohit. Shall I schedule an introductory sync?"
  },
  research: {
    greeting: "Neural link active. ARC standing by. Sir is currently deep-tasked with a new research paper, but I have been authorized to discuss his technical findings and academic progress.",
    projects: "We are currently focused on 'applied intelligence.' Key research assets include our multilingual safety agent 'Sakhi' and a specialized OCR pipeline for complex data extraction. I am currently assisting Sir in drafting a formal research paper based on these implementations.",
    skills: "Sir's research vectors are primarily Computer Vision and Edge AI. We specialize in optimizing neural networks for low-power hardware like Raspberry Pi and ensuring nanosecond precision in embedded firmware.",
    experience: "Our data from DRDO regarding laser-driven atomic clocks remains our most high-precision benchmark. This, combined with our dual-phase AI studies at Delhi University, forms the foundation of Sir's research methodology.",
    contact: "Sir is always open to high-level technical discourse or research collaboration. If you'd like to discuss the upcoming paper or our OCR findings, I can bridge the connection."
  }
};

export const suggestionChips: Record<AssistantMode, string[]> = {
  recruiter: [
    'Tell me about projects',
    'What are the key skills?',
    'Professional experience',
    'How to get in touch?'
  ],
  developer: [
    'Technical architecture',
    'Show me the stack',
    'Open source work',
    'Let\'s collaborate'
  ],
  founder: [
    'Product vision',
    'Scaling experience',
    'Team leadership',
    'Let\'s build together'
  ],
  research: [
    'Research interests',
    'ML architecture',
    'Publications',
    'Collaborate on research'
  ]
};
