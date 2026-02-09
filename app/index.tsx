import { router } from "expo-router";
import { useEffect } from "react";
import { Image, View } from "react-native";

const Page = () => {


  useEffect(() => {
    router.push('/player/(tabs)')
  }, []);

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Image
        source={require("../assets/images/splash.png")}
        resizeMode="cover"
        style={{ width: "100%", height: "100%", flex: 1 }}
      />
    </View>
  );
};

export default Page;
