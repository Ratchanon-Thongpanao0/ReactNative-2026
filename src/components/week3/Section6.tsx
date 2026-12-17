
import React from "react";
import { View, Text, Image } from "react-native";

export default function Section6() {
  return (
    <View style={{ padding: 15 }}>

      <Text style={{
        fontSize: 18,
        fontWeight: "bold",
      }}>
        Location
      </Text>

      <Text style={{
        fontSize: 12,
        color: "#555555",
        marginTop: 5,
        marginBottom: 10,
      }}>
        218 Austen Mountain, consectetur adipiscing,
        sed do eiusmod tempor incididunt ut labore et...
      </Text>

      <View style={{ flexDirection: "row" }}>
        <Image
          source={require("../../assets/week3/map.jpg")}
          style={{
            flex: 1,
            aspectRatio: 2,
            resizeMode: "cover",
          }}
        />
      </View>

    </View>
  );
}
