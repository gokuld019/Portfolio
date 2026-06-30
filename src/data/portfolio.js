// src/data/portfolio.js
// All content sourced from Gokul D's actual resume.

export const profile = {
  name: "Gokul D",
  initials: "GD",
  role: "Full Stack Developer",
  tagline:
    "Building Real Estate Platforms, CRM & HRM Systems, and Business Automation Software",
  location: "Chennai - 600125",
  phone: "+91 7418888923",
  email: "gokuldharmaraj748@gmail.com",
  experienceYears: "2+",
  github: "https://github.com/", // update with real handle if available
  linkedin: "#",
  resumeUrl: "/Gokul-Fullstack-Developer.pdf",
  summary:
    "Full Stack Developer with 2+ years of experience designing, developing, and deploying modern web applications using React.js, Next.js, Node.js, Express.js, MySQL, and REST APIs. Experienced in building Real Estate Management Systems, CRM platforms, HRM solutions, Invoice Management Software, and custom business applications.",
  summaryExtra:
    "Skilled across frontend, backend, database design, and authentication systems — including JWT-based auth, role-based access control, file uploads, email services, and payment gateway integrations. Comfortable owning the full software lifecycle from requirement gathering to VPS deployment, Nginx/SSL configuration, and performance optimization.",
};

export const stats = [
  { label: "Years of Experience", value: "2+" },
  { label: "Business Platforms Built", value: "10+" },
  { label: "Core Stack", value: "Full Stack Developer" },
  { label: "Deployment Ready", value: "VPS / Cloud" },
];

export const skills = [
  {
    category: "Frontend",
    color: "#3654FF",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS", "Bootstrap 5", "Responsive Web Design"],
  },
  {
    category: "Backend",
    color: "#0EA5A4",
    items: ["Node.js", "Express.js", "REST API Development", "API Integration", "Nodemailer", "Multer"],
  },
  {
    category: "CMS & E-Commerce",
    color: "#F59E0B",
    items: ["WordPress", "WooCommerce", "Advanced Custom Fields (ACF)", "Elementor", "Custom Theme Development", "Custom Plugin Development"],
  },
  {
    category: "Database",
    color: "#8B5CF6",
    items: ["MySQL", "MongoDB"],
  },
  {
    category: "Authentication & Security",
    color: "#EF4444",
    items: ["JWT Authentication", "Token-Based Authentication", "Role-Based Access Control"],
  },
  {
    category: "Hosting & Deployment",
    color: "#10B981",
    items: ["Hostinger", "Vercel", "Railway", "VPS Hosting", "Name Server Management"],
  },
  {
    category: "Analytics & SEO",
    color: "#6366F1",
    items: ["Google Analytics (GA4)", "Google Tag Manager", "Google Search Console", "Google Merchant Center", "Technical SEO", "Performance Optimization"],
  },
  {
    category: "Marketing & Integrations",
    color: "#EC4899",
    items: ["WhatsApp API Integration", "Payment Gateway Integration", "Razorpay Integration"],
  },
  {
    category: "Tools & AI",
    color: "#0B0D12",
    items: ["Git", "GitHub", "Postman", "VS Code", "Prompt Engineering", "AI-Assisted Development"],
  },
];

export const experience = [
  {
    company: "Mindcarve Communication",
    role: "Senior Full Stack Developer",
    period: "Jun 2025 – Present",
    points: [
      "Develop and maintain web applications using React.js, Next.js, Node.js, Express.js, and MySQL.",
      "Build responsive interfaces and develop REST APIs that integrate frontend and backend services.",
      "Implement authentication and authorization using JWT and role-based access control.",
      "Work on CRM, HRM, Real Estate Management, and business management applications.",
      "Integrate third-party services such as payment gateways, email services, and WhatsApp APIs.",
      "Deploy and maintain applications on hosting platforms and VPS servers; configure domains and SSL.",
    ],
  },
  {
    company: "Chennai Sunday System",
    role: "Full Stack Developer",
    period: "Feb 2024 – Jun 2025",
    points: [
      "Built and delivered websites using HTML5, CSS3, JavaScript, React.js, Next.js, and Bootstrap.",
      "Developed REST APIs and integrated frontend and backend applications.",
      "Implemented user authentication, role management, and secure data handling.",
      "Worked across database design, application development, testing, and deployment.",
    ],
  },
];

