// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Aftab Ahmad",
  role: "Full-Stack (MERN) Developer",
  tagline: "I build and deploy complete web apps: storefronts, admin panels and REST APIs.",
  summary:
    "Computer Science student (CGPA 3.5) and self-taught full-stack developer who builds and deploys complete MERN applications, including storefronts, admin panels and REST APIs. Currently interning as a Full-Stack Web Developer and seeking an internship to build production-quality features in a team.",
  location: "Swat, Pakistan",
  email: "aftabahmad77438@gmail.com",
  phone: "0343-4587797",
  phoneHref: "+923434587797",
  github: "https://github.com/aftabahmad77438-tab",
  linkedin: "", // TODO: paste your LinkedIn URL, e.g. https://www.linkedin.com/in/your-name
  fiverr: "", // TODO: optional, paste your Fiverr profile URL
  resume: "/Aftab-Ahmad-Resume.pdf",
};

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "HTML5", "CSS3", "SQL", "C++", "Python"] },
  { group: "Frontend", items: ["React.js", "Bootstrap", "Responsive Design"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"] },
  { group: "Databases", items: ["MongoDB", "Mongoose", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Cloudinary", "VS Code", "Vercel"] },
];

export const projects = [
  {
    id: "fashion-store",
    title: "E-commerce Fashion Store",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    points: [
      "Full-stack fashion store with signup/login, product listing, add-to-cart and automatic cart total calculation.",
      "Separate admin panel to view, add and remove products; changes reflect instantly on the storefront.",
      "REST APIs with Express and MongoDB (Mongoose); product images stored on Cloudinary.",
    ],
    live: "https://fashion-store-frontend-topaz.vercel.app/",
    admin: "https://fashion-store-admin-chi.vercel.app/",
    github: "", // TODO: repo URL
    image: "", // optional, e.g. "/images/fashion-store.png"
    featured: true,
  },
  {
    id: "food-delivery",
    title: "Food Delivery Website (Tomato)",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    points: [
      "Full-stack food ordering app with signup/login, menu browsing, add-to-cart and order placement.",
      "Admin panel to add and remove food items, view all orders and update order status.",
      "REST APIs with Express and MongoDB; storefront, admin panel and backend deployed on Vercel.",
    ],
    live: "https://full-stack-food-delivery-frontend.vercel.app/",
    admin: "https://full-stack-food-delivery-website-ad.vercel.app/",
    github: "", // TODO: repo URL
    image: "",
    featured: true,
  },
  {
    id: "agency-ai",
    title: "Agency AI Website",
    stack: ["React", "Bootstrap", "Web3Forms"],
    points: [
      "Responsive, modern agency website.",
      "Contact form that sends messages directly to email without a custom backend.",
    ],
    live: "https://agency-ai-website-7mfu.vercel.app/",
    admin: "",
    github: "", // TODO: repo URL
    image: "",
    featured: true,
  },
];

export const experience = [
  {
    title: "Full-Stack Web Developer Intern",
    org: "DecodeLabs",
    period: "Nov 2026 - Present",
    points: [
      "Completed hands-on full-stack web development tasks and projects using React, Node.js, Express and MongoDB.",
      "Built and deployed complete applications with frontend, backend and database layers.",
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
