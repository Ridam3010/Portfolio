import { Project, TimelineEvent, Skill, ProfileLink } from "./types";

export const projects: Project[] = [
  {
    id: "devgraph",
    title: "DevGraph",
    tagline: "Developer Intelligence Platform",
    description: "A microservices-based developer platform that analyzes coding activity, executes code securely, and builds a dynamic skill graph. Users can solve problems, track results, and receive personalized recommendations.",
    tech: ["Java", "Spring Boot", "React", "Microservices", "Docker"],
    year: "2026",
    role: "Backend Engineer",
    link: "https://github.com/Ridam3010/DevGraph",
    image: "/project-devgraph.png",
    details: [
      "Designed a robust, scalable microservices architecture using Spring Boot.",
      "Implemented secure code execution and dynamic skill graph generation.",
      "Provided personalized recommendations based on coding activity."
    ]
  },
  {
    id: "swift-route",
    title: "SwiftRoute (PARCEL)",
    tagline: "P2P Shipping Platform",
    description: "A multi-sided shipping platform connecting users, courier partners, and admins. Users can compare courier rates, book shipments, track packages, and manage wallet payments — all in one place.",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    year: "2026",
    role: "Full-Stack Developer",
    link: "https://github.com/Ridam3010/P2P-Shipping-Platform",
    image: "/project-swiftroute.png",
    details: [
      "Built a multi-sided platform for seamless P2P shipping logistics.",
      "Integrated rate comparison and live package tracking functionality.",
      "Developed a secure digital wallet system for managing payments."
    ]
  },
  {
    id: "e-commerce",
    title: "E-commerce Platform",
    tagline: "Spring Boot practice project",
    description: "An E-commerce project built to practice Spring Boot concepts, enterprise architecture, and backend systems.",
    tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    year: "2025",
    role: "Backend Developer",
    link: "https://github.com/Ridam3010/E-commerce",
    image: "/project-ecommerce.png",
    details: [
      "Implemented core e-commerce functionalities including product catalogs and shopping carts.",
      "Applied modern Spring Boot architecture and enterprise design patterns.",
      "Secured API endpoints and optimized database relationships."
    ]
  },
  {
    id: "kochi-metro",
    title: "KochiRailMetroProject",
    tagline: "Metro system problem-solving",
    description: "Built as a problem-solving project for the metro system in Kochi. Developed as a Smart India Hackathon (SIH) project.",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    year: "2025",
    role: "Full-Stack Developer",
    link: "https://github.com/Ridam3010/KochiRailMetroProject",
    image: "/project-kochi.png",
    details: [
      "Addressed real-world transportation challenges in the Kochi metro system.",
      "Collaborated under strict timelines for the Smart India Hackathon.",
      "Developed solutions for ticketing and passenger management."
    ]
  },
  {
    id: "local-crime-report",
    title: "Local Crime Report",
    tagline: "Neighborhood crime reporting",
    description: "Used to report and check crimes in the neighborhood. A location-wise crime reporting website built for the Smart India Hackathon.",
    tech: ["JavaScript", "HTML/CSS", "Node.js", "MongoDB"],
    year: "2024",
    role: "Developer",
    link: "https://github.com/Ridam3010/Local-Crime-Report",
    image: "/project-sih.png",
    details: [
      "Created a location-based system to track and report neighborhood crimes.",
      "Developed an intuitive interface for citizens to submit incident reports.",
      "Built during the 2024 Smart India Hackathon."
    ]
  },
  {
    id: "book-connect",
    title: "BookConnect",
    tagline: "Local Library Management App",
    description: "Connects all the local libraries in the neighborhood. People can borrow books, and it acts as a library management application frontend.",
    tech: ["HTML", "CSS"],
    year: "2024",
    role: "Frontend Developer",
    link: "https://github.com/Ridam3010/MiniProject-1",
    image: "/project-bookconnect.png",
    details: [
      "Built a complete frontend interface for managing library catalogs and user borrowing.",
      "Focused on responsive web design and CSS styling.",
      "Developed as an early web development mini project."
    ]
  }
];

