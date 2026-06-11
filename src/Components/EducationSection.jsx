import React from "react";

const education = [
  {
    id: 1,
    duration: "Aug 2024 - Sept 2025",
    school: "Algoma University",
    degree: "Masters in Computer Science",
  },
  {
    id: 2,
    duration: "June 2019 - May 2023",
    school: "Uka Tarsadia University",
    degree: "BTech in Computer Engineering",
  },
  
];

const EducationSection = () => {
  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-8 p-4">
      {education.map(({ id, duration, school, degree }) => (
        <div
          key={id}
          className="border border-primary backdrop-blur-md bg-white/10 hover:bg-white/20
          transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_#66c61c55]
          p-6 rounded-2xl flex flex-col gap-4"
        >
          {/* Top row — icon + degree */}
          <div className="flex items-center gap-3">
            <span className="w-12 h-12 flex items-center justify-center
              bg-primary/20 border border-primary rounded-full text-2xl">
              👩‍🏫
            </span>
            <h3 className="text-lg font-bold text-white leading-tight">{degree}</h3>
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

          {/* School */}
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <span className="text-primary">🏫</span>
            <p className="font-medium">{school}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EducationSection;