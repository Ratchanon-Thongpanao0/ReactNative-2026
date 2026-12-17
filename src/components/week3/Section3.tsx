
import React from "react";
import { View, Text } from "react-native";

export default function Section3() {
  return (
    <View
      style={{
        padding: 15,
        marginTop: 20,
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: "#F16B5B",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 20, color: "white" }}>
          9.5
        </Text>
      </View>

      <View style={{ marginLeft: 10 }}>
        <Text style={{ fontSize: 18, color: "#F16B5B" }}>
          Excellent
        </Text>
        <Text style={{ fontSize: 12, color: "gray" }}>
          See 801 reviews
        </Text>
      </View>
    </View>
  );
}
