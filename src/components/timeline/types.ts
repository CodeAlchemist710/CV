export interface Experience {
  id: string;
  company: string;
  logo: string;
  role: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  achievements: string[];
  technologies: string[];
  isCurrent?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Amazon",
    logo: "https://img.icons8.com/color/48/amazon.png",
    role: "Site Reliability Engineer",
    startDate: "2024",
    endDate: "Present",
    description: "Ensuring system reliability and operational excellence through automation and CI/CD optimization.",
    achievements: [
      "Maintained CI/CD pipelines enabling zero-downtime deployments, reducing release-related incidents by 30%",
      "Automated operational workflows with Python and AI-based tooling, cutting manual effort and incident resolution time",
      "Led peer code reviews, enforcing coding standards and improving post-deployment defect rates by 20%",
    ],
    technologies: ["Python", "CI/CD", "AWS", "AI Tooling"],
    isCurrent: true,
  },
  {
    id: "2",
    company: "ATTICYBER",
    logo: "https://img.icons8.com/color/48/cyber-security.png",
    role: "Software Engineer Intern",
    startDate: "Sep 2024",
    endDate: "Apr 2025",
    description: "Software engineering internship focused on cybersecurity solutions and development.",
    achievements: [
      "Contributed to cybersecurity software development projects",
      "Gained hands-on experience with security-focused engineering practices",
    ],
    technologies: ["Software Engineering", "Cybersecurity"],
  },
  {
    id: "3",
    company: "Amazon",
    logo: "https://img.icons8.com/color/48/amazon.png",
    role: "Risk Manager",
    startDate: "2020",
    endDate: "2024",
    description: "Built data pipelines and analytics solutions to detect fraud and abuse patterns at scale.",
    achievements: [
      "Built Python-based ETL pipelines to process high-volume transactional data, detecting fraud and abuse patterns in real time",
      "Developed automated SQL queries and dashboards with alerting, reducing investigation turnaround by 30%",
      "Partnered with engineering teams to improve reliability of internal analytics platforms; mentored junior staff on analytics automation",
    ],
    technologies: ["Python", "SQL", "ETL", "Data Analytics"],
  },
  {
    id: "4",
    company: "Amazon",
    logo: "https://img.icons8.com/color/48/amazon.png",
    role: "Investigation Specialist",
    startDate: "2018",
    endDate: "2020",
    description: "Streamlined investigation workflows through automation and process documentation.",
    achievements: [
      "Automated repetitive workflows with Python scripts and Excel macros, converting raw spreadsheets into structured datasets",
      "Documented investigation workflows and created internal tooling guides, onboarding new hires into standardized processes",
    ],
    technologies: ["Python", "Excel", "Process Automation"],
  },
  {
    id: "5",
    company: "Concentrix",
    logo: "https://img.icons8.com/color/48/headset.png",
    role: "Technical Support Specialist",
    startDate: "2017",
    endDate: "2018",
    description: "Provided enterprise-level technical support with focus on root-cause analysis and knowledge transfer.",
    achievements: [
      "Delivered Tier 2 enterprise technical support, resolving >95% of incidents within SLA through root-cause analysis",
      "Collaborated with product engineering teams to provide reproducible bug reports and validate fixes pre-deployment",
      "Trained new hires on troubleshooting methodologies, ticketing systems, and escalation protocols",
    ],
    technologies: ["Technical Support", "Root Cause Analysis", "Training"],
  },
];
