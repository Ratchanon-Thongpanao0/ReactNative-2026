import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";

type Props = {
  style?: StyleProp<ViewStyle>;
};

const TOUR_IMAGE_URI =
  "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/all/trip-1.jpg";
const FALLBACK_IMAGE = require("../../assets/week6/trip-1.jpg");

export default function Tour(props: Props) {
  const [failedCards, setFailedCards] = useState<Record<number, boolean>>({});
  const imageUri = TOUR_IMAGE_URI.trim();

  const renderCard = (cardIndex: number) => (
    <View key={cardIndex} style={{ marginRight: 10 }}>
      <Image
        source={failedCards[cardIndex] ? FALLBACK_IMAGE : { uri: imageUri }}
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
          setFailedCards((prev) => ({ ...prev, [cardIndex]: true }));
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
        <Text style={{ fontSize: 20, color: "white" }}>Tour in Somewhere</Text>
      </View>
    </View>
  );

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Tour</Text>
      <Text style={{ color: "gray" }}>
        Let find out what most interesting things
      </Text>

      <ScrollView
        horizontal={true}
        style={{ flexDirection: "row", marginTop: 20 }}
      >
        {renderCard(1)}
        {renderCard(2)}
        {renderCard(3)}
      </ScrollView>
    </View>
  );
}
