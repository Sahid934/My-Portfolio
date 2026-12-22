// Saara content yahin se aata hai. Resume update karna ho to sirf is file ko badlo.

export const profile = {
  name: "Sahid Alam",
  firstName: "Sahid",
  location: "India",
  email: "as9308974@gmail.com",
  phone: "+91 91627 87967",
  github: "https://github.com/Sahid934",
  linkedin: "https://www.linkedin.com/in/sahid-alam-81b23b287/",
  resume: "/Sahid-Alam-Resume.pdf",
  photo: "/sahid.jpg",
  roles: ["MERN Stack Developer", "React.js Developer", "Frontend Engineer", "Problem Solver"],
  status: "Open to MERN / Frontend roles",
  intro:
    "MERN stack developer with a frontend-first mindset. I build modern, responsive and user-centric web apps with React.js, and back them with Node, Express and MongoDB.",
  about: [
    "I'm a B.Tech CSE graduate (I.K.G. PTU, class of 2026) with a strong grip on HTML, CSS, JavaScript (ES6+) and React.js.",
    "I like the details: layouts that hold up on every screen, state that stays predictable, and API calls that fail gracefully. I'm a quick learner and I enjoy debugging until things feel right.",
    "Right now I'm training in the MERN stack at QSpiders and looking for a MERN / Frontend Developer role where I can grow, ship real features and write code a team can maintain.",
  ],
};

export const stats = [
  { label: "CGPA", value: 8.41, decimals: 2, suffix: "/10" },
  { label: "Projects built", value: 2, decimals: 0, suffix: "+" },
  { label: "Trainings done", value: 2, decimals: 0, suffix: "" },
  { label: "Batch of", value: 2026, decimals: 0, suffix: "" },
];

export const mern = [
  { letter: "M", name: "MongoDB", note: "NoSQL database for flexible, document-based data" },
  { letter: "E", name: "Express.js", note: "Minimal backend framework for REST APIs" },
  { letter: "R", name: "React.js", note: "Component-based UIs with predictable state" },
  { letter: "N", name: "Node.js", note: "JavaScript runtime that powers the server" },
];

export const skills = [
  {
    title: "Frontend",
    note: "Where I'm strongest",
    items: ["HTML5", "CSS", "JavaScript (ES6+)", "React.js", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Backend",
    note: "Growing with MERN",
    items: ["Node.js", "Express.js", "MongoDB", "SQL"],
  },
  {
    title: "Core Concepts",
    note: "The fundamentals",
    items: ["DOM Manipulation", "Event Handling", "Promises", "Async / Await"],
  },
  {
    title: "APIs",
    note: "Talking to servers",
    items: ["REST APIs", "Fetch API", "JSON"],
  },
  {
    title: "Tools & Platforms",
    note: "Daily drivers",
    items: ["Git", "GitHub", "VS Code", "Netlify"],
  },
];

export const marquee = [
  "MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "HTML5", "CSS", "REST APIs", "Git", "Netlify",
];

export const projects = [
  {
    title: "PrepAI",
    type: "AI Interview Prep Platform",
    period: "React · MongoDB · Groq API",
    description:
      "An AI-powered platform that helps candidates practise for interviews with generated questions and answers.",
    points: [
      "Responsive React.js frontend with dynamic Q&A rendering and an interactive UI",
      "Markdown-rendered, syntax-highlighted components for AI-generated content",
      "JWT authentication with protected routes and session management",
      "Debugged UI, state management and API integration issues for a smooth experience",
    ],
    tech: ["React.js", "CSS", "MongoDB", "Groq API", "JWT"],
    github: "",
    live: "",
  },
  {
    title: "Libra Sphere",
    type: "Library Management System · Team Project",
    period: "HTML · CSS · JS · PHP · MySQL",
    description:
      "A full-stack library management system with role-based Admin and Student portals. I owned the frontend.",
    points: [
      "Built the frontend UI and the form-validation layer",
      "Interfaces for book borrowing, returns and overdue tracking",
      "Client-side validation for accurate and reliable data entry",
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/Khush54/LMS",
    live: "",
  },
];

// Certificate ka scan/photo lagana ho to file ko public/certificates/ me daalo
// aur neeche image: "/certificates/naam.jpg" likh do. Card me preview khul jayega.
export const certificates = [
  {
    title: "MERN Stack Training",
    issuer: "QSpiders, Noida",
    period: "Feb 2026 – Present",
    status: "In progress",
    points: [
      "MongoDB, Express.js, React and Node.js, end to end",
      "REST API consumption and state management",
      "Responsive, component-based frontend build-outs",
    ],
    image: "",
  },
  {
    title: "Front-End Development",
    issuer: "Excellence Technology, Mohali",
    period: "Jun 2024 – Sep 2024",
    status: "Completed",
    points: [
      "HTML, CSS, JavaScript and responsive web design",
      "Built modern, mobile-friendly user interfaces",
      "Frontend optimisation best practices",
    ],
    image: "",
  },
];

export const journey = [
  {
    kind: "Training",
    title: "MERN Stack Training",
    place: "QSpiders, Noida",
    period: "Feb 2026 – Present",
    detail:
      "Structured training in MongoDB, Express.js, React and Node.js, with hands-on focus on React fundamentals, REST API consumption, state management and responsive builds.",
  },
  {
    kind: "Education",
    title: "B.Tech, Computer Science & Engineering",
    place: "Universal Institute of Engineering and Technology (I.K.G. PTU)",
    period: "2022 – 2026",
    detail: "CGPA 8.41",
  },
  {
    kind: "Education",
    title: "Senior Secondary (XII), BSEB",
    place: "Kamla Rai College, Patna",
    period: "2021",
    detail: "65%",
  },
  {
    kind: "Education",
    title: "Secondary (X), BSEB",
    place: "H. S. Sankhe Ram Das High School, Patna",
    period: "2019",
    detail: "77.4%",
  },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];
