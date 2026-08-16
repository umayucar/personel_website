import { useContext } from "react";
import { I18nContext } from "./contexts/I18nContext";
import { ThemeContext } from "./contexts/ThemeContext";

function Settings() {
  const { language, setLanguage } = useContext(I18nContext);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  const changeLanguage = () => {
    setLanguage(language === "EN" ? "TR" : "EN");
  };

  return (
    <div className="flex justify-end items-center gap-4 text-[13px] font-bold tracking-widest py-6">
      {/* Dark Mode */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
          className={`relative w-12 h-6 rounded-full cursor-pointer transition-all duration-300 ${
            darkMode ? "bg-[#3A3A3A]" : "bg-pink-theme"
          }`}
        >
          <span
            className={`absolute top-1 left-1 w-4 h-4 bg-[#FFE810] rounded-full transition-transform duration-300 ${
              darkMode ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>

        <span className="text-[#777777] dark:text-[#D9D9D9]">
          {darkMode ? "LIGHT MODE" : "DARK MODE"}
        </span>
      </div>

      <span className="text-[#777777] dark:text-[#D9D9D9]">|</span>

      {/* Language */}
      <button
        type="button"
        onClick={changeLanguage}
        className="text-pink-theme cursor-pointer hover:opacity-80 transition-opacity"
      >
        {language === "EN" ? "TÜRKÇE'YE GEÇ" : "SWITCH TO ENGLISH"}
      </button>
    </div>
  );
}

export default Settings;
