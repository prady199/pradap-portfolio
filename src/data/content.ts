export const profile = {
  name: "Pradap S",
  roles: [
    "Full Stack Developer",
    "Java Developer",
    "Cloud Enthusiast",
    "Data Science Learner",
    "React Developer",
  ],
  tagline: "Building intelligent software that solves real-world problems.",
  location: "Tamil Nadu, India",
  email: "pradsathy2005@gmail.com",
  phone: "+91 7598815116",
  linkedin: "https://www.linkedin.com/in/pradapsathiyanarayanan2005",
  github: "https://github.com/prady199",
};

export const bio = `I'm a Software Engineer in the making, based in Tamil Nadu, currently pursuing my B.Tech in Computer Science (Information Technology) at SRM Institute of Science and Technology. I build full-stack web applications end to end — from designing databases and REST APIs to shipping polished, responsive interfaces.

My strength is a problem-solving mindset backed by hands-on experience with Java, Spring Boot, React, and cloud platforms like Azure and AWS. I care about writing scalable, secure code — the kind that holds up when real users depend on it, not just when a demo is running.

Alongside full-stack development, I have a growing interest in Data Science and Cloud Computing, and I'm constantly picking up new tools, from Power BI dashboards to Microsoft Fabric pipelines. What ties it together is a love for building things that feel good to use — clean interfaces backed by dependable systems underneath.

I'm a continuous learner by habit: certifications, internships, and side projects are less about the credential and more about staying close to how the field actually moves.`;

export const stats = [
  { label: "Projects Completed", value: 3, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Certifications", value: 7, suffix: "" },
  { label: "Internships", value: 2, suffix: "" },
];

export type SkillCategory = {
  title: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", level: 85 },
      { name: "C++", level: 75 },
      { name: "Python", level: 78 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
      { name: "React", level: 82 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", level: 80 },
      { name: "PHP", level: 70 },
    ],
  },
  {
    title: "Databases",
    skills: [{ name: "MySQL", level: 82 }],
  },
  {
    title: "Cloud & Data",
    skills: [
      { name: "Azure", level: 72 },
      { name: "AWS", level: 70 },
      { name: "Power BI", level: 68 },
      { name: "Microsoft Fabric", level: 62 },
    ],
  },
  {
    title: "Security",
    skills: [
      { name: "JWT Auth", level: 78 },
      { name: "REST APIs", level: 85 },
    ],
  },
];

export const timeline = [
  {
    year: "2023 — 2027",
    title: "B.Tech, Computer Science (Information Technology)",
    org: "SRM Institute of Science and Technology",
    type: "Education",
    description:
      "Coursework spanning data structures, cloud computing, and database systems, alongside self-driven full-stack projects.",
  },
  {
    year: "Internship",
    title: "Data Scientist Intern",
    org: "GeakMinds, Inc",
    type: "Experience",
    description:
      "Performed data cleaning, preprocessing, and exploratory data analysis (EDA) using Python, Pandas, and NumPy. Wrote SQL queries using joins, filtering, and aggregations to analyze structured datasets. Created visualizations and business reports using Matplotlib. Applied feature engineering and built ML models including Linear Regression, Decision Trees, and Random Forest. Worked on ETL fundamentals, NLP, Prompt Engineering, and FastAPI-based model deployment.",
  },
  {
    year: "Internship",
    title: "Web Development Intern",
    org: "Tamil Nadu Petroproducts Limited",
    type: "Experience",
    description:
      "Built a role-based internal application with authentication, MySQL-backed data models, and PHP workflow automation — including an automated email notification system for approvals.",
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  features: string[];
};

export const projects: Project[] = [
  {
    title: "Digital Clinic Management System",
    description:
      "A cloud-deployed clinic platform that replaces paper trails with a role-based dashboard for doctors, staff, and patients.",
    tech: ["Angular", "Spring Boot", "Azure", "AWS", "MySQL"],
    features: [
      "JWT Authentication",
      "Appointment Booking",
      "Digital Prescriptions",
      "Role-based Dashboard",
      "Cloud Deployment",
    ],
  },
  {
    title: "Eco Habit Platform",
    description:
      "A gamified habit tracker that nudges users toward sustainable daily choices, with analytics to visualize progress over time.",
    tech: ["React", "Spring Boot", "MySQL"],
    features: [
      "Habit Tracking",
      "Gamification",
      "Analytics Dashboard",
      "Achievement System",
    ],
  },
  {
    title: "IT Request Management System",
    description:
      "An internal ticketing system for IT requests with structured approval chains and automated notifications.",
    tech: ["PHP", "Bootstrap", "MySQL"],
    features: [
      "Role Based Access",
      "Email Notifications",
      "Approval Workflow",
      "Authentication",
    ],
  },
];

export const certifications = [
  { name: "Azure Data Fundamentals (DP-900)", issuer: "Microsoft" },
  { name: "Oracle Cloud Infrastructure Foundations", issuer: "Oracle" },
  { name: "Networking Basics", issuer: "Cisco" },
  { name: "AWS Data Engineering", issuer: "Amazon Web Services" },
  { name: "Cloud Digital Leader Fundamentals", issuer: "Google Cloud" },
  { name: "Cloud Fundamentals", issuer: "IBM" },
  { name: "C++ Programming", issuer: "Udemy" },
];

export const services = [
  {
    title: "Full Stack Development",
    description:
      "End-to-end web applications — from database schema to a shipped, responsive UI.",
  },
  {
    title: "Backend APIs",
    description:
      "Secure, well-structured REST APIs with authentication and role-based access.",
  },
  {
    title: "Frontend UI",
    description:
      "Responsive, accessible interfaces built with React and modern CSS tooling.",
  },
  {
    title: "Cloud Solutions",
    description:
      "Deployment and infrastructure basics on Azure and AWS for real-world apps.",
  },
  {
    title: "Database Design",
    description:
      "Relational schema design and query optimization with MySQL.",
  },
  {
    title: "Data Analytics",
    description:
      "Dashboards and reporting pipelines using Power BI and Microsoft Fabric.",
  },
];

export const testimonials = [
  {
    quote:
      "Placeholder — swap in a quote from a professor, mentor, or teammate once available.",
    name: "Reference Name",
    role: "Role, Organization",
  },
  {
    quote:
      "Placeholder — a short note on collaboration style or reliability works well here.",
    name: "Reference Name",
    role: "Role, Organization",
  },
  {
    quote:
      "Placeholder — testimonials from the internship supervisor would fit nicely.",
    name: "Reference Name",
    role: "Role, Organization",
  },
];

export const techStack = [
  "Java",
  "Spring Boot",
  "React",
  "AWS",
  "Azure",
  "MySQL",
  "Python",
  "C++",
];
