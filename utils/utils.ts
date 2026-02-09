// import { Alert } from "react-native";
import { parsePhoneNumberFromString } from "libphonenumber-js";

//   export const requestCameraPermission = async () => {
//     const { status } = await ImagePicker.requestCameraPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert(
//         "Permission Required",
//         "Camera permission is needed to take photos"
//       );
//       return false;
//     }
//     return true;
//   };

//   export const requestMediaLibraryPermission = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert(
//         "Permission Required",
//         "Gallery access permission is needed to select photos"
//       );
//       return false;
//     }
//     return true;
//   };

//   export const showImagePickerOptions = (side) => {
//     Alert.alert("Select Image", "Choose how you want to add your ID photo", [
//       { text: "Camera", onPress: () => takePhoto(side) },
//       { text: "Gallery", onPress: () => pickFromGallery(side) },
//       { text: "Cancel", style: "cancel" },
//     ]);
//   };

//   const takePhoto = async (side) => {
//     const hasPermission = await requestCameraPermission();
//     if (!hasPermission) return;

//     try {
//       const result = await ImagePicker.launchCameraAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         quality: 0.8,
//       });

//       if (!result.canceled) {
//         if (side === "front") {
//           setData({ ...data, guide_license_image: result?.assets?.[0] });
//         } else {
//           setBackImage(result.assets[0]);
//         }
//       }
//     } catch (error) {
//       Alert.alert("Error", "Failed to take photo");
//     }
//   };

//   export const pickFromGallery = async (side) => {
//     const hasPermission = await requestMediaLibraryPermission();
//     if (!hasPermission) return;

//     try {
//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         quality: 0.8,
//       });

//       if (!result.canceled) {
//         if (side === "front") {
//           setData({ ...data, guide_license_image: result?.assets?.[0] });
//         } else {
//           setBackImage(result.assets[0]);
//         }
//       }
//     } catch (error) {
//       console.log(error)
//       Alert.alert("Error", "Failed to select image");
//     }
//   };

export function isoCountryToFlag(iso) {
  if (!iso) return "🏳️";
  return iso
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export const convertPhone = (input, defaultCountry = "US") => {
  input = String(input || "").trim();

  let phone = parsePhoneNumberFromString(input, defaultCountry as any);

  // fallback for leading 00
  if (!phone) {
    phone = parsePhoneNumberFromString(
      input.replace(/^00/, "+"),
      defaultCountry as any
    );
  }

  if (!phone) {
    return {
      phoneNumber: input.replace(/\D+/g, ""), // digits only
      countryCode: "+1",
      isPhoneFocused: false,
      countryFlag: isoCountryToFlag(defaultCountry),
      countryCodeEn: defaultCountry?.toLowerCase() || "us",
    };
  }

  return {
    phoneNumber: phone.formatNational(), // "(202) 555-0123"
    countryCode: `+${phone.countryCallingCode}`,
    isPhoneFocused: false,
    countryFlag: isoCountryToFlag(phone.country || defaultCountry),
    countryCodeEn: phone.country?.toLowerCase() || "us",
  };
};

export function getCountryByCode(code) {
  const countries = [
    {
      title: "United States",
      value: "us",
    },
    {
      title: "United Kingdom",
      value: "gb",
    },
    {
      title: "Canada",
      value: "ca",
    },
    {
      title: "Australia",
      value: "au",
    },
    {
      title: "Germany",
      value: "de",
    },
    {
      title: "France",
      value: "fr",
    },
    {
      title: "Italy",
      value: "it",
    },
    {
      title: "Spain",
      value: "es",
    },
    {
      title: "Portugal",
      value: "pt",
    },
    {
      title: "Japan",
      value: "jp",
    },
    {
      title: "China",
      value: "cn",
    },
    {
      title: "Bangladesh",
      value: "bd",
    },
  ];

  const country = countries?.find((c) => c?.value == code?.toLowerCase());
  if (country) return country;
  return {
    title: "United States",
    value: "us",
  };
}

export const getImageFormData = (image) => {
  return {
    uri: image.uri,
    type: image?.mimeType || image?.type || "image/png", // e.g. 'image/png'
    name: image?.fileName || "image.png",
  } as any;
};
export const getVideoFormData = (uri) => {
  return {
    uri: uri,
    type: "video/mp4", // e.g. 'video/mp4'
    name: "video.mp4",
  } as any;
};


// "adaptiveIcon": {
//   "backgroundColor": "#245550",
//   "foregroundImage": "./assets/images/icon.png",
//   "backgroundImage": "./assets/images/splash.png",
//   "monochromeImage": "./assets/images/icon.png"
// },