
import React from "react";
import { View, Text } from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function Section2() {
  return (
    <View
      style={{
        marginHorizontal: 20,
        marginTop: -25,
        padding: 15,
        backgroundColor: "white",
        borderRadius: 10,
        alignItems: "center",
        elevation: 4,
        zIndex: 1,
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Hilton San Francisco
      </Text>

      <View style={{ flexDirection: "row", marginTop: 5 }}>
        {[1, 2, 3, 4, 5].map((item) => (
          <FontAwesome6
            key={item}
            name="star"
            size={16}
            color="orange"
            iconStyle="solid"
          />
        ))}
      </View>

      <Text
        style={{
          fontSize: 12,
          color: "gray",
          textAlign: "center",
          marginTop: 8,
        }}
      >
        Facilities provided may range from a modest
        quality mattress in a small room to large suites
      </Text>
    </View>
  );
}
