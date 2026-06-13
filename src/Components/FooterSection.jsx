import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  const sentence = "All rights reserved";
  const letters = sentence.split("");

  const Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <footer className="z-10 text-white border-t-2 border-t-white mt-20">
      <div className="container p-8  md:p-8 flex flex-col md:flex-row justify-between items-center">
        {/* <div className="text-3xl font-bold flex"> LOGO</div> */}
        <img src="/Logo.png" alt="Logo" className="max-w-[250px] h-auto object-contain   h-16 w-auto
        md:h-24
        lg:h-32
        translate-x-0 md:-translate-x-8
        translate-y-0 md:-translate-y-6 " />
        <div className="flex ml-2 ">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              variants={Variants}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`initial-block ${letter === " " ? "mr-4" : "mr-1"}`}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;