export const educationTimeline: TimelineEvent[] = [
  {
    id: "high-school-10th",
    year: "2020",
    dateStr: "2019 - 2020",
    title: "10th Standard (ICSE)",
    institution: "Metropolitan School",
    description: "Completed my 10th standard board exams with a strong foundation in core subjects.",
    grade: "91.6%",
    details: ["ICSE Board", "Achieved 91.6% overall percentage"]
  },
  {
    id: "high-school-12th",
    year: "2022",
    dateStr: "2021 - 2022",
    title: "12th Standard (ICSE)",
    institution: "Metropolitan School",
    description: "Completed my higher secondary education, focusing on science and mathematics to prepare for an engineering career.",
    grade: "81.5%",
    details: ["ICSE Board", "Achieved 81.5% overall percentage"]
  },
  {
    id: "btech-start",
    year: "2023",
    dateStr: "2023",
    title: "Started B.Tech in Information Technology",
    institution: "University",
    description: "Began my undergraduate studies in Information Technology. Focusing on programming, Data Structures, Algorithms, and software engineering.",
    grade: "First Year",
    details: ["Currently pursuing B.Tech in Information Technology", "Exploring backend development and competitive programming"]
  },
  {
    id: "spring-boot",
    year: "2024",
    dateStr: "2024",
    title: "Built first Spring Boot project",
    institution: "University",
    description: "Transitioned from competitive programming to backend development. Discovered the power of Spring Boot and enterprise Java architectures.",
    grade: "Second Year",
    details: ["Built RESTful APIs and connected them to relational databases", "Learned about dependency injection and ORM frameworks"]
  },
  {
    id: "hackathons",
    year: "2025",
    dateStr: "2025",
    title: "Hackathons, E-Cell, Backend Development",
    institution: "University",
    description: "Started building real-world applications. Participated in hackathons like SIH and contributed to the university's Entrepreneurship Cell.",
    grade: "Third Year",
    details: ["Built the Kochi Metro Project", "Integrated ML models with FastAPI"]
  },
  {
    id: "final-year-internships",
    year: "2026",
    dateStr: "2026",
    title: "Preparing for internships and full-time roles",
    institution: "University",
    description: "Currently focusing on distributed systems and microservices. Preparing for backend engineering roles and solidifying architectural patterns.",
    grade: "Final Year",
    details: ["Architecting microservices with Spring Boot", "Learning Docker, Kubernetes, and cloud deployments"]
  }
];

export const skills: Skill[] = [
  { name: "Java", level: 95, category: "Backend" },
  { name: "Spring Boot", level: 90, category: "Backend" },
  { name: "Data Structures & Algorithms", level: 90, category: "Core" },
  { name: "Microservices", level: 80, category: "Backend" },
  { name: "React", level: 85, category: "Frontend" },
  { name: "Node.js / Express", level: 80, category: "Backend" },
  { name: "Python / FastAPI", level: 75, category: "Backend" },
  { name: "MySQL / PostgreSQL", level: 85, category: "Data & Cloud" },
  { name: "Docker", level: 70, category: "Data & Cloud" },
  { name: "Git / GitHub", level: 90, category: "Tools" }
];

export const profiles: ProfileLink[] = [
  {
    platform: "GitHub",
    username: "@ridam3010",
    url: "https://github.com/ridam3010",
    description: "150+ Repositories | 1,200+ Contributions | Top Tech: Java, Spring Boot, React."
  },
  {
    platform: "LinkedIn",
    username: "Ridam Baranwal",
    url: "https://linkedin.com/in/ridam-baranwal",
    description: "Backend Engineer | B.Tech Student | Open to opportunities."
  },
  {
    platform: "LeetCode",
    username: "@ridambaranwal",
    url: "https://leetcode.com/u/ridambaranwal/",
    description: "300+ Problems Solved | Favorite Topics: Graphs, Dynamic Programming."
  },
  {
    platform: "Codeforces",
    username: "@ridam",
    url: "https://codeforces.com/",
    description: "Pupil | Competitive Programming."
  },
  {
    platform: "Email",
    username: "ridambaranwal30@gmail.com",
    url: "mailto:ridambaranwal30@gmail.com",
    description: "Let's build something. Reach out for collaborations or opportunities."
  },
  {
    platform: "Resume",
    username: "Download PDF",
    url: "/ridamResume.pdf",
    description: "View my full experience, education, and technical skills."
  }
];
