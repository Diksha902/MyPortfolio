import React from "react";

const experiences = [
  {
    id: 1,
    duration: "07/2023 - 06/2024",
    company: "PDRS Multitrade Private Limited",
    post: "Front-End Developer",
  },
  {
    id: 2,
    duration: "12/2022 - 05/2023",
    company: "DI Solutions",
    post: "Software Development Intern",
  },
  {
    id: 3,
    duration: "05/2022 - 06/2022",
    company: "Netsol IT Solutions Pvt. ltd.",
    post: "Web Development Intern",
  },
];

const ExperienceSection = () => {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-8 p-4">
      {experiences.map(({ id, duration, company, post }) => (
        <div
          key={id}
          className="border border-primary backdrop-blur-md bg-white/10 hover:bg-white/20 
          transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_#66c61c55]
          p-6 rounded-2xl flex flex-col gap-4"
        >
          {/* Top row — icon + title */}
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 flex items-center justify-center 
              bg-primary/20 border border-primary rounded-full text-2xl">
              🧑‍💻
            </span>
            <h3 className="text-lg font-bold text-white leading-tight">{post}</h3>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20" />

          {/* Duration badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs bg-primary/20 border border-primary/50 
              text-primary px-3 py-1 rounded-full font-medium">
              📅 {duration}
            </span>
          </div>

          {/* Company */}
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <span className="text-primary">🏢</span>
            <p className="font-medium">{company}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceSection;