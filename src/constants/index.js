import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  cityu,
  Hall9 as hall9,
  kidzpass,
  scanInfinity,
  carrent,
  jobit,
  tripguide,
  threejs,
    Python,
    cpp,
    java,
    sql,
    llm,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Web Developer",
    icon: web,
  },
  {
    title: "AI Engineer / LLM Application Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Automation & Data Processing Specialist",
    icon: creator,
  },
];

const technologies = [
  {
    name: "LLM",
    icon: llm,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
  {
    name: "Python",
    icon: Python,
  },
  {
    name: "C++",
    icon: cpp,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "SQL",
    icon: sql,
  },
];
const experiences = [
  {
    title: "AR Development Intern",
    company_name: "Scan Infinity",
    icon: scanInfinity,
    iconBg: "#383E56",
    date: "Jul 2025 - Aug 2025",
    points: [
      "Developed a full-stack RAG-powered AI chatbot for Hong Kong schools, integrating a vector embedding pipeline and an optimized MySQL database to enable efficient semantic search and retrieval of educational content.",
      "Engineered the hardware-software interface for a robotic hand using Arduino (C++) and Raspberry Pi (Python), creating embedded control systems for servo motor actuation and end-to-end system integration.",
      "Designed and implemented RESTful APIs to facilitate seamless communication between the frontend interface and backend AI services.",
      "Collaborated with cross-functional teams including designers, product managers, and educators to deliver a scalable, production-ready solution within a tight 2-month timeline.",
    ],
  },
  {
    title: "Full Stack Web Developer",
    company_name: "Sir Gordon and Lady Ivy Wu Hall",
    icon: hall9,
    iconBg: "#E6DEDD",
    date: "Sep 2025 - Jan 2026",
    points: [
      "Developed and maintained the Hall 9 student residence website using HTML, CSS, and JavaScript frameworks to showcase facilities, events, and room tour videos.",
      "Implemented interactive features including event calendars, image galleries, and multimedia content to enhance user engagement and navigation.",
      "Optimized website performance through efficient code practices, image compression, and lazy loading techniques for a seamless user experience.",
      "Ensured cross-browser compatibility and responsive design across all devices, improving accessibility for all users.",
    ],
  },
  {
    title: "Research Assistant (Penetrative AI)",
    company_name: "City University of Hong Kong",
    icon: cityu,
    iconBg: "#383E56",
    date: "Sep 2025 - Apr 2026",
    points: [
      "Researching and applying LLM-driven code synthesis with chain-of-thought prompting to auto-generate Python code for AIoT sensor processing tasks.",
      "Designing and conducting experiments to evaluate the effectiveness of various prompting strategies in generating accurate and efficient sensor processing code.",
      "Collaborating with faculty researchers and graduate students to explore cutting-edge applications of generative AI in embedded systems and IoT environments.",
      "Analyzing research data and documenting findings to contribute to academic publications in the field of penetrative AI.",
    ],
  },
  {
    title: "Platform Development Intern",
    company_name: "KidzPass Limited",
    icon: kidzpass,
    iconBg: "#E6DEDD",
    date: "Jul 2026 - Aug 2026",
    points: [
      "Assisting in building and enhancing KidzPass's online booking and discovery platform using modern web technologies including React, Node.js, and TypeScript.",
      "Supporting optimization of provider and activity data storage in databases, ensuring scalability, performance, and data security.",
      "Contributing to AI recommendation algorithms that personalize activity suggestions for parents and children based on preferences and behavioral data.",
      "Implementing secure coding standards and collaborating with the design team to improve usability, accessibility, and STEM-focused features on the platform.",
    ],
  },
];

const projects = [
  {
    name: "Personal Finance Dashboard",
    description:
      "Automated Excel dashboard that categorizes spending and visualizes financial trends from transaction data using Power Query and PivotTables, providing users with actionable insights into their financial habits.",
    tags: [
      {
        name: "excel",
        color: "blue-text-gradient",
      },
      {
        name: "powerquery",
        color: "green-text-gradient",
      },
      {
        name: "pivottables",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/BongoniRevan",
  },
  {
    name: "RAG-Powered AI Chatbot",
    description:
      "Full-stack AI chatbot for Hong Kong schools integrating a vector embedding pipeline with an optimized MySQL database to enable efficient semantic search and retrieval of educational content for students and educators.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "rag",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/BongoniRevan",
  },
  {
    name: "Hall 9 Residence Website",
    description:
      "Interactive student residence website developed using HTML, CSS, and JavaScript frameworks to showcase facilities, events, and room tour videos with engaging multimedia content and intuitive navigation.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/BongoniRevan",
  },
];

const testimonials = [];

export { services, technologies, experiences, testimonials, projects };
