// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Aftab Ahmad",
  role: "Full-Stack (MERN) Developer",
  location: "Swat, Pakistan",
  phone: "0343-4587797",
  phoneHref: "tel:+923434587797",
  email: "aftabahmad77438@gmail.com",
  github: "https://github.com/aftabahmad77438-tab",
  linkedin: "https://www.linkedin.com/in/aftab-ahmad-9a4aa1412",
  resume: "/Aftab-Ahmad-Resume.pdf",
  summary:
    "Computer Science student (CGPA 3.5) and self-taught full-stack developer who builds and deploys complete MERN applications, including storefronts, admin panels and REST APIs.",
  about: [
    "I'm a Computer Science student at the University of Swat and a self-taught full-stack developer. I build complete MERN applications: the storefront, the admin panel and the REST API behind them.",
    "I'm currently interning as a Full-Stack Web Developer at DecodeLabs and open to work where I can ship production-quality features in a team.",
    "I like owning a project end to end, and I enjoy the debugging that comes with real deployments: CORS, serverless limits and cloud image storage.",
  ],
  status: "Open to work",
};

export const stats = [
  { value: "5", label: "Deployed projects" },
  { value: "3.5", label: "CGPA" },
  { value: "MERN", label: "Core stack" },
];

export const skills = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "HTML5", "CSS3", "SQL", "C++", "Python"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "Mongoose", "MySQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Postman", "Cloudinary", "VS Code", "Vercel"],
  },
];

export const strengths = [
  {
    title: "End-to-end ownership",
    text: "Builds and deploys the storefront, admin panel and backend of a project independently.",
  },
  {
    title: "Debugging and problem solving",
    text: "Resolves real deployment issues such as CORS, serverless limits and cloud image storage.",
  },
  {
    title: "Fast, self-driven learner",
    text: "Self-taught MERN developer who ships complete, working projects.",
  },
];

export const projects = [
  {
    id: "food-delivery",
    title: "Food Delivery Website",
    subtitle: "Tomato: order food online",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    description:
      "A full-stack food ordering app with a separate admin panel, built and deployed end to end.",
    points: [
      "User signup/login, menu browsing, add-to-cart and order placement",
      "Admin panel to add and remove food items, view all orders and update order status",
      "REST APIs with Express and MongoDB; storefront, admin panel and backend deployed on Vercel",
    ],
    live: "https://full-stack-food-delivery-frontend.vercel.app/",
    admin: "https://full-stack-food-delivery-website-ad.vercel.app/",
    github: "https://github.com/aftabahmad77438-tab/-Full-Stack-Food-delivery-website",
    image: "/images/projects/food-delivery.jpg",
    accent: "amber",
  },
  {
    id: "fashion-store",
    title: "E-commerce Fashion Store",
    subtitle: "Online clothing storefront",
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    description:
      "A full-stack fashion store where admin changes show up instantly on the storefront.",
    points: [
      "User signup/login, product listing, add-to-cart and automatic cart total calculation",
      "Separate admin panel to view, add and remove products",
      "REST APIs with Express and Mongoose; product images stored on Cloudinary",
    ],
    live: "https://fashion-store-frontend-topaz.vercel.app/",
    admin: "https://fashion-store-admin-chi.vercel.app/",
    github: "https://github.com/aftabahmad77438-tab/Fashion-store",
    image: "/images/projects/fashion-store.jpg",
    accent: "blue",
  },
  {
    id: "agency",
    title: "Agency AI Website",
    subtitle: "Modern agency landing site",
    tech: ["React", "Bootstrap", "Web3Forms"],
    description:
      "A responsive, modern agency website with a contact form that sends messages directly to email, no custom backend needed.",
    points: [
      "Responsive layout built with React and Bootstrap",
      "Contact form delivers messages straight to email",
    ],
    live: "https://agency-ai-website-7mfu.vercel.app/",
    admin: null,
    github: "https://github.com/aftabahmad77438-tab/agency.ai-website",
    image: "/images/projects/agency.jpg",
    accent: "violet",
  },
];

export const experience = [
  {
    role: "Full-Stack Web Developer Intern",
    org: "DecodeLabs",
    period: "Nov 2026 - Present",
    points: [
      "Completed hands-on full-stack web development tasks and projects using React, Node.js, Express and MongoDB",
      "Built and deployed complete applications with frontend, backend and database layers",
    ],
  },
];

export const education = [
  {
    title: "Bachelor of Science in Computer Science",
    org: "University of Swat",
    period: "Expected 2027",
    note: "CGPA: 3.5",
  },
  {
    title: "Diploma in Information Technology",
    org: "Khyber Computer and Vocational College",
    period: "2024",
    note: "",
  },
];
