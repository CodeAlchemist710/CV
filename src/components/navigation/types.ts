export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

export const navItems: NavItem[] = [
  { id: "hero", label: "Home", icon: "https://img.icons8.com/ios/50/home--v1.png" },
  { id: "about", label: "About", icon: "https://img.icons8.com/ios/50/user--v1.png" },
  { id: "skills", label: "Skills", icon: "https://img.icons8.com/ios/50/lightning-bolt--v1.png" },
  { id: "projects", label: "Projects", icon: "https://img.icons8.com/ios/50/briefcase--v1.png" },
  { id: "timeline", label: "Experience", icon: "https://img.icons8.com/ios/50/calendar--v1.png" },
  { id: "education", label: "Education", icon: "https://img.icons8.com/ios/50/graduation-cap--v1.png" },
  { id: "contact", label: "Contact", icon: "https://img.icons8.com/ios/50/email--v1.png" },
];
