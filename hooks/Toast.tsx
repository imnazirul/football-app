import { ToastAndroid } from "react-native";

export const toast = {
  success(message: string) {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  },
  error(message: string) {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  },
  info(message: string) {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  },
};
