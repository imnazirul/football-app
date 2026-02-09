import React from "react";
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from "react-native";


const Button = ({
  name,
  textColor,
  bgColor,
  loading,
  onPress,
  sideimage,
  icon,
  disabled,
  className,
  textClassName,
}: any) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={loading ? null : onPress}
      style={{ backgroundColor: bgColor ?? "#245550", padding: 16, width: '100%', borderRadius: 999, marginBottom: 12, borderWidth: 1, borderColor: '#a0a0a031' }}
    >
      {!loading ? (
        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          {sideimage && (
            <Image
              resizeMode="cover"
              source={sideimage}
              style={{ width: 28, height: 28, marginRight: 8 }}
            />
          )}
          {icon && <Text style={{ marginRight: 8 }}>{icon}</Text>}
          <Text
            style={{ textAlign: 'center', fontFamily: 'RCSemibold', fontSize: 16, color: textColor ?? "#fff" }}
          >
            {name ?? "Button"}
          </Text>
        </View>
      ) : (
        <ActivityIndicator color={"#fbff7c"} />
      )}
    </TouchableOpacity>
  );
};

export default Button;
