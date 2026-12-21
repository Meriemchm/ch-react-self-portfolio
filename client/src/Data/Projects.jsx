import rameem from "../assets/Images/rameem.webp";
import rameemDash from "../assets/Images/rameem-dash.webp";
import rameemHistoryDash from "../assets/Images/rameem-history-dash.webp";
import bookTracker from "../assets/Images/book-tracker.webp";
import AdminDashLight from "../assets/Images/admin-dash-light.webp";
import AdminDash from "../assets/Images/admin-dash.webp";
import HomeStore from "../assets/Images/home-store-page.webp";
import DentalClinic from "../assets/Images/dental_clinic_1.webp";
import DentalClinic_2 from "../assets/Images/dental_clinic_2.webp";
import portfolio_1 from "../assets/Images/ad-1.webp";
import portfolio_2 from "../assets/Images/ad-2.webp";
import Flexflow from "../assets/Images/flexflow.webp";
import Flexflow_2 from "../assets/Images/flexflow_2.webp";
import AiStudio from "../assets/Images/ai-studio.webp";
import AiStudio_2 from "../assets/Images/ai-studio-2.webp";
import pygmalion_1 from "../assets/Images/pygmalion-1.webp";
import pygmalion_2 from "../assets/Images/pygmalion-2.webp";
import thegoodspot_1 from "../assets/Images/thegoodspot-1.webp";
import thegoodspot_2 from "../assets/Images/thegoodspot-2.webp";
import thegoodspot_3 from "../assets/Images/thegoodspot-3.webp";
import yashome_1 from "../assets/Images/yashome-1.webp";
import yashome_2 from "../assets/Images/yashome-2.webp";
import yashome_3 from "../assets/Images/yashome-3.webp";
import yashome_4 from "../assets/Images/yashome-4.webp";
import yashome_5 from "../assets/Images/yashome-5.webp";
import yashome_6 from "../assets/Images/yashome-6.webp";
import riff_1 from "../assets/Images/riff-promotion-1.webp";
import riff_2 from "../assets/Images/riff-promotion-2.webp";

