import { createContext } from "react";
import { data } from "../data/data";
import useLocalStorage from "../hooks/useLocalStorage";

export const I18nContext = createContext();

function I18nContextProvider({ children }) {
  const [language, setLanguage] = useLocalStorage("language", "EN");

  const content = data[language];

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        content,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export default I18nContextProvider;
