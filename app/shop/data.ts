export type Product = {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  longDescription?: string;
  image: string;
  tag?: string;
};

export const products: Product[] = [
  {
    id: "hp3000",
    name: "HP3000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "High-capacity biometric hand geometry terminal for accurate, reliable time and attendance tracking.",
    longDescription: "The HP3000 Biometric Hand Punch Reader is designed for rugged environments where fingerprint readers struggle. By scanning the unique geometry of the hand, it eliminates buddy punching and ensures the highest level of accuracy. It features a large user capacity, Ethernet connectivity, and seamless integration with Engsoft's payroll software.",
    image: "https://images.unsplash.com/photo-1555567744-15e6a9e5d8a1?auto=format&fit=crop&q=80&w=800",
    tag: "Popular"
  },
  {
    id: "hp1000",
    name: "HP1000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Entry-level hand punch reader. Eliminates buddy punching and integrates seamlessly with payroll.",
    longDescription: "The HP1000 is the ideal entry-level solution for businesses looking to upgrade from manual timesheets. It uses advanced hand geometry technology to verify employees in under a second, providing accurate time and attendance data that syncs directly with your payroll system.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "hp2000",
    name: "HP2000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Advanced hand geometry recognition with Ethernet connectivity and expanded user capacity.",
    longDescription: "The HP2000 offers the perfect balance of performance and value. It features a larger memory capacity for user templates and robust Ethernet networking, making it ideal for multi-branch organizations looking for a reliable, low-maintenance biometric solution.",
    image: "https://images.unsplash.com/photo-1620912189866-474843ba5c14?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "hp4000",
    name: "HP4000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description: "Enterprise-grade biometric hand punch with robust security features and high reliability.",
    longDescription: "The HP4000 is built for high-traffic, enterprise environments. It combines advanced anti-spoofing technology with a ruggedized housing, ensuring that your time and attendance data remains secure and accurate even in the most demanding industrial settings.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "zenius",
    name: "Evolis Zenius Card Printer",
    category: "Card Printers",
    price: "Request Quote",
    description: "Compact and reliable single-sided ID card printer for secure employee badges and access cards.",
    longDescription: "The Evolis Zenius is a compact and user-friendly ID card printer designed for small to medium-sized businesses. It delivers high-quality single-sided printing, making it perfect for employee IDs, access badges, and visitor cards. Its modular design allows for easy upgrades if you later need dual-sided printing or encoding.",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=800",
    tag: "New"
  },
  {
    id: "biomini",
    name: "Suprema BioMini Plus 2 Fingerprint Reader",
    category: "Fingerprint Readers",
    price: "Request Quote",
    description: "Advanced USB fingerprint scanner with live finger detection (LFD) for secure identity verification.",
    longDescription: "The Suprema BioMini Plus 2 is a premium USB fingerprint scanner built for high-security applications like SHA verification, SACCO member registration, and POS login. Its advanced optical sensor handles dry, wet, or worn fingers and includes Fake Finger Detection (LFD) to prevent spoofing.",
    image: "https://images.unsplash.com/photo-1563298312-8414be1a06fd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "zkteco-speedface",
    name: "ZKTeco SpeedFace-V5L [QR]",
    category: "Face Recognition",
    price: "Request Quote",
    description: "Visible light facial recognition terminal for time attendance and access control with QR code support.",
    longDescription: "The ZKTeco SpeedFace-V5L is a high-performance visible light facial recognition terminal. It combines facial recognition, palm recognition, and QR code reading for maximum versatility. It is perfect for modern offices requiring touchless attendance and secure access control.",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800",
    tag: "Best Seller"
  },
  {
    id: "zkteco-senseface",
    name: "ZKTeco SpeedFace, SenseFace & Horus H1 Review",
    category: "Face Recognition",
    price: "Request Quote",
    description: "Explore our range of ZKTeco intelligent facial recognition terminals for every scale of business.",
    longDescription: "ZKTeco offers a wide range of facial recognition terminals to suit any business. The SenseFace series is perfect for mid-sized offices, while the Horus H1 provides high-end security for critical infrastructure. We supply and install the full range, ensuring integration with your existing access control and attendance systems.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
  }
];