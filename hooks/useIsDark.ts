import { useTheme } from "@/contexts/ThemeContext";
import { useWindowDimensions } from "react-native";

const useIsDark = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme == "dark";
  return false;
};

export default useIsDark;

export const useIsSMDevice = () => {
  const { width } = useWindowDimensions();
  return width < 380;
};

