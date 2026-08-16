import { useContext } from "react";
import { I18nContext } from "./contexts/I18nContext";

function Footer() {
  const { content } = useContext(I18nContext);

  return (
    <footer className="bg-white dark:bg-dark-section py-24 transition-colors">
      <div className="max-w-6xl mx-auto px-8 flex flex-col lg:flex-row justify-center items-center gap-16 lg:gap-32">
        <h2 className="text-4xl lg:text-5xl max-w-lg text-black dark:text-white text-center lg:text-left leading-tight isolate">
          {content.footer.titleStart}
          <span className="relative inline-block px-1">
            {content.footer.titleHighlight}
            <span className="absolute bottom-1 left-0 w-full h-[12px] lg:h-[14px] bg-[#82BBFF] -z-10 rounded-sm" />
          </span>
          {content.footer.titleEnd}
        </h2>

        <div className="flex flex-col gap-3 text-xl lg:text-2xl text-left min-w-[200px]">
          {content.footer.links.map((link) => {
            const name = link.name.toLowerCase();

            let colorClass = "text-black dark:text-white";

            if (name.includes("github")) {
              colorClass = "text-[#1769FF] dark:text-[#82B1FF]";
            } else if (name.includes("linkedin")) {
              colorClass = "text-[#0077B5]";
            } else if (name.includes("email") || name.includes("e-posta")) {
              colorClass = "text-[#AF0C48] dark:text-[#EA2678]";
            }

            return (
              <a
                key={link.name}
                href={link.url}
                className={`${colorClass} hover:opacity-80 transition-all`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
