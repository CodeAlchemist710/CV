import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message must be under 500 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  url: string;
  handle: string;
  color: string;
}

export const socialLinks: SocialLink[] = [
  { id: "github", name: "GitHub", icon: "https://img.icons8.com/ios-filled/50/github.png", url: "https://github.com", handle: "@yourusername", color: "#333" },
  { id: "linkedin", name: "LinkedIn", icon: "https://img.icons8.com/ios-filled/50/linkedin.png", url: "https://linkedin.com", handle: "/in/yourprofile", color: "#0077b5" },
  { id: "twitter", name: "Twitter", icon: "https://img.icons8.com/ios-filled/50/twitterx--v1.png", url: "https://twitter.com", handle: "@yourhandle", color: "#000" },
];

export const contactInfo = {
  email: "lucahess98@gmail.com",
  location: "San José, Costa Rica",
  availability: true,
};