export const Projects = [
  {
    id: 1,
    src: [DentalClinic, DentalClinic_2],
    title: "dental clinic",
    description:
      "Welcome to the Dental Clinic website, a modern and responsive platform designed to showcase dental services, connect with patients easily through an integrated contact system using EmailJS, and manage appointments efficiently via the Google Calendar API.",
    techs: ["Next js", "Tailwind css", "Email js", "Google API"],
    category: "Frontend and API integration",
    hcode: "https://github.com/Meriemchm/chm_dental_clinic_website",
    hdemo: "https://chm-dental-clinic-website.vercel.app",
  },
  {
    id: 2,
    src: [AdminDash, AdminDashLight, HomeStore],
    title: "e-commerce",
    description:
      "I developed a full-stack e-commerce platform with Next.js, featuring two sides: an Admin Dashboard for managing products, inventory, and orders, and a Storefront for customers to browse and purchase items. The database layer runs on MySQL containerized with Docker, making the development environment portable, consistent, and easy to deploy.",
    techs: ["Next.js", "MySQL", "Prisma ORM", "Docker"],
    category: "Full-stack e-commerce",
    featured: true,
    hcode: "",
    hdemo: "",
    subRepos: [
      {
        label: "Dashboard",
        link: "https://github.com/Meriemchm/chm_admin_e-commerce_website",
      },
      {
        label: "Store",
        link: "https://github.com/Meriemchm/chm_e-commerce_store_website",
      },
    ],
  },
  {
    id: 3,
    src: [rameem, rameemDash, rameemHistoryDash],
    title: "rameem",
    description:
      "Welcome to the Psychologists Website, a client project where I contributed mainly to the frontend interface and user interaction, while also setting up the API integration. The platform features a dual-dashboard system: one for patients to book appointments and another for doctors to manage them.",
    techs: ["React", "Tailwind CSS", "Express"],
    category: "Client project, frontend and API",
    hcode: "https://github.com/Meriemchm/chm_psychology_react_website",
    hdemo: "https://rameemm.netlify.app",
  },
  {
    id: 4,
    src: [Flexflow, Flexflow_2],
    title: "flexflow",
    description:
      "A calming and modern yoga website designed to promote balance, mindfulness, and well-being. The layout is intuitive, the visuals are serene, and inner harmony.",
    techs: ["Next.js", "Tailwind CSS"],
    category: "Frontend",
    hcode: "https://github.com/Meriemchm/chm_yoga_website",
    hdemo: "https://flexxflow.vercel.app",
  },
  {
    id: 5,
    src: [bookTracker],
    title: "book tracker API",
    description:
      "A flexible and reusable backend for a Book Tracking and Note Sharing App, where users can create accounts, track their books, write notes, and choose whether to make their notes private or public to share with others.",
    techs: ["Express.js", "Prisma ORM", "PostgreSQL", "Docker"],
    category: "Backend REST API",
    hcode: "",
    hdemo: "",
    subRepos: [
      {
        label: "Backend API",
        link: "https://github.com/Meriemchm/chm_book_tracker_backend",
      },
    ],
  },
  {
    id: 6,
    src: [portfolio_1, portfolio_2],
    title: "A. D | Portfolio",
    description:
      "An interactive portfolio for a photographer, featuring smooth animations, custom scrolling, and modern navigation for an immersive user experience.",
    techs: ["Next.js", "Tailwind CSS", "Gsap", "Framer Motion", "Lenis scroll"],
    category: "Frontend and motion",
    hcode: "https://github.com/Meriemchm/chm_portfolio_showcase_photographer",
    hdemo: "https://adportfolio-two.vercel.app",
  },
    {
    id: 7,
    src: [AiStudio, AiStudio_2],
    title: "AI. Studio",
    description:
      "I design and build immersive digital experiences where technology, creativity, and interaction converge. Through modern web technologies and 3D-driven interfaces.",
    techs: ["Next.js", "Tailwind CSS", "Gsap", "Framer Motion", "Lenis scroll"],
    category: "Frontend and motion",
    hcode: "https://github.com/Meriemchm/chm_3d_interactive_next.js_website",
    hdemo: "https://chm-3d-interactive-next-js-website.vercel.app",
  },
  {
    id: 8,
    src: [pygmalion_1, pygmalion_2],
    title: "Pygmalion Agency",
    description:
      "A modern and elegant website built for Pygmalion Agency, a creative marketing and communication agency based in Belgium. The platform showcases their complete range of services—including digital strategy, content creation, artistic direction, and high-impact video production—with a clean, responsive layout and dynamic visual presentation.",
    techs: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    category: "Client website",
    featured: true,
    hcode: "",
    hdemo: "https://www.pygmalionagency.be",
  },
  {
    id: 9,
    src: [thegoodspot_1, thegoodspot_2, thegoodspot_3],
    title: "The Good Spot",
    description:
      "The Good Spot, a coliving residence in Nanterre near Paris, needed a showcase website that makes it easy to get in touch. I designed and built it, with a 3D virtual tour, a contact page where future residents can apply and a direct WhatsApp link, then put it online on Hostinger. The client received a complete, working website.",
    techs: ["Next.js", "Tailwind CSS", "Matterport 3D", "Framer Motion"],
    category: "Client website",
    featured: true,
    hcode: "",
    hdemo: "https://www.thegoodspot.co/fr",
  },
  {
    id: 10,
    src: [yashome_1, yashome_2, yashome_3, yashome_4, yashome_5, yashome_6],
    title: "YasHome",
    description:
      "A real estate platform for Algeria where visitors search properties for sale or rent, explore new residential developments city by city, and publish their own listings from an account. I worked across the full stack: the Next.js interface, the NestJS API, the SQL database and its migrations, and the Docker deployment.",
    techs: ["Next.js", "NestJS", "SQL migrations", "Docker", "Tailwind CSS", "Redux Toolkit", "Zod"],
    category: "Full-stack real estate platform",
    featured: true,
    hcode: "",
    hdemo: "https://yas-home.com",
  },
  {
    id: 12,
    src: [riff_1, riff_2],
    title: "Riff Promotion",
    description:
      "A showcase website for Riff Promotion, a property developer in Oran. It presents each residence, such as Al Amwaj and Maqam Al Safwa, on its own page with the project's details and construction status.",
    techs: ["Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
    category: "Client website",
    featured: true,
    hcode: "",
    hdemo: "https://www.riffpromotion.com",
  },
];
