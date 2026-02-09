import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useState, useContext, useEffect } from "react";
import { useColorScheme } from "react-native";

const ThemeContext = createContext(null);

export default function ThemeProvider({ children }) {
  const systemScheme = useColorScheme(); // system default
  const [theme, setTheme] = useState(systemScheme); // user override

  const toggleTheme = async (m?: "light" | "dark") => {
    setTheme((prev) => (m ? m : prev === "dark" ? "light" : "dark"));
    try {
      await AsyncStorage.setItem('app_theme_mode', m);
    } catch {}
  };
  // load persisted preference
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem("app_theme_mode");
        if (saved === "light" || saved === "dark") {
          setTheme(saved);
        }
      } catch {}
    })();
  }, []);

  return React.createElement(
    ThemeContext.Provider,
    { value: { theme, toggleTheme } },
    children
  );
}
export function useTheme() {
  return useContext(ThemeContext);
}
