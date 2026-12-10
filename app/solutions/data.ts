// app/solutions/data.ts
export type Solution = {
  slug: string;
  title: string;
  blurb: string;
  content: string[];
  bullets: string[];
};

export const solutions: Solution[] = [
  {
    slug: "hr-payroll",
    title: "HR & Payroll",
    blurb: "Manage your people from hire to payday with HRMS, recruitment and payroll.",
    bullets: [
      "Human Resource Software (HRMS)",
      "Payroll Management Software",
      "Recruitment & Applicant Tracking",
      "Field & Mobile Workforce Management",
      "Canteen & Meal Management",
    ],
    content: [
      "Engsoft's HR & Payroll solutions are designed to eliminate the administrative burden of managing a workforce. From the moment a candidate applies to the day they receive their final payslip, our integrated HRMS covers every step of the employee lifecycle.",
      "Our Payroll Management Software is fully compliant with Kenyan statutory deductions (PAYE, NSSF, SHIF, Housing Levy). It automates complex calculations, generates payslips, and integrates directly with our biometric attendance systems to ensure you only pay for actual hours worked.",
      "With our Applicant Tracking System (ATS), your HR team can source, screen, and onboard talent faster, while the Field & Mobile Workforce module allows you to track the attendance and performance of off-site employees using GPS and mobile check-ins.",
    ],
  },
  {
    slug: "attendance",
    title: "Biometric Time Attendance",
    blurb: "Accurate clocking with biometrics, integrated into payroll.",
    bullets: [
      "Fingerprint & face recognition terminals",
      "Time & attendance rules engine",
      "Payroll integration",
      "Remote & multi-branch clocking",
    ],
    content: [
      "Manual timesheets and buddy punching cost East African businesses millions in lost productivity every year. Engsoft supplies, installs, and supports industry-leading biometric time attendance systems that guarantee you are paying for the time your employees are actually at work.",
      "We offer a range of terminals including fingerprint, facial recognition (like the ZKTeco SpeedFace series), and hand geometry readers. These devices eliminate fraud and provide real-time data.",
      "The true power lies in our software. Our Time & Attendance rules engine handles complex shift rotations, overtime, and lateness policies. This data seamlessly syncs with your payroll system, saving your HR team days of manual data entry each month.",
    ],
  },
  {
    slug: "security",
    title: "Security & Access Control",
    blurb: "Protect premises with biometric access, alarms, CCTV and barriers.",
    bullets: [
      "Biometric Access Control",
      "CCTV & Integrated Security",
      "Intruder Alarms & Electric Fences",
      "Locks, Barriers, Turnstiles & Parking",
      "Visitor Management",
      "Metal Detectors & Body Scanners",
    ],
    content: [
      "Protecting your people, assets, and intellectual property requires a layered security approach. Engsoft provides end-to-end physical security solutions, from the perimeter fence to the server room door.",
      "Our Biometric Access Control systems ensure that only authorized personnel can enter restricted areas. We integrate this with Visitor Management systems so you have a complete digital log of everyone on your premises at any given time.",
      "For comprehensive surveillance, our CCTV and Integrated Security solutions allow you to monitor multiple branches from a single dashboard. We also supply and install physical deterrents including Intruder Alarms, Electric Fences, Walkthrough Metal Detectors, and heavy-duty Turnstiles, Barriers, and Parking systems.",
    ],
  },
  {
    slug: "erp",
    title: "Enterprise ERP",
    blurb: "Run finance, inventory and operations from one platform.",
    bullets: [
      "Finance & Accounting",
      "Inventory & Procurement",
      "Fixed Asset Management & Tagging",
      "Project Management",
      "Property Management",
    ],
    content: [
      "When your business runs on spreadsheets, data silos hold you back. Engsoft's Enterprise Resource Planning (ERP) solutions unify your entire operation into a single, powerful platform.",
      "Our ERP systems cover core Finance & Accounting, Inventory, and Procurement, giving you real-time visibility into your cash flow and stock levels. We also specialize in Fixed Asset Management, providing both the software and the physical Anodized Aluminium or Barcode asset tags to ensure your physical and digital registers match perfectly.",
      "For project-based businesses and property managers, our ERP includes dedicated modules for tracking project costs, timelines, and tenant relationships, ensuring every department works from the same accurate data.",
    ],
  },
  {
    slug: "sacco",
    title: "SACCO Software",
    blurb: "Member management, savings, loans and reporting for SACCOs.",
    bullets: [
      "Member & Share Management",
      "Savings & Deposits",
      "Loan Origination & Tracking",
      "Financial Reporting",
    ],
    content: [
      "SACCOs require highly specialized software that balances strict financial compliance with ease of use for members. Engsoft provides robust SACCO Management Software designed to modernize how you handle member deposits, loans, and shares.",
      "Our platform automates loan origination, approval workflows, and interest calculations, reducing manual errors and processing time. Members can view their savings, loan balances, and guarantor statuses through secure portals.",
      "With built-in compliance and financial reporting, your board and management have the real-time data needed to make sound decisions, ensuring the financial health and growth of your SACCO.",
    ],
  },
  {
    slug: "telephony",
    title: "Telephony & PBX",
    blurb: "PABX, VoIP and call centre systems with billing and recording.",
    bullets: [
      "PABX & IP Telephony",
      "VoIP & Conference Systems",
      "Call Center Software",
      "Call Billing & Voice Recording",
    ],
    content: [
      "Communication is the backbone of customer service. Engsoft supplies and installs modern Telephony solutions that keep your teams connected and your customers happy.",
      "Whether you require a traditional PABX system or a modern cloud-based VoIP and IP Telephony setup, we design the infrastructure to fit your scale. We also install boardroom Conference Systems for seamless internal collaboration.",
      "For sales and support teams, our Call Center Software includes advanced Call Billing, Voice Recording, and analytics, allowing you to monitor agent performance, resolve disputes, and ensure high-quality customer interactions.",
    ],
  },
  {
    slug: "pos-hospitality",
    title: "POS, Hotels & Restaurants",
    blurb: "Point of sale and hospitality management for service businesses.",
    bullets: [
      "Restaurant POS",
      "Hotel Management",
      "Stock & Kitchen Management",
      "Loyalty & Reporting",
    ],
    content: [
      "In the fast-paced hospitality industry, speed and accuracy are everything. Engsoft provides Point of Sale (POS) and Hotel Management systems built for restaurants, bars, lodges, and hotels.",
      "Our Restaurant POS handles table management, split billing, and direct integration with Kitchen Management systems, ensuring orders are prepared quickly and accurately. For hotels, our property management software manages reservations, check-ins, and room status.",
      "We also integrate Stock Management to track ingredient usage and reduce shrinkage, alongside Customer Loyalty features that help you retain your best diners and guests.",
    ],
  },
  {
    slug: "weighbridge",
    title: "Weighbridge Software",
    blurb: "Automated weighing, ticketing and reporting for weighbridges.",
    bullets: ["Weighbridge Integration", "Ticketing & Invoicing", "Reporting & Audit Trails"],
    content: [
      "For manufacturing, logistics, and agricultural businesses, manual weighbridge operations are slow and prone to human error or fraud.",
      "Engsoft's Weighbridge Software automates the entire process. It integrates directly with your physical weighbridge hardware to capture accurate weights automatically.",
      "The system instantly generates tickets and invoices, eliminating bottlenecks at the gate. Crucially, it maintains strict Audit Trails, preventing unauthorized adjustments and ensuring complete transparency in your supply chain.",
    ],
  },
  {
    slug: "infrastructure",
    title: "Infrastructure & Power",
    blurb: "HVAC, solar and power backup, plus general supplies.",
    bullets: [
      "HVAC Systems",
      "Solar & Power Backup",
      "ID Card Printers & Fingerprint Readers",
      "General Infrastructural Supplies",
    ],
    content: [
      "Software and security systems require a robust physical foundation. Engsoft provides the supporting infrastructure to keep your business running 24/7.",
      "We supply and install HVAC (Heating, Ventilation, and Air Conditioning) systems to keep your server rooms and offices cool, alongside Solar and Power Backup solutions to protect against grid outages.",
      "Additionally, we are your one-stop shop for General Infrastructural Supplies, including ID Card Printers for staff badging and USB Fingerprint Readers for desktop authentication.",
    ],
  },
  // ---------------------------------------------------------
  // NEW SOLUTIONS ADDED TO MATCH THE GRID ICONS
  // ---------------------------------------------------------
  {
    slug: "call-centers",
    title: "Call Center Software",
    blurb: "Advanced telephony, recording and analytics for customer support.",
    bullets: [
      "Inbound & Outbound Routing",
      "Call Recording & Monitoring",
      "Agent Performance Analytics",
      "IVR (Interactive Voice Response)",
    ],
    content: [
      "Delivering exceptional customer service requires the right tools. Our Call Center Software is designed for teams that handle high volumes of inbound and outbound calls.",
      "We implement intelligent routing and Interactive Voice Response (IVR) systems that direct customers to the right agent instantly, reducing wait times.",
      "Supervisors can monitor live calls, review recordings, and access detailed analytics on agent performance, ensuring your support team operates at peak efficiency.",
    ],
  },
  {
    slug: "asset-tagging",
    title: "Asset Tagging & Management",
    blurb: "Physical tags and software to track your company's fixed assets.",
    bullets: [
      "Barcode & RFID Tags",
      "Anodized Aluminium Tagging",
      "Asset Tracking Software",
      "Depreciation & Audit Reports",
    ],
    content: [
      "Tracking physical assets across multiple locations is a common challenge. We provide a complete solution: the software to track them, and the physical tags to identify them.",
      "We supply durable Anodized Aluminium asset tags, Barcode, and RFID tags that withstand harsh environments.",
      "Coupled with our Asset Tracking Software, you can scan an item and instantly know its purchase date, assigned user, maintenance history, and current depreciation value.",
    ],
  },
  {
    slug: "canteen-management",
    title: "Canteen Management",
    blurb: "Streamline meal ordering, subsidy tracking and payroll deductions.",
    bullets: [
      "Digital Meal Ordering",
      "Staff Subsidy Tracking",
      "Payroll Deductions Integration",
      "Inventory & Stock Control",
    ],
    content: [
      "Managing a staff canteen can be a logistical headache. Our Canteen Management system digitizes the entire process.",
      "Employees can pre-order meals or swipe their biometric ID cards at the canteen. The system automatically tracks their daily allowance or subsidy limits.",
      "At the end of the month, any personal meal purchases are automatically deducted from their payroll, eliminating the need for cash handling and manual reconciliation.",
    ],
  },
  {
    slug: "ticket-helpdesk",
    title: "Ticket & Helpdesk",
    blurb: "Centralized ticketing for IT support, maintenance and facilities.",
    bullets: [
      "Ticket Creation & Assignment",
      "SLA Tracking & Escalation",
      "Knowledge Base Integration",
      "Mobile Support Access",
    ],
    content: [
      "Whether it's an IT issue or a facilities maintenance request, your internal teams need a structured way to handle complaints. Our Ticket & Helpdesk system provides a single portal for all requests.",
      "Users submit tickets, which are automatically routed to the right department. Managers can set Service Level Agreements (SLAs) to ensure issues are resolved within a specific timeframe.",
      "All historical data is stored in a searchable knowledge base, allowing your teams to resolve recurring issues faster.",
    ],
  },
  {
    slug: "field-workforce",
    title: "Field Workforce Management",
    blurb: "GPS tracking and mobile check-ins for off-site employees.",
    bullets: [
      "Mobile GPS Tracking",
      "Geofenced Clocking",
      "Task & Route Assignment",
      "Real-time Reporting",
    ],
    content: [
      "Managing a field workforce (sales reps, drivers, technicians) is difficult without visibility. Our mobile solution allows remote employees to clock in and out using their smartphones.",
      "Using geofencing, the system ensures they are actually at the client site before they clock in. Managers can assign daily tasks and routes and track their progress in real time.",
      "This provides total transparency and allows you to accurately calculate travel time, overtime, and field productivity.",
    ],
  },
  {
    slug: "project-management",
    title: "Project Management",
    blurb: "Plan, track and deliver projects on time and within budget.",
    bullets: [
      "Gantt Charts & Timelines",
      "Task Assignment & Dependencies",
      "Budget & Resource Tracking",
      "Team Collaboration Tools",
    ],
    content: [
      "Delivering projects on time and within budget is critical. Our Project Management software provides a central hub for your project teams.",
      "Use Gantt charts and Kanban boards to map out every phase of a project, assign tasks, and track dependencies.",
      "Keep real-time tabs on project budgets, resource allocation, and timesheets, ensuring that scope creep and budget overruns are caught immediately.",
    ],
  },
  {
    slug: "property-management",
    title: "Property Management",
    blurb: "Manage tenants, leases, rent collection and maintenance.",
    bullets: [
      "Tenant & Lease Tracking",
      "Rent Invoicing & Collection",
      "Maintenance Request Tracking",
      "Financial Reporting",
    ],
    content: [
      "For landlords and property managers, keeping track of leases, rent, and maintenance can be overwhelming. Our Property Management module simplifies everything.",
      "Track lease start and end dates, automatically generate monthly rent invoices, and log maintenance requests.",
      "Owners get a real-time financial dashboard showing occupancy rates, rent collected, and operating expenses, making property portfolio management seamless.",
    ],
  },
  {
    slug: "biometric-locks",
    title: "Biometric Locks",
    blurb: "Keyless entry for server rooms, executive offices and homes.",
    bullets: [
      "Fingerprint Door Locks",
      "PIN & RFID Card Access",
      "Audit Trail Logs",
      "Emergency Key Override",
    ],
    content: [
      "Sometimes full access control systems are overkill. For specific doors (like a server room, safe, or executive office), our standalone Biometric Locks are the perfect solution.",
      "These heavy-duty digital locks replace traditional keys. Access is granted via fingerprint, PIN code, or RFID card.",
      "The locks store an internal log of every time the door was opened and by whom, giving you security without the need for complex wiring.",
    ],
  },
  {
    slug: "barriers-turnstiles",
    title: "Barriers & Turnstiles",
    blurb: "Heavy-duty physical access control for parking and lobbies.",
    bullets: [
      "Boom Barriers & Parking Gates",
      "Tripod & Full-Height Turnstiles",
      "Speed Gates",
      "Vehicle Access Control",
    ],
    content: [
      "Physical barriers ensure that only one person or vehicle passes through at a time, preventing tailgating. We supply and install a wide range of high-quality physical control hardware.",
      "For parking lots, we install automatic Boom Barriers that open via RFID cards or long-range UHF tags.",
      "For building lobbies, we install Tripod Turnstiles, Speed Gates, and Full-Height Turnstiles that integrate with your biometric access control system.",
    ],
  },
  {
    slug: "parking-systems",
    title: "Parking Systems",
    blurb: "Complete automation for entry, exit and space management.",
    bullets: [
      "ANPR (License Plate Recognition)",
      "Ticket & Barcode Dispensers",
      "Parking Guidance Sensors",
      "Payment Kiosks",
    ],
    content: [
      "Maximize your parking revenue and eliminate manual ticketing with our automated Parking Systems.",
      "We install ANPR (Automatic Number Plate Recognition) cameras that allow authorized vehicles to enter and exit without stopping or rolling down their windows.",
      "For commercial malls, our systems include ticket dispensers, payment kiosks, and overhead guidance sensors that direct drivers to empty spaces.",
    ],
  },
];