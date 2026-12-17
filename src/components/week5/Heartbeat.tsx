import React, { useState } from "react";
import {
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function Heartbeat() {
  const [count, setCount] = useState(0);

  const onPressHeart = () => {
    setCount((previousCount) => previousCount + 1);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        padding: 20,
        justifyContent: "space-around",
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <TouchableOpacity
        onPress={onPressHeart}
        activeOpacity={0.6}
      >
        <FontAwesome6
          name="heart"
          size={40}
          color="orange"
          iconStyle="solid"
        />
      </TouchableOpacity>

      <Text style={{ fontSize: 40 }}>
        {count}
      </Text>
    </View>
  );
}
