
import React from "react";
import { View, Text, Image } from "react-native";

export default function Section7() {
  return (
    <View
      style={{
        marginHorizontal: 15,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: "#dddddd",
      }}
    >
      <Text style={{
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
      }}>
        Room Type
      </Text>

      <View style={{ flexDirection: "row" }}>

        <Image
          source={require("../../assets/week3/room-1.jpg")}
          style={{
            width: 110,
            height: 120,
            borderRadius: 5,
            resizeMode: "cover",
          }}
        />

        <View style={{
          flex: 1,
          paddingLeft: 10,
          justifyContent: "space-between",
        }}>

          <Text style={{
            fontSize: 16,
            fontWeight: "bold",
          }}>
            Standard Twin Room
          </Text>

          <Text style={{
            fontSize: 20,
            color: "#F16B5B",
          }}>
            $399.99
          </Text>

          <Text style={{
            fontSize: 12,
            color: "#4D9BAD",
          }}>
            Hurry Up! This is your last room!
          </Text>

        </View>
      </View>
    </View>
  );
}
