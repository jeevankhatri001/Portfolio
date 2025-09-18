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
  ML,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  threejs,
  nlp,
  Ecommerce,
  IntelliPlan,
  Halo
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "works",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "AI/ML",
    icon: backend,
  },
  {
    title: "Researcher",
    icon: mobile,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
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
    name: "ML",
    icon: ML,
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
    name: "Three JS",
    icon: threejs,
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
    name: "NLP",
    icon: nlp,
  },
];

const experiences = [
  {
    title: "Researcher – IoT Systems",
    company_name: "IoT-based Smart Power Monitoring System",
    iconBg: "#383E56",
    date: "2024 – 2025",
    points: [
      "Authored a research paper on an IoT-based smart energy monitoring and automation system.",
      "Designed an Arduino-based prototype integrating PIR, ultrasonic, gas, temperature, and photoresistor sensors.",
      "Developed algorithms for real-time monitoring of power consumption and hazard detection.",
      "Validated the design through Tinkercad simulations, focusing on sustainability and energy efficiency.",
    ],
  },
  {
    title: "Researcher – AI in Agriculture",
    company_name: "National Conference of Computer Innovations (NCCI) 2025",
    iconBg: "#E6DEDD",
    date: "2025",
    points: [
      "Authored the paper *A Data-Driven Decision Support System for Crop Selection Using IoT Sensors and Machine Learning*.",
      "Integrated IoT-based environmental sensors (pH, NPK, moisture, humidity, soil temperature, rainfall) for real-time data collection.",
      "Applied machine learning models for data-driven crop recommendation, achieving 96.75% accuracy with an SVM classifier.",
      "Proposed a scalable decision support system to improve agricultural productivity and empower farmers in Nepal.",
    ],
  },
  {
    title: "Researcher – AI in Healthcare",
    company_name: "Liver Disease Prediction Using Machine Learning",
    iconBg: "#E6DEDD",
    date: "2025",
    points: [
      "Wrote a research report on predicting liver disease using machine learning models.",
      "Processed a dataset of 30,000+ patient records with feature engineering and data balancing.",
      "Built and optimized Random Forest classifiers achieving ~99.8% accuracy.",
      "Analyzed feature importance, identifying bilirubin and enzyme markers as key predictors.",
    ],
  },
  {
    title: "Researcher – Data Structures & Algorithms",
    company_name: "Student Academic Performance Analysis",
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Applied data structures and algorithms to analyze student academic performance.",
      "Implemented filtering, sorting (Quicksort), and correlation analysis on real datasets.",
      "Ranked students by academic scores and identified strong predictors of success.",
      "Compared algorithm efficiency (time complexity, space complexity) and validated correctness with assertions.",
    ],
  },
];


const testimonials = [
  {
    testimonial:
      "I had the pleasure of mentoring Jeevan Khatri, and he truly stands out as a driven and dedicated individual in AI and Machine Learning. He quickly grasps core concepts, applies them effectively in real-world projects, and consistently shows persistence, curiosity, and critical thinking. Beyond his technical skills, Jeevan is a positive team player with strong determination. I’m confident he will make a significant impact in the AI/ML space and highly recommend him.",
    name: "Udit kumar Mahato ",
    designation: "Acting Executive Director",
    company: "Brainycube",
    image: "uditdai.jpeg",
  },
  {
    testimonial:
      "Jeevan is a dedicated and hardworking student with a strong passion for Artificial Intelligence. He consistently seeks to expand his knowledge through online certifications and active participation in AI-related events. His eagerness to explore new technologies and apply them to practical projects makes him a valuable asset. I am confident in his ability to excel in the field",
    name: "Khushal Regmi",
    designation: "Director",
    company: "Suwnay College Kathmandu",
    image: "khushalsir.jpeg",
  },
  {
    testimonial:
      "I recommend Jeevan, a driven BSc (Hons) AI student who is passionately developing his skills in computer science. Though still early in his studies, he stands out through his curiosity, work ethic, and eagerness to apply learning through projects. Watching his growth, I'm confident he will emerge as a capable AI professional.",
    name: "Simoli Gautam Desai",
    designation: "Head of Operations",
    company: "Sunway College Kathmandu",
    image: "simolima'am.jpeg",
  },
];

const projects = [
  {
    name: "IntelliPlan",
    description:
      "An AI-powered intelligent study planner and task manager that generates adaptive study plans, recommends resources, and tracks progress to help users stay consistent in their learning journey.",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
      { name: "javascript", color: "orange-text-gradient" },
      { name: "django", color: "green-text-gradient" },
      { name: "sqlite", color: "blue-text-gradient" },
      { name: "geminiAPI", color: "pink-text-gradient" },
    ],
    image: IntelliPlan, // import your project image
    // source_code_link: "https://github.com/yourusername/intelliplan",
  },
  {
    name: "Halo AI",
    description:
      "AI-powered soil testing and crop recommendation system designed for Nepali farmers. Combines IoT sensors, AI models, and a digital platform to deliver affordable, fast, and localized agricultural insights.",
    tags: [
      { name: "iot", color: "blue-text-gradient" },
      { name: "python", color: "green-text-gradient" },
      { name: "tensorflow", color: "pink-text-gradient" },
      { name: "flask", color: "orange-text-gradient" },
      { name: "react", color: "blue-text-gradient" },
    ],
    image: Halo, // import your project image
    // source_code_link: "https://github.com/yourusername/haloai",
  },
  {
    name: "E-commerce Platform",
    description:
      "Full-stack e-commerce website with separate admin and client panels, enabling product management, secure transactions, and real-time order tracking for an optimized shopping experience.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "express", color: "green-text-gradient" },
      { name: "mongodb", color: "pink-text-gradient" },
      { name: "tailwind", color: "orange-text-gradient" },
    ],
    image: Ecommerce, 
    // source_code_link: "https://github.com/yourusername/ecommerce",
  },
];

export { services, technologies, experiences, testimonials, projects };