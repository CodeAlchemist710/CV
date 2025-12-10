export interface Education {
  id: string;
  institution: string;
  logo: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  coursework: string[];
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  logo: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl?: string;
  color: string;
}

export const education: Education[] = [
  {
    id: "1",
    institution: "University of Technology",
    logo: "https://img.icons8.com/ios/50/graduation-cap--v1.png",
    degree: "Bachelor of Science",
    field: "Informatics",
    startDate: "2020",
    endDate: "2025",
    coursework: ["Data Structures", "Algorithms", "Machine Learning", "Web Development"],
    achievements: ["Honors Graduate", "Best Project Award"],
  },
  {
    id: "2",
    institution: "Free Code Camp",
    logo: "https://img.icons8.com/ios/50/code--v1.png",
    degree: "Professional Certificate",
    field: "Full Stack Development bootcamp",
    startDate: "2019",
    endDate: "2019",
    coursework: ["React", "Node.js", "PostgreSQL", "DevOps"],
    achievements: ["Top 5%"],
  },
];

export const certifications: Certification[] = [
  {
    id: "1",
    name: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    logo: "https://img.icons8.com/color/48/amazon-web-services.png",
    issueDate: "2023",
    expiryDate: "2026",
    credentialUrl: "https://aws.amazon.com/verification",
    color: "#ff9900",
  },
  {
    id: "2",
    name: "Google Cloud Professional",
    issuer: "Google",
    logo: "https://img.icons8.com/color/48/google-cloud.png",
    issueDate: "2023",
    credentialUrl: "https://cloud.google.com/certification",
    color: "#4285f4",
  },
  {
    id: "3",
    name: "Meta Frontend Developer",
    issuer: "Meta",
    logo: "https://img.icons8.com/color/48/meta.png",
    issueDate: "2022",
    credentialUrl: "https://coursera.org/verify",
    color: "#0668e1",
  },
];
