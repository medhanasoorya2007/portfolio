import pro1 from "../assets/project1.png"
import pro2 from "../assets/project2.png"

export const projects = [
  {
    id: "p1",
    title: "Expense Tracker",
    description:
      "A full-stack MERN application that helps users manage income and expenses through a secure, intuitive dashboard with insightful analytics.",

    subDescription: [
      "Built using the MERN stack with secure JWT authentication and protected routes.",
      "Users can add, edit, delete, and categorize income and expense transactions.",
      "Interactive charts and financial summaries help users understand their spending habits.",
      "Includes profile management, responsive UI, and Excel export functionality."
    ],

    image: pro1,

    features: [
      "JWT Authentication",
      "Income & Expense Management",
      "Dashboard Analytics",
      "Excel Export",
      "Responsive Design"
    ],

    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Chart.js"
    ],

    github: 'https://github.com/medhanasoorya2007/Expense-tracker',
    live: "https://expenseflow-plus.vercel.app/",
  },

  {
    id: "p2",
    title: "Developer Portfolio",
    description:
      "A modern developer portfolio built with React to showcase my projects, skills, and learning journey through interactive animations and a clean user interface.",

    subDescription: [
      "Designed from scratch with a strong focus on UI/UX and responsiveness.",
      "Features smooth animations powered by Framer Motion.",
      "Built using reusable React components for maintainability.",
      "Highlights projects, skills, education, and contact information."
    ],

    image: pro2,

    features: [
      "Responsive Design",
      "Framer Motion Animations",
      "Interactive UI",
      "Project Showcase"
    ],

    tech: [
      "React",
      "Vite",
      "CSS3",
      "Framer Motion"
    ],

    github: "https://github.com/medhanasoorya2007/portfolio",
    live: "https://medhanasoorya-portfolio.vercel.app/",
  },
];