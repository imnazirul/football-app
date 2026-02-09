import ThemeProvider from "@/contexts/ThemeContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    RCRegular: require("@/assets/fonts/static/RadioCanadaBig-Regular.ttf"),
    RCMedium: require("@/assets/fonts/static/RadioCanadaBig-Medium.ttf"),
    RCSemibold: require("@/assets/fonts/static/RadioCanadaBig-SemiBold.ttf"),
    RCBold: require("@/assets/fonts/static/RadioCanadaBig-Bold.ttf"),
    // RCLight: require("@/assets/fonts/static/RadioCanadaBig-Light.ttf"),
    // BGExtraLight: require("@/assets/fonts/static/BricolageGrotesque-ExtraLight.ttf"),
    // BGExtraBold: require("@/assets/fonts/static/BricolageGrotesque-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <GestureHandlerRootView style={{ flex: 1, overflow: "hidden" }}>
          <Stack initialRouteName="index">
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="auth" options={{ headerShown: false }} />
            <Stack.Screen
              name="onboarding"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="profile" options={{ headerShown: false }} />
            <Stack.Screen name="shop" options={{ headerShown: false }} />
            <Stack.Screen name="coach" options={{ headerShown: false }} />
            <Stack.Screen name="player" options={{ headerShown: false }} />
            <Stack.Screen
              name="selector"
              options={{ headerShown: false }}
            />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
        </GestureHandlerRootView>
      </SafeAreaView>
    </ThemeProvider>
  );
}
