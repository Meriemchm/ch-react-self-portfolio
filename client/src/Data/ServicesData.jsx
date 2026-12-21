import { CgWebsite } from "react-icons/cg";
import { IoQrCodeOutline } from "react-icons/io5";
import { MdOutlineQueryStats } from "react-icons/md";
import { PiAppWindowLight } from "react-icons/pi";
import portfolioImage from "../assets/Images/service-showcase-site.webp";
import webAppImage from "../assets/Images/service-web-app.webp";
import menuImage from "../assets/Images/service-digital-menu.webp";
import stockImage from "../assets/Images/service-stock-manager.webp";

export const ServicesData = [
  {
    id: 1,
    src: <CgWebsite size={25} />,
    title: "Portfolio / showcase site",
    description:
      "Create portfolio or showcase websites to highlight your projects and skills.",
    image: portfolioImage,
  },
  {
    id: 3,
    src: <PiAppWindowLight size={25} />,
    title: "Web application ",
    description:
      "Develop interactive and high-performance web applications tailored to your needs.",
    image: webAppImage,

  },
  {
    id: 5,
    src: <IoQrCodeOutline size={25} />,
    title: "Digital Menu QR Code",
    description:
      "Design digital menus accessible via QR Code for restaurants and cafes.",
    image: menuImage,

  },
  {
    id: 4,
    src: <MdOutlineQueryStats size={25} />,
    title: "Stock Manager ",
    description:
      "Manage your inventory, products, and sales efficiently with a stock management tool.",
    image: stockImage,
  },
];
