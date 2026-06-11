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
export const description = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor tempora voluptatibus, error placeat deleniti ad itaque suscipit sint omnis accusantium ab eaque distinctio quas. Amet odio harum doloremque et voluptatibus." .split("");
export const name = "Hello , I'm ".split("");
export const personeName = "Diksha Patel".split("");

//Services Section variables

export const services =[
  {
    id:1,
    title:"Ui/Ux Design",
    src: "https://img.icons8.com/?size=100&id=7UppuczBBxEu&format=png&color=40C057",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor tempora voluptatibus, error placeat deleniti ad itaque suscipit sint omnis accusantium ab eaque distinctio quas. Amet odio harum doloremque et voluptatibus."
  },
  {
    id:2,
    title:"Angular Development",
    src: "https://img.icons8.com/?size=100&id=DzQFf09l3D1p&format=png&color=40C057",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor tempora voluptatibus, error placeat deleniti ad itaque suscipit sint omnis accusantium ab eaque distinctio quas. Amet odio harum doloremque et voluptatibus."
  },
  {
    id:3,
    title:"Web development",
    src: "https://img.icons8.com/?size=100&id=OTlhcalmkiBX&format=png&color=40C057",
    description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor tempora voluptatibus, error placeat deleniti ad itaque suscipit sint omnis accusantium ab eaque distinctio quas. Amet odio harum doloremque et voluptatibus."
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

