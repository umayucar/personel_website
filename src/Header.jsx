import { useContext, useEffect } from "react";
import { I18nContext } from "./contexts/I18nContext";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import Settings from "./Settings";

import { sendData } from "./api/api.js";

function Header() {
  const { content } = useContext(I18nContext);

  useEffect(() => {
    sendData(content)
      .then((response) => {
        console.log("API response:", response.data);
      })
      .catch((error) => {
        console.error("API error:", error);
      });
  }, [content]);

  return (
    <header className="relative bg-[#F4F4F4] dark:bg-dark-bg py-10 lg:py-20 transition-colors">
      {/* HEADER DECORATIONS */}

      {/* Üst gri daire */}
      <div className="absolute -top-12 left-[10%] lg:left-[30%] w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gray-300 dark:bg-dark-section z-0 opacity-60 lg:opacity-100" />

      {/* Sağ pembe şekil */}
      <div className="absolute right-0 top-[70%] lg:top-[85%] w-20 lg:w-35 h-10 lg:h-15 rounded-l-full bg-pink-theme z-0" />

      {/* Alttaki gri halka */}
      <div className="absolute -bottom-12 lg:-bottom-15 right-[10%] lg:right-[20%] w-24 h-24 lg:w-30 lg:h-30 rounded-full border-[12px] lg:border-[18px] border-gray-300 dark:border-[#44494C] z-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-30">
        <Settings />

        <div className="mt-12 lg:mt-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <div className="flex-1 w-full max-w-3xl dark:text-dark-text">
            <h3 className="text-xl lg:text-2xl mb-6 lg:mb-8 text-center lg:text-left">
              {content.hero.greeting}
            </h3>

            <h1 className="font-inter text-3xl md:text-4xl lg:text-[45px] leading-tight lg:leading-[64px] tracking-[0.01em] dark:text-dark-text max-w-[700px] text-center lg:text-left">
              <span className="relative inline-block md:whitespace-nowrap">
                {content.hero.titleName}
                <span className="absolute bottom-1 lg:bottom-2 left-0 w-full h-4 lg:h-5 bg-pink-theme -z-10 rounded-sm" />
              </span>{" "}
              <span>{content.hero.title}</span>
              <span className="block">{content.hero.titleEnd}</span>
            </h1>

            <div className="flex justify-center lg:justify-start gap-4 mt-10 lg:mt-12 mb-8 lg:mb-10 text-2xl dark:text-dark-text">
              <a
                href={content.hero.socials?.[1]?.url || "#"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-pink-theme transition-colors"
              >
                <FaLinkedinIn />
              </a>
              <a
                href={content.hero.socials?.[0]?.url || "#"}
                target="_blank"
                rel="noreferrer"
                className="hover:text-pink-theme transition-colors"
              >
                <FaGithub />
              </a>
            </div>

            <p className="text-base lg:text-lg text-gray-600 dark:text-white max-w-2xl text-center lg:text-left leading-relaxed">
              {content.hero.description.first}
              <span className="text-pink-theme">
                {content.hero.description.highlight1}
              </span>
              {content.hero.description.second}
              <span className="text-pink-theme">
                {" "}
                {content.hero.description.highlight2}
              </span>
              {content.hero.description.third}
            </p>

            <p className="mt-6 text-center lg:text-left dark:text-white">
              {content.hero.invite}{" "}
              <a
                href={`mailto:${content.hero.email}`}
                className="text-pink-theme underline font-medium"
              >
                {content.hero.email}
              </a>
            </p>
          </div>

          <div className="relative shrink-0 mb-8 lg:mb-0">
            {/* Arkadaki pembe kutu */}
            <div className="absolute -top-3 -right-3 lg:-top-4 lg:-right-4 w-full h-full bg-pink-theme rounded-3xl -z-10" />
            <img
              src={content.hero.profileImage}
              className="w-64 md:w-80 lg:w-90 h-[300px] lg:h-[380px] object-cover rounded-3xl shadow-xl"
              alt="Profile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
