import { useContext } from "react";
import { I18nContext } from "./contexts/I18nContext";

function Profile() {
  const { content } = useContext(I18nContext);

  return (
    <section className="relative bg-[#F4F4F4] dark:bg-dark-bg py-20 lg:py-28 transition-colors border-t border-gray-100 dark:border-none">
      <div className="absolute -top-10 lg:-top-12 -right-8 lg:-right-12 w-28 h-28 lg:w-36 lg:h-36 rounded-full border-[18px] lg:border-[24px] border-pink-theme dark:border-pink-theme z-10" />

      <div className="max-w-6xl mx-auto px-6 relative z-30">
        <h2 className="text-4xl lg:text-5xl text-center mb-12 lg:mb-20 dark:text-dark-text">
          {content.profile.title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="relative group">
            <div className="absolute top-4 left-4 w-full h-full bg-[#7D7D7D]/20 dark:bg-white/5 rounded-2xl -z-10 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />

            <div className="relative bg-white dark:bg-dark-card p-8 lg:p-10 rounded-2xl shadow-lg border border-gray-100 dark:border-none">
              <h3 className="text-2xl text-pink-theme mb-8">
                {content.profile.basicTitle}
              </h3>

              <div className="space-y-6">
                {content.profile.information.map((item, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-5 gap-2 text-base lg:text-lg"
                  >
                    <span className="col-span-2 dark:text-white">
                      {item.label}
                    </span>
                    <span className="col-span-3 dark:text-white font-light">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl mb-8 dark:text-dark-text relative inline-block self-start lg:self-start">
              <span className="relative z-10">
                {content.profile.aboutTitle}
              </span>
              <span className="absolute -bottom-1 -left-1 w-20 lg:w-24 h-4 bg-[#82BBFF] z-0 rounded-sm" />
            </h3>

            <div className="space-y-6 text-gray-600 dark:text-white text-base lg:text-lg leading-relaxed">
              {content.profile.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
