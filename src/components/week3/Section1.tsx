
import React from "react";
import { View, Image } from "react-native";

export default function Section1() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: "row" }}>
        <Image
          source={require("../../assets/week3/room-6.jpg")}
          style={{
            flex: 1,
            aspectRatio: 1.8,
            resizeMode: "cover",
          }}
        />
      </View>
    </View>
  );
}
