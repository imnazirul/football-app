import { toast } from "@/hooks/Toast";
import { useIsSMDevice } from "@/hooks/useIsDark";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Modalize } from "react-native-modalize";
import Svg, { Path } from "react-native-svg";

// Demo data with real images
const DEMO_COACHES = [
  {
    slug: "coach-john-smith",
    first_name: "John Smith",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=200&h=200&fit=crop",
    is_subscribed: true,
    is_followed: true,
  },
  {
    slug: "coach-sarah-wilson",
    first_name: "Sarah Wilson",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=200&h=200&fit=crop",
    is_subscribed: true,
    is_followed: false,
  },
  {
    slug: "coach-mike-johnson",
    first_name: "Mike Johnson",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=200&fit=crop",
    is_subscribed: false,
    is_followed: false,
  },
  {
    slug: "coach-emma-davis",
    first_name: "Emma Davis",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&h=200&fit=crop",
    is_subscribed: true,
    is_followed: true,
  },
  {
    slug: "coach-alex-brown",
    first_name: "Alex Brown",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=200&h=200&fit=crop",
    is_subscribed: false,
    is_followed: false,
  },
];

const DEMO_CONTENT_IMAGES = [
  "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1544298621-a28d43b729bc?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1580692475446-c2fabbbbf835?w=800&h=1200&fit=crop",
  "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=800&h=1200&fit=crop",
];

const DEMO_VIDEO_THUMBNAILS = [
  "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop",
  "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=500&fit=crop",
];

const DEMO_DESCRIPTIONS = [
  "Master the fundamentals of basketball with this comprehensive training session. Learn proper shooting form, dribbling techniques, and defensive positioning.",
  "Today we're breaking down the perfect layup technique. Watch closely as we go step by step through the footwork and timing.",
  "Advanced ball handling drills that will take your game to the next level. Practice these daily for best results!",
  "Strength and conditioning workout designed specifically for athletes. Build explosive power and endurance.",
  "Game film breakdown: analyzing defensive rotations and how to exploit gaps in zone defense.",
  "Recovery and stretching routine every player needs. Prevent injuries and stay in peak condition.",
  "Shooting workout: 500 shots challenge. Improve your accuracy and consistency from anywhere on the court.",
  "Mental preparation and visualization techniques used by professional athletes before big games.",
];

const generateDemoData = (type: "Subscribed" | "Trending", count: number = 8) => {
  const now = new Date();
  return Array.from({ length: count }, (_, index) => {
    const coach = DEMO_COACHES[index % DEMO_COACHES.length];
    const isVideo = index % 3 === 0;
    const createdAt = new Date(now.getTime() - (index + 1) * 3600000 * (index + 1));
    
    return {
      ...coach,
      content: {
        slug: `content-${type.toLowerCase()}-${index}`,
        created_at: createdAt.toISOString(),
        description: DEMO_DESCRIPTIONS[index % DEMO_DESCRIPTIONS.length],
        view_count: Math.floor(Math.random() * 50000) + 1000,
        share_count: Math.floor(Math.random() * 500) + 10,
        wishlist_uid: index % 4 === 0 ? `wishlist-${index}` : null,
        file_items: isVideo
          ? [
              {
                kind: "VIDEO",
                thumbnail: DEMO_VIDEO_THUMBNAILS[index % DEMO_VIDEO_THUMBNAILS.length],
                file: DEMO_VIDEO_THUMBNAILS[index % DEMO_VIDEO_THUMBNAILS.length],
              },
            ]
          : [
              {
                kind: "IMAGE",
                thumbnail: DEMO_CONTENT_IMAGES[index % DEMO_CONTENT_IMAGES.length],
                file: DEMO_CONTENT_IMAGES[index % DEMO_CONTENT_IMAGES.length],
              },
              ...(index % 2 === 0
                ? [
                    {
                      kind: "IMAGE",
                      thumbnail: DEMO_CONTENT_IMAGES[(index + 1) % DEMO_CONTENT_IMAGES.length],
                      file: DEMO_CONTENT_IMAGES[(index + 1) % DEMO_CONTENT_IMAGES.length],
                    },
                  ]
                : []),
            ],
      },
    };
  });
};

// Helper function to format time ago
export const getTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };

  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
};

const PRIMARY_TEXT = "#0B3122";
const SURFACE = "#FEFDF4"; // screen background
const ACCENT = "#245550"; // green accent for active segment
const BORDER = "#E6EAE2";

