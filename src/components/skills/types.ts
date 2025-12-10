export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: SkillCategory;
  proficiency: number;
  years: number;
  description: string;
  color: string;
}

export type SkillCategory = "frontend" | "backend" | "tools" | "design";

export const categories: { id: SkillCategory; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" },
];

export const skills: Skill[] = [
  // === FRONTEND ===
  { 
    id: "react", 
    name: "React", 
    icon: "https://img.icons8.com/color/48/react-native.png", 
    category: "frontend", 
    proficiency: 70, 
    years: 1, 
    description: "Building modern UIs with hooks and context", 
    color: "#61dafb" 
  },
  { 
    id: "typescript", 
    name: "TypeScript", 
    icon: "https://img.icons8.com/color/48/typescript.png", 
    category: "frontend", 
    proficiency: 75, 
    years: 2, 
    description: "Type-safe JavaScript development", 
    color: "#3178c6" 
  },
  { 
    id: "javascript", 
    name: "JavaScript", 
    icon: "https://img.icons8.com/color/48/javascript--v1.png", 
    category: "frontend", 
    proficiency: 75, 
    years: 2, 
    description: "Dynamic web programming and scripting", 
    color: "#f7df1e" 
  },
  { 
    id: "nextjs", 
    name: "Next.js", 
    icon: "https://img.icons8.com/fluency/48/nextjs.png", 
    category: "frontend", 
    proficiency: 65, 
    years: 1, 
    description: "Full-stack React framework", 
    color: "#000000" 
  },
  { 
    id: "tailwind", 
    name: "Tailwind", 
    icon: "https://img.icons8.com/fluency/48/tailwind_css.png", 
    category: "frontend", 
    proficiency: 80, 
    years: 2, 
    description: "Utility-first CSS framework", 
    color: "#06b6d4" 
  },
  { 
    id: "threejs", 
    name: "Three.js", 
    icon: "https://img.icons8.com/nolan/64/three-js.png", 
    category: "frontend", 
    proficiency: 60, 
    years: 1, 
    description: "3D graphics library for web", 
    color: "#000000" 
  },

  // === BACKEND ===
  { 
    id: "python", 
    name: "Python", 
    icon: "https://img.icons8.com/color/48/python--v1.png", 
    category: "backend", 
    proficiency: 90, 
    years: 6, 
    description: "ETL pipelines, automation, AI tooling, and scripting", 
    color: "#3776ab" 
  },
  { 
    id: "sql", 
    name: "SQL", 
    icon: "https://img.icons8.com/color/48/sql.png", 
    category: "backend", 
    proficiency: 85, 
    years: 5, 
    description: "Complex queries, dashboards, and real-time analytics", 
    color: "#336791" 
  },
  { 
    id: "postgres", 
    name: "PostgreSQL", 
    icon: "https://img.icons8.com/color/48/postgreesql.png", 
    category: "backend", 
    proficiency: 75, 
    years: 3, 
    description: "Relational database management", 
    color: "#4169e1" 
  },
  { 
    id: "java", 
    name: "Java", 
    icon: "https://img.icons8.com/color/48/java-coffee-cup-logo--v1.png", 
    category: "backend", 
    proficiency: 70, 
    years: 4, 
    description: "Enterprise application development", 
    color: "#007396" 
  },
  { 
    id: "csharp", 
    name: "C#", 
    icon: "https://img.icons8.com/color/48/c-sharp-logo.png", 
    category: "backend", 
    proficiency: 68, 
    years: 2, 
    description: "Software development and testing", 
    color: "#239120" 
  },
  { 
    id: "nodejs", 
    name: "Node.js", 
    icon: "https://img.icons8.com/color/48/nodejs.png", 
    category: "backend", 
    proficiency: 65, 
    years: 1, 
    description: "Server-side JavaScript runtime", 
    color: "#339933" 
  },
  { 
    id: "redis", 
    name: "Redis", 
    icon: "https://img.icons8.com/color/48/redis.png", 
    category: "backend", 
    proficiency: 62, 
    years: 1, 
    description: "In-memory data store and caching", 
    color: "#dc382d" 
  },
  { 
    id: "restapi", 
    name: "REST APIs", 
    icon: "https://img.icons8.com/nolan/48/api-settings.png", 
    category: "backend", 
    proficiency: 75, 
    years: 2, 
    description: "RESTful architecture design and implementation", 
    color: "#6db33f" 
  },

  // === TOOLS ===
  { 
    id: "git", 
    name: "Git", 
    icon: "https://img.icons8.com/color/48/git.png", 
    category: "tools", 
    proficiency: 88, 
    years: 7, 
    description: "Version control, code reviews, and collaboration", 
    color: "#f05032" 
  },
  { 
    id: "aws", 
    name: "AWS", 
    icon: "https://img.icons8.com/nolan/64/amazon-web-services.png", 
    category: "tools", 
    proficiency: 78, 
    years: 4, 
    description: "Cloud infrastructure and DevOps services", 
    color: "#ff9900" 
  },
  { 
    id: "docker", 
    name: "Docker", 
    icon: "https://img.icons8.com/fluency/48/docker.png", 
    category: "tools", 
    proficiency: 72, 
    years: 2, 
    description: "Containerization and deployment", 
    color: "#2496ed" 
  },
  { 
    id: "linux", 
    name: "Linux", 
    icon: "https://img.icons8.com/color/48/linux--v1.png", 
    category: "tools", 
    proficiency: 78, 
    years: 5, 
    description: "System administration and server management", 
    color: "#fcc624" 
  },
  { 
    id: "bash", 
    name: "Bash", 
    icon: "https://img.icons8.com/plasticine/48/bash.png", 
    category: "tools", 
    proficiency: 75, 
    years: 5, 
    description: "Shell scripting and automation", 
    color: "#4eaa25" 
  },
  { 
    id: "cicd", 
    name: "CI/CD", 
    icon: "https://img.icons8.com/color/48/infinity.png", 
    category: "tools", 
    proficiency: 80, 
    years: 2, 
    description: "Zero-downtime deployments and pipeline automation", 
    color: "#0db7ed" 
  },
];