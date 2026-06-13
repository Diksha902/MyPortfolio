import React, { Suspense, lazy } from "react";
import LoadingSpinner from "./Components/LoadingSpinner";
import ThreeBackground from "./Components/ThreeBackground";

const NavBar = lazy(()=> import("./Components/NavBar"))
const Hero = lazy(()=> import("./Components/HeroSection"))
// const NumbersSection = lazy(()=> import("./Components/NumbersSection"))
const ServicesSection = lazy(()=> import("./Components/ServicesSection"))
const WhyMe = lazy(()=> import("./Components/WhyMe"))
const ProjectSection = lazy(()=> import("./Components/ProjectSection"))
const ContactSection = lazy(()=> import("./Components/ContactSection"))
const Footer = lazy(()=> import("./Components/FooterSection"))
const ButtonToTop = lazy(()=> import("./Components/ButtonToTop"))

export default function App() {
  return (
    <div className="bg-black min-h-screen" >
      
      <ThreeBackground/>
      <div className="relative z-10">
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-screen">
              <LoadingSpinner />
            </div>
            
          }
        >
        <NavBar/>
        <Hero/>
        {/* <NumbersSection/> */}
        <ServicesSection/>
        <WhyMe/>
        <ProjectSection/>
        <ContactSection/>
        <Footer/>
        <ButtonToTop/>
        </Suspense>
      </div>
    </div>
  );
}


