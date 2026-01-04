"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";

const { ThemeContext } = require("./ThemeProvider");
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sevedTheme = Cookies.get("theme");
    if (sevedTheme) {
      setTheme(sevedTheme);
      document.documentElement.classList.toggle("dark", sevedTheme === "dark");
    }
  }, [theme]);
  const value = { theme, setTheme, menuOpen, setMenuOpen };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