export const projects = [
  {
    name: "Business Automation System",
    category: "Business Automation",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    description:
      "Automated lead management, inventory tracking, and customer tracking, with manager dashboards to monitor employee activity and business operations.",
  },
  {
    name: "Lead Management CRM",
    category: "CRM",
    tech: ["React.js", "Node.js", "MySQL", "REST API"],
    description:
      "CRM platform for lead tracking, customer management, lead assignment, and follow-ups, with role-based access control and automated lead status workflows.",
  },
  {
    name: "HRM & Employee Management System",
    category: "HRM",
    tech: ["React.js", "Node.js", "MySQL"],
    description:
      "Human Resource Management platform covering employee records, attendance tracking, leave management, payroll processing, and reporting modules.",
  },
  {
    name: "Plot Booking Management System",
    category: "Real Estate",
    tech: ["React.js", "Node.js", "MySQL"],
    description:
      "Real estate plot booking application handling customer registration, plot allocation, booking management, payment tracking, and admin dashboards.",
  },
  {
    name: "Healthcare Management System (HMS)",
    category: "Healthcare",
    tech: ["React.js", "Next.js", "MySQL"],
    description:
      "Healthcare platform managing hospital operations, patient records, blood donation, and organ donation services.",
  },
  {
    name: "Hotel Management System",
    category: "Hospitality",
    tech: ["React.js", "Node.js", "MySQL"],
    description:
      "Food ordering and restaurant management platform with menu management, order processing, cart functionality, and restaurant search.",
  },
  {
    name: "E-Commerce Platforms",
    category: "E-Commerce",
    tech: ["React.js", "Node.js", "Razorpay", "REST API"],
    description:
      "Multiple online shopping platforms with product management, shopping cart, order processing, and Razorpay payment gateway integration.",
  },
  {
    name: "Invoice & Billing Management System",
    category: "Business Automation",
    tech: ["React.js", "Node.js", "MySQL"],
    description:
      "Invoice generation and billing software with reporting, customer management, and payment tracking.",
  },
  {
    name: "SaaS Business Applications",
    category: "Business Automation",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    description:
      "Business automation suite spanning lead management, customer management, inventory tracking, and workflow automation with reporting modules.",
  },
];

export const projectCategories = [
  "All",
  "CRM",
  "HRM",
  "Real Estate",
  "Healthcare",
  "Hospitality",
  "E-Commerce",
  "Business Automation",
];

export const services = [
  { title: "Full Stack Development", description: "End-to-end web apps with React.js, Next.js, Node.js, and Express.js." },
  { title: "CRM & HRM Development", description: "Custom CRM and HRM platforms tailored to business workflows." },
  { title: "Real Estate Software", description: "Plot booking, property management, and lead tracking systems." },
  { title: "API Development & Integration", description: "REST APIs, payment gateways, WhatsApp and email integrations." },
  { title: "Authentication Systems", description: "JWT-based auth, token systems, and role-based access control." },
  { title: "WordPress Development", description: "WooCommerce stores, custom themes, and plugin development." },
  { title: "VPS Deployment", description: "Linux/VPS hosting, Nginx, SSL, domains, and performance tuning." },
  { title: "SEO & Analytics", description: "GA4, GTM, Search Console setup, and technical SEO." },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech) in Information Technology",
  school: "Rajalakshmi Institute of Technology, Chennai",
  period: "2016 – 2020",
};

export const languages = ["Tamil", "English"];
