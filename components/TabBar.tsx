/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/rules-of-hooks */
import { BlurView } from "expo-blur";
import { router, usePathname } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

// Leaf/Feather icon for Explore tab
const ExploreIcon = ({ color = "#FEFBE6" }: { color?: string }) => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 18 18"
    fill="none"
  >
    <Path
      d="M8.58887 0C10.4145 -1.09381e-05 11.8492 -0.000123852 12.9688 0.150391C14.1158 0.304652 15.0261 0.627695 15.7412 1.34277C16.4561 2.05789 16.7784 2.96819 16.9326 4.11523C17.0831 5.23472 17.083 6.66866 17.083 8.49414V8.58887C17.083 10.4144 17.0831 11.8492 16.9326 12.9688C16.7784 14.1157 16.4563 15.0261 15.7412 15.7412C15.0261 16.4563 14.1157 16.7784 12.9688 16.9326C11.8492 17.0831 10.4144 17.083 8.58887 17.083H8.49414C6.66866 17.083 5.23472 17.0831 4.11523 16.9326C2.96819 16.7784 2.05789 16.4561 1.34277 15.7412C0.627695 15.0261 0.304652 14.1158 0.150391 12.9688C-0.000123844 11.8492 -1.09381e-05 10.4145 0 8.58887V8.49414C-1.09374e-05 6.66868 -9.36019e-05 5.23471 0.150391 4.11523C0.30463 2.96802 0.627608 2.05794 1.34277 1.34277C2.05794 0.627608 2.96802 0.30463 4.11523 0.150391C5.23471 -9.35931e-05 6.66868 -1.09374e-05 8.49414 0H8.58887ZM12.6123 4.4707C12.4174 4.27603 12.0477 4.39945 11.3096 4.64551L8.87598 5.45605C7.61753 5.87554 6.98836 6.08586 6.53711 6.53711C6.08586 6.98836 5.87554 7.61753 5.45605 8.87598L4.64551 11.3096C4.39945 12.0477 4.27603 12.4174 4.4707 12.6123C4.66559 12.8072 5.03514 12.6836 5.77344 12.4375L8.20703 11.627C9.46552 11.2075 10.0946 10.9972 10.5459 10.5459C10.9972 10.0946 11.2075 9.46553 11.627 8.20703L12.4375 5.77344C12.6836 5.03514 12.8072 4.66559 12.6123 4.4707ZM7.95703 7.95117C8.28141 7.62711 8.80751 7.62702 9.13184 7.95117C9.45615 8.27548 9.45595 8.80155 9.13184 9.12598L9.12598 9.13184C8.80155 9.45595 8.27548 9.45615 7.95117 9.13184C7.62702 8.80751 7.62711 8.28141 7.95117 7.95703L7.95703 7.95117Z"
      fill="white"
    />
  </Svg>
);
const ExploreIconOutline = ({ color = "#FEFBE6" }: { color?: string }) => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 18 18"
    fill="none"
  >
    <Path
      d="M9.33513 5.91513L11.7684 5.10404C12.5069 4.85786 12.8762 4.73477 13.0711 4.9297C13.266 5.12462 13.143 5.49389 12.8968 6.23242L12.0857 8.66569C11.6662 9.92418 11.4564 10.5534 11.0052 11.0047C10.5539 11.4559 9.92467 11.6657 8.66618 12.0852L6.23291 12.8963C5.49437 13.1425 5.12511 13.2656 4.93018 13.0706C4.73526 12.8757 4.85835 12.5064 5.10453 11.7679L5.91562 9.33464C6.33512 8.07614 6.54487 7.44689 6.99612 6.99564C7.44738 6.54438 8.07663 6.33463 9.33513 5.91513Z"
      stroke="#FEFBE6"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 9L8.99471 9.00529"
      stroke="#FEFBE6"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M1.08398 9.00016C1.08398 5.26821 1.08398 3.40223 2.24335 2.24287C3.40272 1.0835 5.2687 1.0835 9.00065 1.0835C12.7326 1.0835 14.5986 1.0835 15.7579 2.24287C16.9173 3.40223 16.9173 5.26821 16.9173 9.00016C16.9173 12.7321 16.9173 14.5981 15.7579 15.7575C14.5986 16.9168 12.7326 16.9168 9.00065 16.9168C5.2687 16.9168 3.40272 16.9168 2.24335 15.7575C1.08398 14.5981 1.08398 12.7321 1.08398 9.00016Z"
      stroke="#FEFBE6"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Home icon (outline)
