import React, { useState } from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

export type TourData = {
  id: string;
  title: string;
  uri: string;
};

type Props = {
  item: TourData;
  index?: number;
};

const FALLBACK_TOUR_IMAGES: Record<string, ImageSourcePropType> = {
  "trip-1.jpg": require("../../assets/week6/trip-1.jpg"),
  "trip-2.jpg": require("../../assets/week6/trip-2.jpg"),
  "trip-3.jpg": require("../../assets/week6/trip-3.jpg"),
  "trip-4.jpg": require("../../assets/week6/trip-4.jpg"),
  "trip-5.jpg": require("../../assets/week6/trip-5.jpg"),
};

function getFallbackTourImage(uri: string): ImageSourcePropType {
  const filename = uri.split("/").pop() ?? "";
  return FALLBACK_TOUR_IMAGES[filename] ?? FALLBACK_TOUR_IMAGES["trip-1.jpg"];
}

export default function TourItem({ item }: Props) {
  const [useFallback, setUseFallback] = useState(false);
  const imageUri = item.uri ? item.uri.trim() : "";

  return (
    <View style={{ marginRight: 10 }}>
      <Image
        source={
          !useFallback && imageUri
            ? { uri: imageUri }
            : getFallbackTourImage(imageUri)
        }
        style={{
          width: 200,
          height: 150,
          borderRadius: 10,
          backgroundColor: "#e0e0e0",
        }}
        resizeMode="cover"
        onLoad={() => console.log("Image loaded:", imageUri)}
        onError={(e) => {
          console.log("Image error:", imageUri);
          console.log(e.nativeEvent.error);
          if (!useFallback) {
            setUseFallback(true);
          }
        }}
      />
      <View
        style={{
          marginTop: -30,
          height: 30,
          width: 200,
          paddingHorizontal: 10,
          backgroundColor: "black",
          opacity: 0.5,
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
        }}
      >
        <Text style={{ fontSize: 20, color: "white" }}>{item.title}</Text>
      </View>
    </View>
  );
}
