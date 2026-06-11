
import React, { useEffect, useRef, useState } from "react";

const useCountUp = (end, duration = 2000, isVisible) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return count;
};

const NumberCard = ({ number, title1, title2, isVisible }) => {
  const end = parseInt(number.replace("k", "000"));
  const count = useCountUp(end, 2000, isVisible);

  return (
    <div className="mr-[40px] md:mt-0">
      <div className="flex items-center">
        <h2 className="text-[40px] lg:text-[60px] font-medium text-white">+
          {count}
        </h2>
        <p className="pl-5 leading-[1.3] text-[10px] lg:text-[15px] font-light text-[#ddd] m-0">
          {title1} <br />
          {title2}
        </p>
      </div>
    </div>
  );
};

const NumbersSection = () => {
  const numbers = [
    { id: 1, number: "14",  title1: "Years",     title2: "of Experience" },
    { id: 2, number: "800", title1: "Clients",   title2: "worldwide"     },
    { id: 3, number: "400", title1: "Happy",     title2: "Clients"       },
    { id: 4, number: "10",  title1: "Completed", title2: "Projects"      },
  ];

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <div
      ref={sectionRef}
      className="container max-w-screen-xl mx-auto px-4 z-10 mt-40 grid gap-8 grid-cols-2 xl:grid-cols-4 items-center"
    >
      {numbers.map(({ id, number, title1, title2 }) => (
        <NumberCard
          key={id}
          number={number}
          title1={title1}
          title2={title2}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
};

export default NumbersSection;