import useIsDark from "@/hooks/useIsDark";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Svg, { Path } from "react-native-svg";

const Header = ({
  titleWidth = 180,
  title = "",
  textClassName = "",
  bgColor = "#FEFDF4",
}: {
  titleWidth?: number;
  title: string;
  textClassName?: string;
  bgColor?: string;
}) => {
  const isDark = useIsDark();

  console.log(isDark);
  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: isDark ? "#0B1014" : bgColor,
      }}
    >
      <View style={{ flex: 1 }}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            router.canGoBack && router.back();
          }}
          style={{
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: "#245550",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Svg
            x="http://www.w3.org/2000/svg"
            width="18"
            height="12"
            viewBox="0 0 18 12"
            fill="none"
          >
            <Path
              d="M1 6L17 6"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Path
              d="M5.99996 11C5.99996 11 1.00001 7.31756 1 5.99996C0.999989 4.68237 6 1 6 1"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>
      </View>
      <View
        style={{
          flex: 1,
          display: "flex",
          alignContent: "center",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "nowrap",
          marginLeft: 20,
        }}
      >
        <Text
          style={{
            fontSize: 23,
            fontFamily: "RCMedium",
            color: isDark ? "#FEFDF4" : "#000",
            textAlign: "center",
            flexWrap: "nowrap",
            wordWrap: "none",
            width: titleWidth,
          }}

        >
          {title}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: "#00000000" }}>{""}</Text>
      </View>
    </View>
  );
};

export default Header;
