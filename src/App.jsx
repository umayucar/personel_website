import Header from "./Header";
import Skills from "./Skills";
import Profile from "./Profile";
import Projects from "./Projects";
import Footer from "./Footer";

import I18nContextProvider from "./contexts/I18nContext";
import ThemeProvider from "./contexts/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <I18nContextProvider>
        <div className="min-h-screen overflow-hidden bg-white dark:bg-dark-bg transition-colors duration-300">
          <Header />
          <Skills />
          <Profile />
          <Projects />
          <Footer />
        </div>
      </I18nContextProvider>
    </ThemeProvider>
  );
}

export default App;