const FeedCard = ({
  isSubscribed = false,
  item,
  onOpenModal,
  onFollowUnFollow,
  followPendingUID,
  index,
}: {
  isSubscribed: boolean;
  item: any;
  onOpenModal: (i) => void;
  onFollowUnFollow: (slug: string, index: number, isFollowed: boolean) => void;
  followPendingUID: string;
  index: number;
}) => {
  const [isSeeMore, setIsSeeMore] = useState(false);
  const timeAgo = getTimeAgo(item?.content?.created_at || item?.created_at);
  const firstFile = item?.content?.file_items?.[0];
  const isVideo = firstFile?.kind === "VIDEO";

  // For video: use thumbnail, for image: use thumbnail if exists, otherwise use file
  const imageSource = isVideo
    ? firstFile?.thumbnail
    : firstFile?.thumbnail || firstFile?.file;

  const fullName = item?.first_name?.split(" ")?.[0] || "Unknown";

  return (
    <TouchableOpacity
      // onPress={() => {
      //   if (isVideo) {
      //     router.push({
      //       pathname: "/player/video",
      //       params: { slug: item?.content?.slug || item?.slug },
      //     });
      //   } else {
      //     router.push({
      //       pathname: "/player/post",
      //       params: { slug: item?.content?.slug || item?.slug },
      //     });
      //   }
      // }}
      activeOpacity={0.9}
      style={{
        marginHorizontal: 16,
        marginBottom: 12,
        borderRadius: 24,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
      }}
    >
      <ImageBackground
        source={{ uri: imageSource }}
        style={{ height: isVideo ? 300 : 420, width: "100%" }}
        resizeMode="cover"
      >
        <LinearGradient
          colors={[
            "rgba(0, 0, 0, 0.5)",
            "rgba(0, 0, 0, 0)",
            "rgba(0, 0, 0, 0.3)",
            "rgba(0, 0, 0, 0.7)",
          ]}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />

        {/* Top bar */}
        <View
          style={{
            padding: 16,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Author chip */}
          <TouchableOpacity
            // onPress={() =>
            //   router.push({
            //     pathname: "/coach/coach_profile",
            //     params: { slug: item?.slug },
            //   })
            // }
            style={{
              flexDirection: "row",
              alignItems: "center",
              position: "relative",
              overflow: "hidden",
              borderRadius: 100,
              height: 48,
              // borderRadius: 100,
              // backgroundColor: "#ffffff2e",
              paddingVertical: 6,
              paddingRight: 16,
              paddingLeft: 3,
            }}
          >
            <BlurView
              pointerEvents="none"
              experimentalBlurMethod="dimezisBlurView"
              intensity={30}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              }}
            />
            <Image
              source={
                item?.image
                  ? { uri: item.image }
                  : require("@/assets/images/player.png")
              }
              style={{
                width: 44,
                height: 44,
                borderRadius: 24,
                marginRight: 8,
              }}
            />
            <View>
              <Text
                style={{
                  fontFamily: "RCMedium",
                  color: "white",
                  fontSize: 15,
                }}
              >
                {fullName}
              </Text>
              <Text
                style={{
                  color: "#F0F0F0",
                  fontSize: 10,
                  fontFamily: "RCRegular",
                }}
              >
                {timeAgo}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            {!isSubscribed && (
              <>
                {!item?.is_subscribed && (
                  <TouchableOpacity
                    // onPress={() => {
                    //   router.push({
                    //     pathname: "/coach/coach_profile",
                    //     params: { slug: item?.slug },
                    //   });
                    // }}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",

                      borderRadius: 24,
                      height: 44,
                      paddingHorizontal: 16,
                    }}
                  >
                    <BlurView
                      pointerEvents="none"
                      experimentalBlurMethod="dimezisBlurView"
                      intensity={30}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                      }}
                    />
                    <Text
                      style={{
                        color: "#fff",
                        fontFamily: "RCMedium",
                        fontSize: 12,
                      }}
                    >
                      {item?.is_subscribed ? "Subscribed" : "Subscribe"}
                    </Text>
                  </TouchableOpacity>
                )}
                {item?.is_subscribed && (
                  <TouchableOpacity
                    onPress={() => {
                      onFollowUnFollow(item?.slug, index, item?.is_followed);
                    }}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",

                      borderRadius: 24,
                      height: 44,
                      paddingHorizontal: 16,
                    }}
                  >
                    <BlurView
                      pointerEvents="none"
                      experimentalBlurMethod="dimezisBlurView"
                      intensity={30}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                      }}
                    />
                    {followPendingUID == item?.slug ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <Text
                        style={{
                          color: "#fff",
                          fontFamily: "RCMedium",
                          fontSize: 12,
                        }}
                      >
                        {item?.is_followed ? "Following" : "Follow"}
                      </Text>
                    )}
                  </TouchableOpacity>
                )}
              </>
            )}

            <TouchableOpacity
              onPress={() => onOpenModal(item)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                borderRadius: 100,
                width: 48,
                height: 48,
              }}
            >
              <BlurView
                pointerEvents="none"
                experimentalBlurMethod="dimezisBlurView"
                intensity={30}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                }}
              />
              <Ionicons name="ellipsis-vertical" size={16} color={"white"} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom content */}
        <View style={{ padding: 12, marginTop: "auto" }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Svg
              x="http://www.w3.org/2000/svg"
              width="18"
              height="13"
              viewBox="0 0 18 13"
              fill="none"
            >
              <Path
                d="M16.9116 5.66249C17.165 6.01775 17.2917 6.19539 17.2917 6.45833C17.2917 6.72128 17.165 6.89891 16.9116 7.25418C15.7733 8.85046 12.866 12.2917 8.95833 12.2917C5.05065 12.2917 2.14341 8.85047 1.00503 7.25418C0.751678 6.89891 0.625 6.72128 0.625 6.45833C0.625 6.19539 0.751678 6.01775 1.00503 5.66249C2.14341 4.0662 5.05065 0.625 8.95833 0.625C12.866 0.625 15.7733 4.0662 16.9116 5.66249Z"
                stroke="white"
                strokeWidth="1.25"
              />
              <Path
                d="M11.457 6.45801C11.457 5.0773 10.3377 3.95801 8.95703 3.95801C7.57632 3.95801 6.45703 5.0773 6.45703 6.45801C6.45703 7.83872 7.57632 8.95801 8.95703 8.95801C10.3377 8.95801 11.457 7.83872 11.457 6.45801Z"
                stroke="white"
                strokeWidth="1.25"
              />
            </Svg>
            <Text
              style={{
                color: "#FFFFFF",
                marginLeft: 6,
                marginRight: 24,
                fontSize: 16,
                fontFamily: "RCRegular",
              }}
            >
              {new Intl.NumberFormat("en-US", {
                notation: "compact",
              }).format(item?.content?.view_count || 0)}
            </Text>
            <Svg
              x="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <Path
                d="M16.0814 1.08577C14.2664 -0.868864 0.613736 3.91933 0.625007 5.6675C0.637789 7.64989 5.95674 8.25976 7.43102 8.67338C8.31758 8.92211 8.55502 9.17704 8.75945 10.1067C9.68527 14.3171 10.1501 16.4112 11.2095 16.458C12.8982 16.5326 17.8528 2.99334 16.0814 1.08577Z"
                stroke="white"
                strokeWidth="1.25"
              />
              <Path
                d="M8.125 8.95866L11.0417 6.04199"
                stroke="white"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
            <Text
              style={{
                color: "#FFFFFF",
                marginLeft: 6,
                fontSize: 16,
                fontFamily: "RCRegular",
              }}
            >
              {item?.content?.share_count || 0}
            </Text>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
            <Text
              numberOfLines={isSeeMore ? 100 : 2}
              style={{
                color: "#FFFFFF",
                marginTop: 8,
                lineHeight: 20,
                fontSize: 14,
                flex: 1,
                fontFamily: "RCRegular",
              }}
            >
              {item?.content?.description}{" "}
              <Text
                onPress={() => setIsSeeMore(!isSeeMore)}
                style={{ fontFamily: "RCMedium", color: "#FFFFFF" }}
              >
                {isSeeMore ? "See Less" : "See More"}
              </Text>
            </Text>
            {item?.content?.file_items?.[0]?.kind == "VIDEO" && (
              <View style={{}}>
                {/* <FontAwesome5 name="play" size={16} color="#FFFFFF" /> */}
              </View>
            )}
          </View>
          {item?.content?.file_items && item.content.file_items.length > 1 && (
            <View
              style={{
                position: "absolute",
                right: 12,
                bottom: 12,
                width: 36,
                height: 36,
                borderRadius: 24,
                backgroundColor: "rgba(0,0,0,0.55)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{ color: "#FFFFFF", fontFamily: "RCBold", fontSize: 12 }}
              >
                1/{item.content.file_items.length}
              </Text>
            </View>
          )}
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const Page = () => {
  const modalizeRef = useRef<Modalize>(null);
  const [active, setActive] = useState<"Subscribed" | "Trending">("Subscribed");
  const [loading, setLoading] = useState(false);
  const [contentList, setContentList] = useState<any[]>(() => generateDemoData("Subscribed", 8));
  const [selected, setSelected] = useState<any>({});
  const [isSaving, setIsSaving] = useState(false);
  const [followPendingUID, setFollowPendingUID] = useState<string>("");

  // Simulate loading when switching tabs
  const handleTabChange = (tab: "Subscribed" | "Trending") => {
    if (tab === active) return;
    setLoading(true);
    setActive(tab);
    
    // Simulate API delay
    setTimeout(() => {
      setContentList(generateDemoData(tab, 8));
      setLoading(false);
    }, 800);
  };

  const handleFollowUnFollow = (slug: string, index: number, is_followed: boolean) => {
    setFollowPendingUID(slug);
    
    // Simulate API delay
    setTimeout(() => {
      setContentList((prev) =>
        prev.map((item, i) =>
          i === index ? { ...item, is_followed: !is_followed } : item,
        ),
      );
      setFollowPendingUID("");
      toast.success(is_followed ? "Unfollowed successfully" : "Following successfully");
    }, 500);
  };

  const visibleFeed = useMemo(() => contentList, [contentList]);

  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newWishlistUid = `wishlist-${Date.now()}`;
      setContentList(
        contentList?.map((item: any) =>
          item?.content?.slug === selected?.content?.slug
            ? {
                ...item,
                content: {
                  ...item?.content,
                  wishlist_uid: newWishlistUid,
                },
              }
            : item,
        ),
      );
      setSelected({
        ...selected,
        content: { ...selected?.content, wishlist_uid: newWishlistUid },
      });
      toast.success("Content saved successfully");
      setIsSaving(false);
    }, 500);
  };

  const handleUnSave = () => {
    setIsSaving(true);
    
    // Simulate API delay
    setTimeout(() => {
      setContentList(
        contentList?.map((item: any) =>
          item?.content?.slug === selected?.content?.slug
            ? {
                ...item,
                content: {
                  ...item?.content,
                  wishlist_uid: null,
                },
              }
            : item,
        ),
      );
      setSelected({
        ...selected,
        content: { ...selected?.content, wishlist_uid: null },
      });
      toast.success("Content unsaved successfully");
      setIsSaving(false);
    }, 500);
  };

  const isSM = useIsSMDevice();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FEFDF4",
        paddingTop: isSM ? 8 : 24,
      }}
    >
      <FlatList
        style={{ backgroundColor: SURFACE }}
        contentContainerStyle={{ paddingBottom: 80 }}
        ListHeaderComponent={
          <>
            {/* Header */}
            <View
              style={{
                paddingHorizontal: 16,
                paddingBottom: isSM ? 12 : 32,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: "RCSemibold",
                  color: "#0D1E1C",
                }}
              >
                Feed
              </Text>
              <TouchableOpacity
                // onPress={() => router.push("/profile/user-notification")}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 100,
                  backgroundColor: "#245550",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Svg
                  x="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                >
                  <Path
                    d="M1.52992 13.7696C1.31727 15.1636 2.268 16.1312 3.43205 16.6134C7.89481 18.4622 14.1052 18.4622 18.5679 16.6134C19.732 16.1312 20.6827 15.1636 20.4701 13.7696C20.3394 12.9129 19.6932 12.1995 19.2144 11.5029C18.5873 10.5793 18.525 9.57183 18.5249 8.5C18.5249 4.35786 15.1559 1 11 1C6.84413 1 3.47513 4.35786 3.47513 8.5C3.47503 9.57183 3.41272 10.5793 2.78561 11.5029C2.30684 12.1995 1.66061 12.9129 1.52992 13.7696Z"
                    stroke="white"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <Path
                    d="M7 18C7.45849 19.7252 9.07553 21 11 21C12.9245 21 14.5415 19.7252 15 18"
                    stroke="white"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </Svg>
              </TouchableOpacity>
            </View>

            {/* Segmented Control */}
            <View
              style={{ paddingHorizontal: 16, marginBottom: isSM ? 12 : 24 }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#E9EEEE",
                  borderRadius: 48,
                  padding: 4,
                  borderWidth: 1,
                  borderColor: BORDER,
                  gap: 12,
                }}
              >
                <TouchableOpacity
                  onPress={() => handleTabChange("Subscribed")}
                  activeOpacity={0.8}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    paddingHorizontal: 7,
                    gap: 2,
                    height: 52,
                    flex: 1,
                    borderRadius: 32,
                    backgroundColor:
                      active == "Subscribed" ? ACCENT : "#FFFFFF",
                  }}
                >
                  <View
                    style={{
                      marginRight: 6,
                      backgroundColor:
                        active == "Subscribed" ? "#FFFFFF" : "#E9EEEE",
                      width: 40,
                      height: 40,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 40,
                    }}
                  >
                    <Svg
                      x="http://www.w3.org/2000/svg"
                      width="14"
                      height="22"
                      viewBox="0 0 14 22"
                      fill="none"
                    >
                      <Path
                        d="M6.54057 0.250008L6.57809 0.250015H10.4219L10.4594 0.250008C10.698 0.249936 10.947 0.249862 11.1537 0.275478C11.3899 0.304739 11.6995 0.380678 11.9457 0.627045C12.1955 0.876942 12.246 1.16745 12.2497 1.38811C12.253 1.57665 12.2214 1.79871 12.192 2.00625L12.1871 2.04068L12.131 2.43692C12.0642 2.90892 12.0061 3.32015 11.9152 3.65166C11.8176 4.00827 11.6642 4.34685 11.355 4.63042C11.2686 4.70969 11.1752 4.78247 11.0759 4.84808C10.7231 5.08113 10.3315 5.17132 9.92644 5.21193C9.54633 5.25004 9.08032 5.25002 8.53948 5.25H8.46049C7.91964 5.25002 7.45364 5.25004 7.07353 5.21193C6.6685 5.17132 6.27686 5.08113 5.92409 4.84808C5.82476 4.78247 5.7314 4.7097 5.64496 4.63042C5.33577 4.34685 5.18242 4.00827 5.08473 3.65166C4.99391 3.32015 4.93574 2.90893 4.86897 2.43694L4.86375 2.40002L4.81289 2.04068L4.80801 2.00624C4.77854 1.7987 4.74702 1.57665 4.75023 1.38811C4.75398 1.16745 4.80445 0.876943 5.05422 0.627045C5.30046 0.380678 5.61011 0.304739 5.84623 0.275478C6.05295 0.249862 6.30199 0.249936 6.54057 0.250008Z"
                        fill="#245550"
                      />
                      <Path
                        d="M5.23242 6.104C5.35832 6.06997 5.55294 6.12323 5.91504 6.23682L5.91602 6.23486C6.08149 6.29499 6.2454 6.33744 6.40332 6.37158C6.53924 6.40097 6.67096 6.42296 6.79688 6.43896C6.84845 6.44552 6.89883 6.45256 6.94824 6.45752C7.14257 6.47229 7.70836 6.50244 8.41602 6.50244H8.58301C9.08822 6.5025 9.60766 6.50195 10.0508 6.45752C10.5642 6.40605 10.8206 6.38106 10.959 6.45947C10.9978 6.4815 11.019 6.49566 11.0518 6.52588C11.1687 6.63366 11.2134 6.84612 11.3037 7.27002L13.1494 15.9312C13.249 16.3987 13.307 16.8605 13.165 17.3237C13.0236 17.7851 12.7181 18.1367 12.377 18.4702L9.73145 21.0562C9.58098 21.2034 9.41972 21.3611 9.26562 21.4761C9.0849 21.6109 8.83198 21.7524 8.5 21.7524C8.16792 21.7524 7.91515 21.6109 7.73438 21.4761C7.5801 21.361 7.41822 21.2036 7.26758 21.0562L4.62305 18.4702C4.28196 18.1367 3.97638 17.7851 3.83496 17.3237C3.69303 16.8605 3.74998 16.3987 3.84961 15.9312L3.89844 15.6968C3.76875 15.7305 3.6359 15.7514 3.5 15.7515C3.10263 15.7515 2.78122 15.525 2.60059 15.3765C2.38781 15.2015 2.18391 14.9759 2.00195 14.7446C1.6373 14.281 1.28929 13.7001 1.06934 13.1978L1.03711 13.1255C0.885299 12.7813 0.722862 12.4115 0.753906 11.9604C0.785123 11.5077 0.998898 11.1642 1.19727 10.8462L1.23926 10.7788C1.95217 9.62849 2.90532 8.5448 3.83105 7.52686C3.96439 7.38024 4.09705 7.23515 4.22852 7.09131C4.3914 6.91309 4.55247 6.73678 4.71094 6.56201C4.96417 6.28273 5.09112 6.14242 5.23242 6.104ZM5.32715 8.11279C5.19738 8.2547 5.06819 8.39614 4.94043 8.53662C4.01253 9.55694 3.14671 10.549 2.51465 11.5688C2.38808 11.7731 2.32352 11.8784 2.2832 11.9624C2.25295 12.0255 2.25115 12.0472 2.25 12.064C2.2488 12.0815 2.24818 12.1038 2.26953 12.1714C2.29792 12.2612 2.34675 12.3755 2.44336 12.5962C2.61042 12.9777 2.89162 13.4494 3.18066 13.8169C3.3255 14.001 3.45476 14.1359 3.55371 14.2173L3.57031 14.231C3.61235 14.2146 3.6735 14.1851 3.75488 14.1323C3.91247 14.0301 4.10936 13.8592 4.34473 13.603L5.57324 7.84131C5.49081 7.93165 5.40928 8.02298 5.32715 8.11279Z"
                        fill="#245550"
                      />
                    </Svg>
                  </View>
                  <Text
                    style={{
                      color: active == "Subscribed" ? "#FFFFFF" : PRIMARY_TEXT,
                      fontFamily: "RCMedium",
                      fontSize: 16,
                    }}
                  >
                    Subscribed
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleTabChange("Trending")}
                  activeOpacity={0.8}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    paddingHorizontal: 8,
                    gap: 0,
                    height: 52,
                    flex: 1,
                    borderRadius: 32,
                    backgroundColor: active == "Trending" ? ACCENT : "#FFFFFF",
                  }}
                >
                  <View
                    style={{
                      marginRight: 6,
                      backgroundColor:
                        active == "Trending" ? "#FFFFFF" : "#E9EEEE",
                      width: 40,
                      height: 40,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 40,
                    }}
                  >
                    <Svg
                      x="http://www.w3.org/2000/svg"
                      width="17"
                      height="22"
                      viewBox="0 0 17 22"
                      fill="none"
                    >
                      <Path
                        d="M6.33691 0.124023C6.54721 -0.0147495 6.81324 -0.0384906 7.04492 0.0605469C8.6562 0.749376 9.63503 1.72661 10.208 2.84473C10.7686 3.93902 10.9082 5.10809 10.96 6.12012C10.9751 6.41532 10.9834 6.72826 10.9912 7.01855C10.9962 7.20551 11.0017 7.38337 11.0078 7.54102C11.0248 7.97708 11.0534 8.33474 11.1162 8.62891C11.1787 8.92136 11.2648 9.09872 11.3594 9.20996C11.4426 9.30779 11.5727 9.40321 11.8301 9.45703C12.1304 9.51974 12.2872 9.45333 12.3906 9.37793C12.5224 9.28174 12.6516 9.10409 12.7598 8.84082C12.8652 8.58407 12.965 7.95122 13 7.72363C13.0111 7.41045 13.2163 7.13682 13.5137 7.03809C13.8115 6.93942 14.14 7.03628 14.3359 7.28125C16.4875 9.97075 16.5 12.1699 16.5 13.25C16.5 17.8063 12.8063 21.5 8.25 21.5C3.69365 21.5 0 17.8063 0 13.25C9.68118e-07 9.95531 1.67235 7.89642 3.18066 6.13672C4.656 4.41789 6 2.85199 6 0.75C6 0.498016 6.12661 0.262835 6.33691 0.124023ZM7.64844 9.11426C7.44895 8.98925 7.20231 8.96577 6.98242 9.0498C6.02144 9.41752 5.28507 10.3014 4.80566 11.1475C4.32322 11.9989 4 12.9895 4 13.75C4 15.1519 4.44433 16.3418 5.22266 17.1895C6.00251 18.0386 7.08018 18.501 8.25 18.501C10.7617 18.501 12.5 15.9641 12.5 13.251C12.4999 13.0051 12.3789 12.7748 12.1768 12.6348C11.9746 12.4948 11.7165 12.4625 11.4863 12.5488C10.7888 12.8104 10.2666 12.8336 9.87891 12.75C9.49567 12.6673 9.18217 12.4674 8.91992 12.1758C8.37019 11.5644 8.07363 10.5758 7.99707 9.68555C7.97683 9.45099 7.84793 9.23929 7.64844 9.11426Z"
                        fill="#507773"
                      />
                    </Svg>
                  </View>
                  <Text
                    style={{
                      color: active == "Trending" ? "#FFFFFF" : PRIMARY_TEXT,
                      fontFamily: "RCMedium",
                      fontSize: 16,
                    }}
                  >
                    Trending
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        }
        data={visibleFeed}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <FeedCard
            index={index}
            followPendingUID={followPendingUID}
            onFollowUnFollow={(slug, idx, isFollowed) => {
              handleFollowUnFollow(slug, idx, isFollowed);
            }}
            isSubscribed={active === "Subscribed"}
            item={item}
            onOpenModal={(item) => {
              setSelected(item);
              modalizeRef.current?.open();
            }}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <View style={{ paddingVertical: 60, alignItems: "center" }}>
              <View
                style={{
                  width: 200,
                  height: 80,
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: 7,
                  gap: 17,
                  flexDirection: "row",
                  // backgroundColor: "#fff",
                }}
              >
                <Image
                  source={require("@/assets/images/Pre-comp 2.gif")}
                  style={{ width: 100 }}
                  resizeMode="contain"
                />
              </View>
              <Text
                style={{
                  marginTop: 12,
                  color: "#8C8C8C",
                  fontFamily: "RCRegular",
                }}
              >
                Loading {active.toLowerCase()} content...
              </Text>
            </View>
          ) : (
            <View
              style={{
                paddingVertical: 60,
                alignItems: "center",
                paddingHorizontal: 32,
              }}
            >
              <Ionicons
                name={
                  active === "Subscribed"
                    ? "notifications-outline"
                    : "trending-up-outline"
                }
                size={48}
                color="#D1D5DB"
              />
              <Text
                style={{
                  color: "#262626",
                  fontSize: 18,
                  fontFamily: "RCSemibold",
                  marginTop: 16,
                  textAlign: "center",
                }}
              >
                {active === "Subscribed"
                  ? "No Subscriptions Yet"
                  : "No Trending Content"}
              </Text>
              <Text
                style={{
                  color: "#8C8C8C",
                  fontSize: 14,
                  marginTop: 8,
                  textAlign: "center",
                  fontFamily: "RCRegular",
                }}
              >
                {active === "Subscribed"
                  ? "Subscribe to coaches to see their latest content here"
                  : "Check back later for trending content"}
              </Text>
            </View>
          )
        }
      />
      <Modalize
        ref={modalizeRef}
        // adjustToContentHeight
        modalHeight={450}
        handlePosition="inside"
        modalStyle={{
          position: "relative",
          zIndex: 10000,
          backgroundColor: "#FFFFFF",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
        }}
        openAnimationConfig={{
          timing: {
            duration: 350,
          },
        }}
        handleStyle={{
          width: 40,
          height: 4,
          backgroundColor: "#0D1E1C",
          marginTop: 12,
          marginBottom: 20,
        }}
      >
        <View style={{ padding: 16, paddingBottom: 110, paddingTop: 40 }}>
          {/* Action Buttons Row */}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 12,
            }}
          >
            {/* Save Button */}
            <TouchableOpacity
              onPress={() => {
                if (isSaving) return;
                if (selected?.content?.wishlist_uid) {
                  handleUnSave();
                  return;
                }
                handleSave();
              }}
              style={{
                flex: 1,
                backgroundColor: "#F0F0F0",
                paddingVertical: 20,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {selected?.content?.wishlist_uid ? (
                <Svg
                  x="http://www.w3.org/2000/svg"
                  width="18"
                  height="22"
                  viewBox="0 0 18 22"
                  fill="none"
                >
                  <Path
                    d="M8.80459 2.7453e-07C10.6439 -1.38074e-05 12.098 -2.50787e-05 13.2354 0.147307C14.4029 0.298529 15.3495 0.616724 16.0988 1.33863C16.852 2.06431 17.1876 2.98743 17.3464 4.12525C17.5 5.2265 17.5 6.63207 17.5 8.39945V16.7958C17.5 17.8934 17.5001 18.8053 17.3947 19.4905C17.2856 20.1995 17.0314 20.8895 16.3304 21.2639C15.7053 21.5977 15.0176 21.5298 14.4346 21.3528C13.8449 21.1738 13.2455 20.8489 12.6967 20.5021C12.1426 20.152 11.5438 19.7118 11.0715 19.3627C10.6087 19.0206 10.2369 18.7458 9.95311 18.5749C9.55355 18.3343 9.30126 18.1835 9.09675 18.0871C8.90799 17.9982 8.81631 17.984 8.75 17.984C8.6837 17.984 8.59202 17.9982 8.40326 18.0871C8.19875 18.1835 7.94646 18.3343 7.5469 18.5749C7.26308 18.7458 6.89135 19.0206 6.42854 19.3627C5.9562 19.7118 5.35739 20.152 4.80335 20.5021C4.25454 20.8489 3.65514 21.1738 3.06544 21.3528C2.4824 21.5298 1.79476 21.5977 1.16958 21.2639C0.468566 20.8895 0.214379 20.1995 0.105329 19.4905C-6.99237e-05 18.8053 -3.75133e-05 17.8934 1.4933e-06 16.7959L4.27036e-06 8.39943C-1.40879e-05 6.63206 -2.864e-05 5.2265 0.153649 4.12525C0.31243 2.98743 0.647997 2.06431 1.40121 1.33863C2.15051 0.616724 3.09712 0.298529 4.26457 0.147307C5.402 -2.50787e-05 6.85609 -1.38074e-05 8.69542 2.7453e-07H8.80459Z"
                    fill="#262626"
                  />
                </Svg>
              ) : (
                <Svg
                  x="http://www.w3.org/2000/svg"
                  width="18"
                  height="22"
                  viewBox="0 0 18 22"
                  fill="none"
                >
                  <Path
                    d="M0.75 16.7308V8.45753C0.75 4.82416 0.75 3.00748 1.92157 1.87874C3.09315 0.75 4.97876 0.75 8.75 0.75C12.5212 0.75 14.4069 0.75 15.5784 1.87874C16.75 3.00748 16.75 4.82416 16.75 8.45753V16.7308C16.75 19.0367 16.75 20.1896 15.9772 20.6023C14.4805 21.4014 11.6732 18.7352 10.34 17.9324C9.5668 17.4668 9.18019 17.234 8.75 17.234C8.31981 17.234 7.93321 17.4668 7.16 17.9324C5.8268 18.7352 3.01947 21.4014 1.52285 20.6023C0.75 20.1896 0.75 19.0367 0.75 16.7308Z"
                    stroke="#141B34"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              )}
              <Text
                style={{
                  marginTop: 8,
                  fontSize: 16,
                  fontFamily: "RCRegular",
                  color: "#262626",
                }}
              >
                {isSaving
                  ? "Pending..."
                  : selected?.content?.wishlist_uid
                    ? "Saved"
                    : "Save"}
              </Text>
            </TouchableOpacity>

            {/* Share Button */}
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: "#F3F4F6",
                paddingVertical: 20,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="share-outline" size={24} color="#262626" />
              <Text
                style={{
                  marginTop: 8,
                  fontSize: 16,
                  fontFamily: "RCRegular",
                  color: "#262626",
                }}
              >
                Share
              </Text>
            </TouchableOpacity>
          </View>

          {/* Menu Items */}
          <View
            style={{
              gap: 0,
              backgroundColor: "#F0F0F0",
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 7,
            }}
          >
            {/* About this account */}
            <TouchableOpacity
              // onPress={() =>
              //   router.push({
              //     pathname: "/coach/coach_profile",
              //     params: { slug: selected?.slug },
              //   })
              // }
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 16,
                // paddingHorizontal: 20,
                // backgroundColor: "#F9FAFB",
              }}
            >
              <Ionicons
                name="person-outline"
                size={20}
                color="#262626"
                style={{ marginRight: 16 }}
              />
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "RCRegular",
                  color: "#262626",
                  flex: 1,
                }}
              >
                About this account
              </Text>
            </TouchableOpacity>

            {/* Subscribe */}
            <TouchableOpacity
              // onPress={() =>
              //   router.push({
              //     pathname: "/coach/coach_profile",
              //     params: { slug: selected?.slug },
              //   })
              // }
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 16,
                gap: 16,
              }}
            >
              <Svg
                x="http://www.w3.org/2000/svg"
                width="19"
                height="17"
                viewBox="0 0 19 17"
                fill="none"
              >
                <Path
                  d="M3.40006 10.9973C2.35208 11.6116 -0.395656 12.8658 1.2779 14.4353C2.09541 15.202 3.00592 15.7503 4.15064 15.7503H10.6827C11.8274 15.7503 12.7379 15.202 13.5554 14.4353C15.229 12.8658 12.4813 11.6116 11.4333 10.9973C8.97579 9.55688 5.85755 9.55689 3.40006 10.9973Z"
                  stroke="#262626"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M10.7487 4.08333C10.7487 5.92428 9.25631 7.41667 7.41536 7.41667C5.57442 7.41667 4.08203 5.92428 4.08203 4.08333C4.08203 2.24238 5.57442 0.75 7.41536 0.75C9.25631 0.75 10.7487 2.24238 10.7487 4.08333Z"
                  stroke="#262626"
                  strokeWidth="1.5"
                />
                <Path
                  d="M15.3333 1.58301V5.74967M17.4167 3.66634L13.25 3.66634"
                  stroke="#262626"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "RCRegular",
                  color: "#262626",
                  flex: 1,
                }}
              >
                Subscribe
              </Text>
            </TouchableOpacity>

            {/* Download offline */}
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 16,
                gap: 16,
              }}
            >
              <Svg
                x="http://www.w3.org/2000/svg"
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
              >
                <Path
                  d="M7.41927 9.08333L7.41927 0.75M7.41927 9.08333C6.83575 9.08333 5.74555 7.42142 5.33594 7M7.41927 9.08333C8.00279 9.08333 9.093 7.42142 9.5026 7"
                  stroke="#262626"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M14.0833 10.75C14.0833 12.8183 13.6517 13.25 11.5833 13.25H3.25C1.18167 13.25 0.75 12.8183 0.75 10.75"
                  stroke="#262626"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "RCRegular",
                  color: "#262626",
                  flex: 1,
                }}
              >
                Download offline
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modalize>
    </View>
  );
};

export default Page;
