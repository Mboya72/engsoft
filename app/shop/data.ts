// app/shop/data.ts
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
  // ── From ProductsSection carousel ────────────────────────────
  {
    id: "horus-h1",
    name: "Horus H1",
    category: "Time Attendance",
    price: "Ksh 12,500",
    description:
      "Compact biometric time attendance terminal for accurate clocking and seamless payroll integration.",
    longDescription:
      "The Horus H1 is a compact, reliable time attendance terminal designed for small to mid-sized teams. It supports fingerprint and card authentication and syncs directly with Engsoft's payroll software, eliminating manual timesheets and buddy punching.",
    image: "/products/Horus H1.png",
    tag: "Popular",
  },
  {
    id: "zenius",
    name: "Zenius",
    category: "Card Printers",
    price: "Ksh 85,000",
    description:
      "Compact and reliable single-sided ID card printer for secure employee badges and access cards.",
    longDescription:
      "The Evolis Zenius is a compact, user-friendly ID card printer designed for small to medium businesses. It delivers high-quality single-sided printing perfect for employee IDs, access badges, and visitor cards. Its modular design allows upgrades to dual-sided printing or encoding later.",
    image: "/products/Zenius.jpg",
    tag: "New",
  },
  {
    id: "biometric-time-attendance",
    name: "Biometric Time Attendance",
    category: "Time Attendance",
    price: "Ksh 18,000",
    description:
      "Reliable biometric attendance terminal for tracking staff hours and integrating with payroll.",
    longDescription:
      "This biometric time attendance terminal is built for offices that need accurate, fraud-free clocking. It supports fingerprint verification, real-time data export, and direct integration with HR and payroll systems so you only pay for actual hours worked.",
    image: "/products/Time Atendance.webp",
  },
  {
    id: "suprema-biomini-plus-2",
    name: "Suprema BioMini Plus 2",
    category: "Fingerprint Readers",
    price: "Ksh 8,500",
    description:
      "Advanced USB fingerprint scanner with live finger detection for secure identity verification.",
    longDescription:
      "The Suprema BioMini Plus 2 is a premium USB fingerprint scanner built for high-security applications like SHA verification, SACCO member registration, and POS login. Its advanced optical sensor handles dry, wet, or worn fingers and includes Fake Finger Detection (LFD) to prevent spoofing.",
    image: "/products/Suprema.png",
    tag: "Best Seller",
  },
  {
    id: "senseface-2a-05",
    name: "SenseFace 2A-05",
    category: "Face Recognition",
    price: "Ksh 45,000",
    description:
      "Visible light facial recognition terminal for touchless attendance and access control.",
    longDescription:
      "The SenseFace 2A-05 is a high-performance facial recognition terminal combining face, palm, and card recognition for maximum versatility. Ideal for modern offices requiring touchless attendance, visitor management, and secure access control.",
    image: "/products/SenseFace.jpg",
  },

  // ── Additional shop items (not in carousel) ──────────────────
  {
    id: "hp3000",
    name: "HP3000 Biometric Hand Punch Reader",
    category: "Handpunch",
    price: "Request Quote",
    description:
      "High-capacity biometric hand geometry terminal for accurate, reliable time and attendance tracking.",
    longDescription:
      "The HP3000 is designed for rugged environments where fingerprint readers struggle. By scanning the unique geometry of the hand, it eliminates buddy punching and ensures the highest level of accuracy. Features large user capacity, Ethernet connectivity, and seamless payroll integration.",
    image:
      "https://images.unsplash.com/photo-1555567744-15e6a9e5d8a1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "zkteco-speedface",
    name: "ZKTeco SpeedFace-V5L [QR]",
    category: "Face Recognition",
    price: "Request Quote",
    description:
      "Visible light facial recognition terminal with QR code support for attendance and access control.",
    longDescription:
      "The ZKTeco SpeedFace-V5L combines facial recognition, palm recognition, and QR code reading for maximum versatility. Perfect for modern offices requiring touchless attendance and secure access control.",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800",
    tag: "Best Seller",
  },
];