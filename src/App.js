import { useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { MotionConfig } from "framer-motion";
import { darkTheme, lightTheme } from "./utils/Themes";
import { OSProvider } from "./components/os/OSContext";
import Desktop from "./components/os/Desktop";

const THEME_KEY = "theme";

const initialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
  } catch {
    // Storage can be blocked; fall through to the system setting
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

function App() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // The choice just won't persist
    }
  };

  return (
    <ThemeProvider theme={theme === "dark" ? darkTheme : lightTheme}>
      <MotionConfig reducedMotion="user">
        <OSProvider toggleTheme={toggleTheme}>
          <Desktop />
        </OSProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
