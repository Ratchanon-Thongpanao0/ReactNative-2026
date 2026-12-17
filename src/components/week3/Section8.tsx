
import React from "react";
import {
  Alert,
  Button,
  Text,
  View,
} from "react-native";

export default function Section8() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 15,
      }}
    >
      <View>
        <Text style={{ fontSize: 14 }}>
          Price
        </Text>

        <Text style={{
          fontSize: 22,
          color: "#F16B5B",
          fontWeight: "bold",
        }}>
          $399.99
        </Text>

        <Text style={{ fontSize: 11, color: "gray" }}>
          AVG/Night
        </Text>
      </View>

      <View style={{ width: 120 }}>
        <Button
          title="Book Now"
          color="#F16B5B"
          onPress={() => Alert.alert("Book Now")}
        />
      </View>
    </View>
  );
}
