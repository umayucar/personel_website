import { useContext } from "react";
import { I18nContext } from "./contexts/I18nContext";

function Skills() {
  const { content } = useContext(I18nContext);

  return (
    <section className="relative bg-white dark:bg-dark-section py-20 lg:py-28 transition-colors">
      <div className="max-w-6xl mx-auto px-8 relative z-20">
        <h2 className="text-4xl lg:text-5xl text-center mb-16 lg:mb-20 dark:text-dark-text">
          {content.skills.title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-8 lg:gap-10 place-items-center">
          {content.skills.items.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center group">
              <div className="w-20 h-20 lg:w-24 lg:h-24 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="mt-4 text-base lg:text-lg text-[#777777] dark:text-dark-text font-medium text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-6 lg:-bottom-8 left-0 w-20 lg:w-32 h-10 lg:h-14 rounded-r-full bg-[#525252] dark:bg-dark-card z-10 transition-colors" />
    </section>
  );
}

export default Skills;