const HomeIconOutline = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      d="M14.1667 16.0417C13.3333 16.6917 12.2333 17.0833 11 17.0833C9.76667 17.0833 8.66667 16.6917 7.83333 16.0417"
      stroke="#FEFBE6"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <Path
      d="M1.83333 12.2083C1.46667 9.81667 1.28333 8.62083 1.73333 7.5625C2.18333 6.50417 3.18333 5.78333 5.18333 4.34167L6.68333 3.26667C9.18333 1.46667 10.4333 0.566666 11 0.566666C11.5667 0.566666 12.8167 1.46667 15.3167 3.26667L16.8167 4.34167C18.8167 5.78333 19.8167 6.50417 20.2667 7.5625C20.7167 8.62083 20.5333 9.81667 20.1667 12.2083L19.8667 14.25C19.35 17.6333 19.0917 19.325 17.8833 20.3292C16.675 21.3333 14.8917 21.3333 11.325 21.3333H10.675C7.10833 21.3333 5.325 21.3333 4.11667 20.3292C2.90833 19.325 2.65 17.6333 2.13333 14.25L1.83333 12.2083Z"
      stroke="#FEFBE6"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </Svg>
);

// Home icon (filled)
const HomeIconFilled = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      d="M11 0.5C11.9 0.5 12.7 0.79 13.55 1.27C14.37 1.73 15.32 2.42 16.52 3.29L18.07 4.41C19.02 5.1 19.79 5.66 20.37 6.17C20.97 6.7 21.42 7.23 21.7 7.89C21.98 8.56 22.05 9.24 22.01 10.03C21.97 10.79 21.83 11.7 21.66 12.84L21.33 14.94C21.08 16.56 20.88 17.85 20.59 18.86C20.29 19.9 19.86 20.73 19.1 21.36C18.34 22 17.44 22.28 16.34 22.41C15.27 22.54 13.92 22.54 12.21 22.54H9.79C8.08 22.54 6.73 22.54 5.66 22.41C4.56 22.28 3.66 22 2.9 21.36C2.14 20.73 1.71 19.9 1.41 18.86C1.12 17.85 0.92 16.56 0.67 14.94L0.34 12.84C0.17 11.7 0.03 10.79 -0.01 10.03C-0.05 9.24 0.02 8.56 0.3 7.89C0.58 7.23 1.03 6.7 1.63 6.17C2.21 5.66 2.98 5.1 3.93 4.41L5.48 3.29C6.68 2.42 7.63 1.73 8.45 1.27C9.3 0.79 10.1 0.5 11 0.5ZM15.01 15.55C14.66 15.1 13.99 15.02 13.54 15.37C12.9 15.86 12.04 16.18 11 16.18C9.96 16.18 9.1 15.86 8.46 15.37C8.01 15.02 7.34 15.1 6.99 15.55C6.64 16 6.72 16.64 7.17 16.99C8.18 17.77 9.49 18.23 11 18.23C12.51 18.23 13.82 17.77 14.83 16.99C15.28 16.64 15.36 16 15.01 15.55Z"
      fill="#FEFBE6"
    />
  </Svg>
);

// Shop icon (outline)
const ShopIconOutline = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      d="M3.66667 15.5833L2.5 8.75C2.3 7.58333 2.2 7 2.5 6.58333C2.8 6.16667 3.36667 6.16667 4.5 6.16667H17.5C18.6333 6.16667 19.2 6.16667 19.5 6.58333C19.8 7 19.7 7.58333 19.5 8.75L18.3333 15.5833C17.9167 18.0833 17.7083 19.3333 16.8667 20.0833C16.025 20.8333 14.8333 20.8333 12.45 20.8333H9.55C7.16667 20.8333 5.975 20.8333 5.13333 20.0833C4.29167 19.3333 4.08333 18.0833 3.66667 15.5833Z"
      stroke="#FEFBE6"
      strokeWidth="1.5"
    />
    <Path
      d="M6.41667 6.16667V5.66667C6.41667 2.81667 8.46667 0.5 11 0.5C13.5333 0.5 15.5833 2.81667 15.5833 5.66667V6.16667"
      stroke="#FEFBE6"
      strokeWidth="1.5"
    />
    <Path d="M3.66667 16.0833H18.3333" stroke="#FEFBE6" strokeWidth="1.5" />
  </Svg>
);

