import { Entypo, FontAwesome, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Image,
  Keyboard,
  ScrollView,
  Text,
  TextInputProps,
  TouchableOpacity,
} from "react-native";
import { TextInput } from "react-native";
import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface Props extends TextInputProps {
  value?: any;
  onChangeText?: any;
  label?: string;
  isPassword?: boolean;
  leftIcon?: any;
  dropdownData?: any;
  disabled?: boolean;
  rightIcon?: any;
  onFocus?: any;
  style?: any;
  multiline?: boolean;
  numberOfLines?: number;
  minHeight?: number;
  borderRadius?: number;
  leftIconStyle?: any;
}

const Input = ({
  value,
  leftIcon = <Ionicons name="person-outline" size={20} color="#595959" />,
  onChangeText,
  label = "Label",
  placeholder = "Type here",
  isPassword,
  dropdownData,
  disabled,
  rightIcon,
  onFocus,
  style,
  multiline = false,
  numberOfLines = 1,
  minHeight = 0,
  borderRadius = 40,
  leftIconStyle = {},
}: Props) => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const onSelect = (v: any) => {
    onChangeText(v);
    setIsInputFocused(false);
  };
  return (
    <View style={[style, { position: "relative" }]}>
      <View
        style={[
          {
            flexDirection: "row",

            alignItems: "center",
            borderRadius: borderRadius,
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: "#e0e0e0",
          },
          !multiline && {
            height: 57,
          },
        ]}
      >
        {leftIcon && (
          <View
            style={[
              {
                marginRight: 12,
                width: 24,
                height: 24,
                overflow: "hidden",
              },
              leftIconStyle,
            ]}
          >
            {leftIcon}
          </View>
        )}
        <View
          style={{
            flex: 1,
            borderLeftWidth: 0.7,
            paddingLeft: 8,
            borderLeftColor: "#F0F0F0",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#8C8C8C",
              marginBottom: 2,
              fontFamily: "RCRegular",
            }}
          >
            {label}
          </Text>
          <TextInput
            style={[
              {
                fontSize: 14,
                color: "#262626",
                fontFamily: "RCMedium",
                padding: 0,
              },
              minHeight && { minHeight: minHeight, textAlignVertical: "top" },
            ]}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#999"
            multiline={multiline}
            numberOfLines={numberOfLines}
          />
        </View>
      </View>

      {dropdownData && (
        <TouchableOpacity
          onPress={() => setShowPassword((prev) => !prev)}
          style={{ position: "absolute", right: 20, top: 16 }}
        >
          {isInputFocused ? (
            <Entypo name="chevron-up" size={20} color="#c9c9c9" />
          ) : (
            <Entypo name="chevron-down" size={20} color="#c9c9c9" />
          )}
        </TouchableOpacity>
      )}

      {rightIcon && (
        <TouchableOpacity
          onPress={() => setShowPassword((prev) => !prev)}
          style={{ position: "absolute", right: 20, top: 16 }}
        >
          {rightIcon}
        </TouchableOpacity>
      )}

      {dropdownData && isInputFocused && dropdownData?.length > 0 && (
        <ScrollView
          nestedScrollEnabled={true}
          style={{
            position: "absolute",
            width: "100%",
            right: 0,
            height: 200,
            top: 70,
            backgroundColor: "#ffffff",
            borderRadius: 12,
            padding: 16,
            elevation: 5,
            zIndex: 9999,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          }}
        >
          {dropdownData?.map((item: any, index: number) => (
            <TouchableOpacity
              onPress={() => onSelect(item)}
              key={index}
              style={{ paddingVertical: 16 }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: "#000000",
                  fontFamily: "RCRegular",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
          <View style={{ height: 20 }}></View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({});

export default Input;
