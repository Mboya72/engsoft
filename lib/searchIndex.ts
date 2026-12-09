export type SearchItem = {
  id: string;
  title: string;
  description?: string;
  category: "Solutions" | "Shop" | "Blog" | "Page" | "Team";
  href: string;
  keywords?: string[]; // extra terms to match on
  image?: string;      // optional thumbnail
};

export const searchIndex: SearchItem[] = [
  // --- Solutions ---
  {
    id: "sol-hr",
    title: "Human Resource Solutions",
    description: "Streamline workforce management and talent acquisition.",
    category: "Solutions",
    href: "/solutions#hr",
    keywords: ["hr", "payroll", "recruitment", "staff"],
  },
  {
    id: "sol-security",
    title: "Security Solutions",
    description: "Advanced surveillance and access control systems.",
    category: "Solutions",
    href: "/solutions#security",
    keywords: ["cctv", "camera", "surveillance", "access control"],
  },
  {
    id: "sol-finance",
    title: "Financial Infrastructure Solutions",
    description: "Secure and scalable banking and payment gateways.",
    category: "Solutions",
    href: "/solutions#finance",
    keywords: ["banking", "payment", "fintech"],
  },
  {
    id: "sol-computers",
    title: "Corporate Computers & Tech Infrastructure",
    description: "Robust hardware and network setups.",
    category: "Solutions",
    href: "/solutions#computers",
    keywords: ["laptop", "server", "network", "it"],
  },
  {
    id: "sol-supplies",
    title: "General Supplies",
    description: "Reliable procurement of office and industrial essentials.",
    category: "Solutions",
    href: "/solutions#supplies",
    keywords: ["procurement", "office", "stationery"],
  },
  {
    id: "sol-web",
    title: "Web Development & Design",
    description: "Stunning, high-performance digital experiences.",
    category: "Solutions",
    href: "/solutions#web",
    keywords: ["website", "design", "development", "ui", "ux"],
  },

  // --- Shop ---
  {
    id: "shop-biomini",
    title: "Suprema BioMini Plus 2 Fingerprint Reader",
    description: "Compact USB fingerprint scanner.",
    category: "Shop",
    href: "/shop/biomini-plus-2",
    keywords: ["fingerprint", "biometric", "suprema", "scanner"],
  },
  {
    id: "shop-zkteco",
    title: "ZKTeco SpeedFace / SenseFace / Honus H1",
    description: "Face recognition and access control terminals.",
    category: "Shop",
    href: "/shop/zkteco-speedface",
    keywords: ["face", "recognition", "zkteco", "access", "terminal"],
  },

  // --- Blog ---
  {
    id: "blog-news",
    title: "Company News & Updates",
    description: "The latest from InnoAdopt.",
    category: "Blog",
    href: "/blog",
  },

  // --- Pages ---
  { id: "page-about", title: "About Us", category: "Page", href: "/about" },
  { id: "page-contact", title: "Contact Us", category: "Page", href: "/contact" },
];