// Shop icon (filled)
const ShopIconFilled = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11 1.33333C8.70833 1.33333 6.83333 3.20833 6.83333 5.5V6C6.83333 6.55 6.38333 7 5.83333 7C5.28333 7 4.83333 6.55 4.83333 6V5.5C4.83333 2.1 7.6 -0.666667 11 -0.666667C14.4 -0.666667 17.1667 2.1 17.1667 5.5V6C17.1667 6.55 16.7167 7 16.1667 7C15.6167 7 15.1667 6.55 15.1667 6V5.5C15.1667 3.20833 13.2917 1.33333 11 1.33333Z"
      fill="#FEFBE6"
    />
    <Path
      d="M2.75 5.33333C2.25 5.33333 1.8 5.33333 1.43333 5.39167C1.01667 5.45833 0.575 5.61667 0.25 6.05C-0.0666667 6.475 -0.125 6.95 -0.108333 7.38333C-0.091667 7.78333 -0.008333 8.28333 0.0833333 8.85L1.13333 15.1833C1.175 15.4417 1.19167 15.5667 1.28333 15.6417C1.375 15.7167 1.5 15.7167 1.75 15.7167H20.25C20.5 15.7167 20.625 15.7167 20.7167 15.6417C20.8083 15.5667 20.825 15.4417 20.8667 15.1833L21.9167 8.85C22.0083 8.28333 22.0917 7.78333 22.1083 7.38333C22.125 6.95 22.0667 6.475 21.75 6.05C21.425 5.61667 20.9833 5.45833 20.5667 5.39167C20.2 5.33333 19.75 5.33333 19.25 5.33333H2.75Z"
      fill="#FEFBE6"
    />
    <Path
      d="M20.1833 18.0833C20.2583 17.7417 20.2917 17.5708 20.2 17.4583C20.1083 17.3458 19.925 17.3458 19.5583 17.3458H2.44167C2.075 17.3458 1.89167 17.3458 1.8 17.4583C1.70833 17.5708 1.74167 17.7417 1.81667 18.0833C1.875 18.3583 1.93333 18.6083 2 18.8417C2.23333 19.6583 2.56667 20.3333 3.15 20.85C3.74167 21.375 4.43333 21.6083 5.25 21.7167C6.025 21.825 6.99167 21.825 8.175 21.825H13.825C15.0083 21.825 15.975 21.825 16.75 21.7167C17.5667 21.6083 18.2583 21.375 18.85 20.85C19.4333 20.3333 19.7667 19.6583 20 18.8417C20.0667 18.6083 20.125 18.3583 20.1833 18.0833Z"
      fill="#FEFBE6"
    />
  </Svg>
);

// Profile icon (outline)
const ProfileIconOutline = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      d="M5.5 14.6667C4.05 15.5417 0.25 17.3333 2.58333 19.5C3.73333 20.5833 5.01667 21.3333 6.63333 21.3333H15.3667C16.9833 21.3333 18.2667 20.5833 19.4167 19.5C21.75 17.3333 17.95 15.5417 16.5 14.6667C13.1333 12.6333 8.86667 12.6333 5.5 14.6667Z"
      stroke="#FEFBE6"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.5833 5.91667C15.5833 8.45 13.5333 10.5 11 10.5C8.46667 10.5 6.41667 8.45 6.41667 5.91667C6.41667 3.38333 8.46667 1.33333 11 1.33333C13.5333 1.33333 15.5833 3.38333 15.5833 5.91667Z"
      stroke="#FEFBE6"
      strokeWidth="1.5"
    />
  </Svg>
);

// Profile icon (filled)
const ProfileIconFilled = () => (
  <Svg width="20" height="20" viewBox="0 0 22 22" fill="none">
    <Path
      d="M5.5 14.6667C4.05 15.5417 0.25 17.3333 2.58333 19.5C3.73333 20.5833 5.01667 21.3333 6.63333 21.3333H15.3667C16.9833 21.3333 18.2667 20.5833 19.4167 19.5C21.75 17.3333 17.95 15.5417 16.5 14.6667C13.1333 12.6333 8.86667 12.6333 5.5 14.6667Z"
      fill="#FEFBE6"
    />
    <Path
      d="M15.5833 5.91667C15.5833 8.45 13.5333 10.5 11 10.5C8.46667 10.5 6.41667 8.45 6.41667 5.91667C6.41667 3.38333 8.46667 1.33333 11 1.33333C13.5333 1.33333 15.5833 3.38333 15.5833 5.91667Z"
      fill="#FEFBE6"
    />
  </Svg>
);

