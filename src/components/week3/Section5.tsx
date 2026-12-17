
import React from "react";
import { View } from "react-native";
import MyIcon from "./MyIcon";

export default function Section5() {
  return (
    <View
      style={{
        flexDirection: "row",
        paddingVertical: 15,
        marginHorizontal: 15,
        borderBottomWidth: 1,
        borderColor: "#dddddd",
      }}
    >
      <MyIcon name="wifi" title="wifi" />
      <MyIcon name="mug-hot" title="coffee" />
      <MyIcon name="bath" title="bath" />
      <MyIcon name="car" title="car" />
      <MyIcon name="paw" title="paw" />
    </View>
  );
}
