
import { FEATURED } from "./featured.js";

const ARCHIVE = [

  // ───────────── REACT / MERN PROJECTS ─────────────

  {
    id: "amazon-clone",
    title: "Amazon Clone",
    category: "react",
    desc: "Practice e-commerce interface with product listings and cart management.",
    tech: ["React", "CSS3", "Context API"],
    icon: "fa-store",
    github: null,
  },
  {
    id: "flipkart-clone",
    title: "Flipkart Clone",
    category: "react",
    desc: "E-commerce UI clone built with React.",
    tech: ["React", "Bootstrap"],
    icon: "fa-shopping-cart",
    github: null,
  },
  {
    id: "sono-restaurant",
    title: "Sono Restaurant",
    category: "react",
    desc: "Restaurant website and ordering interface practice project.",
    tech: ["React", "Node", "MongoDB", "JWT"],
    icon: "fa-utensils",
    github: null,
  },
  {
    id: "softpro-innovation",
    title: "SoftproInnovation",
    category: "react",
    desc: "MERN corporate website practice project.",
    tech: ["MERN", "JWT", "REST API"],
    icon: "fa-building",
    github: null,
  },
  {
    id: "iimm-ayodhaya",
    title: "IIMM Ayodhaya",
    category: "react",
    desc: "Institute website built with React.",
    tech: ["React", "Bootstrap"],
    icon: "fa-school",
    github: null,
  },
  {
    id: "bnmc-react",
    title: "BNMC Website",
    category: "react",
    desc: "College website using React.",
    tech: ["React"],
    icon: "fa-graduation-cap",
    github: null,
  },

  // ───────────── UI / BOOTSTRAP PROJECTS ─────────────

  { id: "spotify-ui", title: "Spotify UI Clone", category: "ui", desc: "Music streaming UI.", tech: ["HTML", "CSS", "Bootstrap"], icon: "fa-music", github: null },
  { id: "youtube-ui", title: "YouTube UI Clone", category: "ui", desc: "Video platform UI.", tech: ["HTML", "CSS"], icon: "fa-play-circle", github: null },
  { id: "shadi-ui", title: "Shadi.com Clone", category: "ui", desc: "Matrimonial UI clone.", tech: ["Bootstrap"], icon: "fa-heart", github: null },
  { id: "taj-hotel", title: "Taj Hotel UI", category: "ui", desc: "Luxury hotel UI design.", tech: ["Bootstrap"], icon: "fa-hotel", github: null },
  { id: "dayal-paradise", title: "Dayal Paradise", category: "ui", desc: "Hotel booking UI.", tech: ["Bootstrap"], icon: "fa-bed", github: null },
  { id: "amazon-ui", title: "Amazon UI", category: "ui", desc: "Amazon homepage clone.", tech: ["Bootstrap"], icon: "fa-box", github: null },
  { id: "flipkart-ui", title: "Flipkart UI", category: "ui", desc: "Flipkart homepage UI.", tech: ["Bootstrap"], icon: "fa-cart-plus", github: null },
  { id: "student-dashboard-ui", title: "Student Dashboard UI", category: "ui", desc: "Dashboard layout design.", tech: ["Bootstrap"], icon: "fa-chart-line", github: null },
  { id: "blog-section", title: "Blog Section UI", category: "ui", desc: "Responsive blog layout.", tech: ["Bootstrap"], icon: "fa-blog", github: null },
  { id: "card-design", title: "Card Design System", category: "ui", desc: "Reusable card components.", tech: ["Bootstrap"], icon: "fa-id-card", github: null },

  // ───────────── LOGIC / JS PROJECTS ─────────────

  { id: "todo-list", title: "Todo List", category: "logic", desc: "Task management app.", tech: ["JavaScript"], icon: "fa-list", github: null },
  { id: "text-to-speech", title: "Text To Speech", category: "logic", desc: "Speech synthesis API project.", tech: ["JavaScript API"], icon: "fa-volume-up", github: null },
  { id: "voice-to-text", title: "Voice To Text", category: "logic", desc: "Speech recognition app.", tech: ["JavaScript API"], icon: "fa-microphone", github: null },
  { id: "analog-clock", title: "Analog Clock", category: "logic", desc: "Dynamic clock UI.", tech: ["JavaScript"], icon: "fa-clock", github: null },
  { id: "world-clock", title: "World Clock", category: "logic", desc: "Multi timezone clock.", tech: ["JavaScript"], icon: "fa-globe", github: null },
  { id: "dictionary-app", title: "Dictionary App", category: "logic", desc: "Word definition using API.", tech: ["JavaScript", "API"], icon: "fa-book", github: null },
  { id: "image-slider", title: "Image Slider", category: "logic", desc: "Custom slider implementation.", tech: ["JavaScript"], icon: "fa-images", github: null },
  { id: "task-tracker", title: "Task Tracker", category: "logic", desc: "Task CRUD app.", tech: ["JavaScript"], icon: "fa-tasks", github: null },
  { id: "quiz-app", title: "Quiz App", category: "logic", desc: "Interactive quiz system.", tech: ["JavaScript"], icon: "fa-question-circle", github: null },
  { id: "music-player", title: "Music Player", category: "logic", desc: "Custom audio player.", tech: ["JavaScript"], icon: "fa-music", github: null },
  { id: "weather-app", title: "Weather App", category: "logic", desc: "Weather API integration.", tech: ["JavaScript", "API"], icon: "fa-cloud-sun", github: null },
];

export const PROJECTS = [...FEATURED, ...ARCHIVE.map(project => ({...project, status: "Learning archive", github: project.id === "flipkart-clone" ? "https://github.com/Vijay07012006/Flipkart-Clone" : project.id === "sono-restaurant" ? "https://github.com/Vijay07012006/SonoRestaurantByReact" : null}))];

export const CATEGORIES = [
  { id: "featured", label: "Featured work" },
  { id: "all", label: "All projects" },
  { id: "ai", label: "AI automation" },
  { id: "planning", label: "In development" },
  { id: "archive", label: "Learning archive" },
  { id: "react", label: "React & MERN" },
  { id: "ui", label: "UI / Bootstrap" },
  { id: "logic", label: "JavaScript / Logic" },
];