import { Tabs } from "expo-router";
import { TouchableOpacity } from "react-native";
import AnimatedTabBar from "../../../components/TabBar";

export default function TabsLayout() {
  return (
    // <View style={{ flex: 1 }}>
    <Tabs
      initialRouteName="index"
      screenOptions={{
        tabBarButton: (props) => {
          const {
            children,
            onPress,
            onLongPress,
            testID,
            accessibilityLabel,
            accessibilityRole,
            accessibilityState,
            style,
          } = props;
          return (
            <TouchableOpacity
              onPress={onPress}
              {...(onLongPress && { onLongPress })}
              testID={testID}
              accessibilityLabel={accessibilityLabel}
              accessibilityRole={accessibilityRole}
              accessibilityState={accessibilityState}
              activeOpacity={0.7} // Removes opacity change
              style={style}
            >
              {children}
            </TouchableOpacity>
          );
        },
      }}
      tabBar={(props) => <AnimatedTabBar />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "home",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: "Shop",
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Chat",
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          title: "Chat",
          headerShown: false,
        }}
      />
    </Tabs>
    // </View>
  );
}

