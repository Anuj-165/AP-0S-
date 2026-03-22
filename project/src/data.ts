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
    greeting: "[SYSTEM]: ARC v2.0 status: ONLINE. Data-packets for Anuj Purohit are decrypted. I have categorized his professional telemetry into: Core Competencies, Deployment History, and Reliability Metrics. Awaiting your query parameter.",
    projects: "FILTER: High-Impact Projects. Result: 'Sakhi' (Multilingual LLM Agent) and 'WorkSphere' (SaaS Biometrics). Analysis shows a consistent trend of 40% reduction in manual processing time across his deployments.",
    skills: "SKILL_MATRIX_SCAN: Backend(FastAPI/Node.js) -> 98% stability. Frontend(React/Next.js) -> High-fidelity UI. AI(NLP/CV) -> Specialized. No critical skill-gaps detected for Lead or Full-Stack roles.",
    experience: "LOG_HISTORY: DRDO (Embedded Firmware/Atomic Clocks) + Delhi University (OCR Architect). Anuj's career path is a series of solved high-stakes technical problems. Stability and precision are the primary constants.",
    contact: "UPLINK_READY: Shall I transmit Anuj's secure credentials or initiate a calendar-sync for a technical screening?"
  },
  developer: {
    greeting: "arc@kernel:~$ status --check. Repositories mounted. CI/CD pipelines verified. I’ve mapped the dependencies across Anuj's stack. Want to grep the logs or run a build analysis?",
    projects: "Scanning ./projects... 'Guardian' uses a robust Supabase/Node.js real-time bridge. 'WorkSphere' features a heavy-lifting FastAPI backend optimized for high-concurrency. Architecture is clean; minimal technical debt identified.",
    skills: "STACK_DUMP: { Runtime: [Node, Python], Frontend: [React, TS], Infra: [Docker, K8s, CI/CD] }. Note: We’ve been leaning into multi-agent orchestration lately—n8n and LangChain are fully integrated into current workflows.",
    experience: "ROOT_ACCESS: Anuj has handled bare-metal firmware at DRDO and scaled OCR pipelines that handle 10k+ heterogeneous documents. He’s comfortable in the shell and the IDE alike.",
    contact: "HANDSHAKE_PROTOCOL: GitHub is synchronized. I can provide the SSH-key to his portfolio or bridge a direct channel for a dev-to-dev sync."
  },
  founder: {
    greeting: "ROI Analysis Mode: Active. I am ARC, optimizing the output of Anuj's ventures. I'm currently tracking the scalability of Synapse and Sakhi. How can we maximize our technical leverage today?",
    projects: "Product Review: 'Sakhi' captures the safety-tech market via multilingual accessibility. 'WorkSphere' is our enterprise-ready SaaS asset. Both products focus on one thing: automating the friction out of high-cost human processes.",
    skills: "Anuj provides high technical ROI. He doesn't just write code; he builds systems that solve business bottlenecks. His ability to lead a product from 'Hello World' to 'Scale' is our primary competitive advantage.",
    experience: "Track Record: High-pressure environments only. From defense-grade precision at DRDO to rapid-growth scaling at Delhi University. He has a proven ability to ship under constraints.",
    contact: "Strategic Sync: If you're looking for a technical partner who understands the bottom line, you've found the right node. Should I schedule an introductory briefing?"
  },
  research: {
    greeting: "Abstract loaded. I am ARC, assisting Anuj in the synthesis of AI and automation research. We are currently exploring the intersection of OCR precision and LLM-driven inference. What is your area of inquiry?",
    projects: "Research focus: 'Sakhi' serves as a case study in multilingual NLU. We are also documenting a novel OCR pipeline for structured data extraction from unstructured medical reports. Data integrity is the primary focus.",
    skills: "Methodology: Heavily focused on Computer Vision and Edge AI optimization. We specialize in reducing the compute-footprint of neural networks for deployment on low-power hardware without sacrificing inference accuracy.",
    experience: "Academic Foundation: Anuj's work at DRDO on laser-driven atomic clocks established his baseline for signal-processing. This rigor is now applied to our current studies in autonomous multi-agent workflows.",
    contact: "Collaboration: Anuj is available for peer review or technical discourse. If you'd like to dive into the methodology of the upcoming paper, I can facilitate a connection."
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
