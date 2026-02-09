import useIsDark from "@/hooks/useIsDark";
import {
  Platform,
  TouchableNativeFeedback,
  TouchableOpacity,
  View,
} from "react-native";

export const NativeButton = ({ children, ...props }) => {
  const isDark = useIsDark();
  const content = <View>{children}</View>;
  return Platform.OS === "android" && Platform.Version >= 21 ? (
    <TouchableNativeFeedback
      background={TouchableNativeFeedback.Ripple(
        isDark ? "#FEFDF41a" : "#ccc",
        false
      )}
      {...props}
    >
      {content}
    </TouchableNativeFeedback>
  ) : (
    <TouchableOpacity {...props}>{children}</TouchableOpacity>
  );
};
