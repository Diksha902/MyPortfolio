import React from "react";

const SkillsSection = () => {
  const skills = [
    { id: 1, name: "React",      icon: "https://img.icons8.com/?size=100&id=asWSSTBrDlTW&format=png&color=000000" },
    { id: 2, name: "Vue.js",   icon: "https://img.icons8.com/?size=100&id=rY6agKizO9eb&format=png&color=000000" },
    { id: 3, name: "Angular",  icon: "https://img.icons8.com/?size=100&id=71257&format=png&color=000000" },
    { id: 4, name: "JavaScript", icon: "https://img.icons8.com/?size=100&id=108784&format=png&color=000000" },
    { id: 5, name: "TailwindCss",     icon: "https://img.icons8.com/?size=100&id=CIAZz2CYc6Kc&format=png&color=000000" },
    { id: 6, name: "TypeScript", icon: "https://img.icons8.com/?size=100&id=EAUyKy3IwmqM&format=png&color=000000" },
    { id: 7, name: "Python",     icon: "https://img.icons8.com/?size=100&id=13441&format=png&color=000000" },
    { id: 8, name: "Node.js",    icon: "https://img.icons8.com/?size=100&id=hsPbhkOH4FMe&format=png&color=000000" },
    { id: 9, name: "MySQL",    icon: "https://img.icons8.com/?size=100&id=UFXRpPFebwa2&format=png&color=000000" },
    { id: 10, name: "Bootstrap",       icon: "https://img.icons8.com/?size=100&id=vATPcylxkCB7&format=png&color=000000" },
  ];

  return (
    <section className="p-4 mt-8">
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map(({ id, name, icon }) => (
          <div
            key={id}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div
              className="border border-primary backdrop-blur-md bg-white/10 
              hover:bg-primary/20 hover:shadow-[0_0_20px_#66c61c55]
              transition-all duration-300 hover:scale-110
              w-20 h-20 flex items-center justify-center rounded-2xl"
            >
              <img src={icon} alt={name} className="w-12 h-12 object-contain" />
            </div>
            <span className="text-white/70 text-xs group-hover:text-primary 
              transition-colors duration-300 font-medium">
              {name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;