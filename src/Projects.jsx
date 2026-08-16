import { useContext } from "react";
import { I18nContext } from "./contexts/I18nContext";

function Projects() {
  const { content } = useContext(I18nContext);

  return (
    <section className="bg-white dark:bg-dark-section py-24 transition-colors">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-5xl text-center mb-20 dark:text-dark-text">
          {content.projects.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {content.projects.items.map((project, index) => (
            <div
              key={project.title}
              className={`rounded-3xl p-10 flex flex-col transition-colors ${
                index === 0
                  ? "bg-[#DDEBFF] dark:bg-[#2D3235]"
                  : "bg-[#DDF6F0] dark:bg-[#495351]"
              }`}
            >
              <h3 className="text-3xl mb-6 dark:text-dark-text font-playfair">
                {project.title}
              </h3>

              <p className="text-lg text-gray-700 dark:text-white mb-8 h-40 overflow-hidden">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-12">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="bg-white/80 dark:bg-dark-card/50 px-4 py-1 rounded-full text-sm font-bold dark:text-white"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="flex justify-between font-bold dark:text-white mb-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {content.projects.githubText}
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {content.projects.liveText}
                </a>
              </div>

              <img
                src={project.image}
                alt={project.title}
                className="w-full mt-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
