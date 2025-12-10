export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  technologies: string[];
  category: ProjectCategory;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export type ProjectCategory = "web" | "mobile" | "ai" | "other";

export const categories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web Apps" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI/ML" },
  { id: "other", label: "Other" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Modern shopping experience with real-time inventory",
    longDescription: "A full-featured e-commerce platform built with Next.js and Stripe integration. Features include real-time inventory management, user authentication, and a responsive design.",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=800&fit=crop"],
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    category: "web",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "2",
    title: "AI Chat Assistant",
    description: "Intelligent conversational AI powered by GPT",
    longDescription: "An AI-powered chat assistant that uses natural language processing to provide helpful responses and automate tasks.",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop"],
    technologies: ["Python", "OpenAI", "React", "FastAPI"],
    category: "ai",
    githubUrl: "https://github.com",
  },
  {
    id: "3",
    title: "Fitness Tracker App",
    description: "Track workouts and nutrition on the go",
    longDescription: "A mobile-first fitness application that helps users track their workouts, nutrition, and progress over time.",
    thumbnail: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&h=800&fit=crop"],
    technologies: ["React Native", "Node.js", "MongoDB"],
    category: "mobile",
    liveUrl: "https://example.com",
  },
  {
    id: "4",
    title: "Portfolio Website",
    description: "Modern CV with 3D animations",
    longDescription: "A stunning portfolio website featuring 3D animations, glassmorphism design, and smooth transitions.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop"],
    technologies: ["Next.js", "Three.js", "Framer Motion", "Tailwind"],
    category: "web",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    id: "5",
    title: "Data Dashboard",
    description: "Real-time analytics visualization",
    longDescription: "An interactive dashboard for visualizing complex data sets with real-time updates and customizable charts.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop"],
    technologies: ["React", "D3.js", "Python", "AWS"],
    category: "web",
    githubUrl: "https://github.com",
  },
  {
    id: "6",
    title: "Smart Home Controller",
    description: "IoT device management system",
    longDescription: "A comprehensive IoT platform for managing smart home devices with automation rules and voice control.",
    thumbnail: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=400&fit=crop",
    images: ["https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&h=800&fit=crop"],
    technologies: ["React", "Node.js", "MQTT", "Raspberry Pi"],
    category: "other",
    liveUrl: "https://example.com",
  },
];
