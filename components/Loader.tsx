import { Image, View } from "react-native";
const Loader = ({ width = 150, loaderNumber = 1 }) => {

  // if (loaderNumber == 1) {
  return (
    <View style={{ justifyContent: "center", alignItems: "center", }}>
      <View
        style={{
          width: width,
          height: 80,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 7,
          gap: 17,
          flexDirection: "row",
          // backgroundColor: "#fff",
        }}
      >
        <Image source={require("@/assets/images/Pre-comp 2.gif")} style={{ width: width }} resizeMode="contain" />
      </View>
    </View>
  );
  // } else {
  //   return <View
  //     style={{
  //       width: width,
  //       height: 80,
  //       justifyContent: "center",
  //       alignItems: "center",
  //       borderRadius: 7,
  //       gap: 17,
  //       flexDirection: "row",
  //       // backgroundColor: "#fff",
  //     }}
  //   >
  //     <Image source={require("@/assets/images/Pre-comp 2 color.gif")} style={{ width: width }} resizeMode="contain" />
  //   </View>
  // }
};



export default Loader;
