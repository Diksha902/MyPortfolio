import { delay, stagger } from "framer-motion";
import { clipPath, title } from "framer-motion/client";
import { transition } from "three/examples/jsm/tsl/display/TransitionNode.js";
import { velocity } from "three/tsl";

//NavBar section variables
export const sidebarVariants = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2,
    },
  }),

  closed: {
    clipPath: "circle(30px at 40px 40px)",
    transition: {
      delay: 0.5,
      type: "spring",
      stiffness: 200,
      damping: 40,
    },
  },
};

export const menuItemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
      duration: 0.1,
    },
  },

  closed: {
    y: 30,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

export const navItems = [
    {id:1,title:"Services", href:"#services"},
    {id:2,title:"Why hire me", href:"#WhyMe"},
    {id:3,title:"Projects", href:"#projects"},
    {id:4,title:"Contact Me", href:"#contact"}

];

export const navVariants ={
    open : {
        transition:{ staggerChildren : 0.07 , delayChildren:0.2},
    },
    closed : {
        transition:{ staggerChildren : 0.05 , delayChildren:-1},
    }
};

//Hero section Variable
export const randomNumberBetween = (min, max)=> {
  return Math.floor(Math.random()*(max-min + 1) +min);
};

export const role = "FULLSTACK DEVEPLOPER" .split("");
export const description = "Software Developer with experience in developing and maintaining web applications using Angular, JavaScript, React, and related technologies. Experienced in collaborating with cross-functional teams, improving application performance, and delivering user-focused solutions in professional environments. In addition to web development, has hands-on experience in machine learning, computer vision, and deep learning projects, including object detection, image processing, and predictive analytics. Adaptable to new technologies and committed to building scalable, efficient, and high-quality software solutions that address real-world business needs." .split("");
export const name = "Hello , I'm ".split("");
export const personeName = "Diksha Patel".split("");

//Services Section variables

export const services =[
  {
    id:1,
    title:"Frontend Developer",
    src: "https://img.icons8.com/?size=100&id=7UppuczBBxEu&format=png&color=40C057",
    description:"Develop responsive, accessible, and user-centric web applications using Angular, React, JavaScript, HTML, CSS, and Bootstrap. Focused on creating intuitive interfaces, optimizing performance, and delivering seamless user experiences across modern web platforms.",

  },
  {
    id:2,
    title:"Angular Development",
    src: "https://img.icons8.com/?size=100&id=DzQFf09l3D1p&format=png&color=40C057",
    description:"Develop scalable and maintainable Angular applications with a focus on performance, code quality, and user experience. Utilize Angular's features to build robust single-page applications that meet modern web standards."
  },
  {
    id:3,
    title:"AI & Machine Learning",
    src: "https://img.icons8.com/?size=100&id=OTlhcalmkiBX&format=png&color=40C057",
    description:"Develop intelligent solutions using Machine Learning, Deep Learning, and Computer Vision techniques. Hands-on experience with image processing, object detection, sentiment analysis, and predictive modeling using Python, PyTorch, and TensorFlow.."
  }
];

export const Variants ={
  offscreen :{
    opacity:0,
    y:-100
  },
  onscreen:{
    opacity:1,
    y:0,
    transition:{
      type:"spring",
      duration:1
    }
  }
};

export const WhyMeTabs =[
  {label:"Experience"},
  {label:"Education"},
  {label: "Skills"}
];

//Contact Section Variables

export const contactText1 ="Let's make your brand brilliant !".split(" ");

