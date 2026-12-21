export type NavigationItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Shushil Tiwari",
  professionalTitle:
    "QA Engineer | Product Analyst | Digital Builder| Software Tester",
  email: "tiwarisushil826@gmail.com",
  phone: "9869086252",
  location: "Pokhara, Nepal",
} as const;

export const socialLinks = {
  github: "https://github.com/sushil057",
  linkedin: "https://www.linkedin.com/in/shushil-tiwari-45ba37284/",
  facebook: "https://www.facebook.com/shushil.057",
} as const;

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Learning", href: "/learning" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
];