const AnimatedTabBar = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const animatedValue = useSharedValue<number>(0);
  const path = usePathname();

  const tabs = [
    { id: 0, name: "Feed", route: "/player/(tabs)" },
    { id: 1, name: "Explore", route: "/player/(tabs)/explore" },
    { id: 2, name: "Shop", route: "/player/(tabs)/shop" },
    { id: 3, name: "Profile", route: "/player/(tabs)/account" },
  ];

  const inputRange = tabs.map((t) => t.id);
  const LABEL_MAX_WIDTH = 65;

  const handleTabPress = (tabId: number, route?: string) => {
    route && router.push(route as any);
    setActiveTab(tabId);
    animatedValue.value = withSpring(tabId, {
      damping: 20,
      stiffness: 200,
    });
  };

  const getTabStyle = (tabId: number) => {
    return useAnimatedStyle(() => {
      const width = interpolate(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? 115 : 48)),
      );

      const backgroundColor = interpolateColor(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? "#245550" : "transparent")),
      );

      return {
        width,
        backgroundColor,
      };
    });
  };

  const getTextStyle = (tabId: number) => {
    return useAnimatedStyle(() => {
      const opacity = interpolate(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? 1 : 0)),
      );

      const translateX = interpolate(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? 0 : -10)),
      );

      return {
        opacity,
        transform: [{ translateX }],
      };
    });
  };

  const getLabelContainerStyle = (tabId: number) => {
    return useAnimatedStyle(() => {
      const width = interpolate(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? LABEL_MAX_WIDTH : 0)),
      );

      const marginLeft = interpolate(
        animatedValue.value,
        inputRange,
        inputRange.map((i) => (i === tabId ? 8 : 0)),
      );

      return {
        width,
        marginLeft,
      };
    });
  };

  useEffect(() => {
    const newValue =
      path === "/player/explore"
        ? 1
        : path === "/player/shop"
          ? 2
          : path === "/player/account"
            ? 3
            : 0;

    setActiveTab(newValue);
    animatedValue.value = withTiming(newValue, {
      duration: 300,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });
  }, [path]);

  const renderIcon = (tabId: number, isActive: boolean) => {
    switch (tabId) {
      case 0:
        return isActive ? <HomeIconFilled /> : <HomeIconOutline />;
      case 1:
        return isActive ? <ExploreIcon /> : <ExploreIconOutline />;
      case 2:
        return isActive ? <ShopIconFilled /> : <ShopIconOutline />;
      case 3:
        return isActive ? <ProfileIconFilled /> : <ProfileIconOutline />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Outer shadow container */}
      <View style={styles.shadowContainer}>
        {/* Tab container with glass effect */}
        <View style={styles.tabContainer}>
          {/* Glass morphism background */}
          <BlurView
            pointerEvents="none"
            experimentalBlurMethod="dimezisBlurView"
            intensity={50}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          />

          {/* Tab items */}
          <View style={styles.tabsWrapper}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                onPress={() => handleTabPress(tab.id, tab.route)}
                activeOpacity={0.8}
              >
                {/* <View style={{ backgroundColor: '#fff', padding: 4, overflow }}> */}
                <Animated.View style={[styles.tab, getTabStyle(tab.id)]}>
                  <View style={styles.tabContent}>
                    {/* Icon */}
                    <View style={styles.iconContainer}>
                      {renderIcon(tab.id, activeTab === tab.id)}
                    </View>

                    {/* Label (only shown for active tab) */}
                    <Animated.View
                      style={[
                        styles.labelContainer,
                        getLabelContainerStyle(tab.id),
                      ]}
                    >
                      <Animated.Text
                        style={[styles.tabText, getTextStyle(tab.id)]}
                        numberOfLines={1}
                      >
                        {tab.name}
                      </Animated.Text>
                    </Animated.View>
                  </View>
                </Animated.View>
                {/* </View> */}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 12,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },
  shadowContainer: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.32,
    shadowRadius: 32,
    elevation: 32,
  },
  tabContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    flexDirection: "row",
    borderRadius: 100,
    overflow: "hidden",
    height: 60,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  tabsWrapper: {
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  tab: {
    height: 44,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 2,
    paddingHorizontal: 14,
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
    justifyContent: "space-between",
  },
  iconContainer: {
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  labelContainer: {
    overflow: "hidden",
    height: 22,
    justifyContent: "center",
  },
  tabText: {
    color: "#FEFBE6",
    fontSize: 15,
    fontWeight: "600",
    fontFamily: Platform.OS === "ios" ? "System" : "RCMedium",
    letterSpacing: 0.3,
  },
});

export default AnimatedTabBar;
